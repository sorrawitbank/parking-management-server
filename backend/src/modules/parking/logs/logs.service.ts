import { Inject, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { eq, operators } from 'drizzle-orm';
import { GetLogsQueryDto } from './dto/get-logs-query.dto';
import { CACHE_KEYS } from '../../../common/cache/cache.constant';
import { CacheService } from '../../../common/cache/cache.service';
import { PaginationMetaDto } from '../../../common/dto/pagination-meta.dto';
import { AlreadyExists, NotFound, Unprocessable } from '../../../common/errors';
import { EnvironmentService } from '../../../common/services/environment.service';
import { DATABASE_CONNECTION } from '../../../database/database.constants';
import {
  parkingLogEntries,
  parkingLogRevisions,
  parkingLogs,
} from '../../../database/database.schemas';

@Injectable()
export class LogsService {
  constructor(
    @Inject(DATABASE_CONNECTION) private readonly db: Database,
    private readonly cacheService: CacheService,
    private readonly environmentService: EnvironmentService,
  ) {}

  private readonly databaseLogger = new Logger('Database');
  private readonly cacheLogger = new Logger('Cache');

  async ensureLogEntryExists(logEntryId: number) {
    const logEntry = await this.db.query.parkingLogEntries.findFirst({
      columns: {
        logEntryId: true,
      },
      where: {
        logEntryId: { eq: logEntryId },
      },
    });

    if (logEntry == null) {
      throw NotFound('logEntry');
    }
  }

  async getLogs(query: GetLogsQueryDto) {
    const { page, limit, offset, ...conditions } = query;

    const rawWhereClause: FindManyWhere<'parkingLogs'>['RAW'] = Object.values(
      conditions,
    ).some((value) => value !== undefined)
      ? (table, { and, inArray, isNotNull, isNull }) => {
          const { actions, createdByUserIds, isReviewed } = conditions;

          return and(
            actions ? inArray(table.action, actions) : undefined,
            createdByUserIds
              ? inArray(table.createdBy, createdByUserIds)
              : undefined,
            isReviewed === undefined
              ? undefined
              : isReviewed
                ? isNotNull(table.reviewedBy)
                : isNull(table.reviewedBy),
          )!;
        }
      : undefined;

    const [result, total] = await Promise.all([
      this.db.query.parkingLogs.findMany({
        columns: {
          createdBy: false,
          createdAt: false,
          reviewedBy: false,
          reviewedAt: false,
        },
        where: {
          RAW: rawWhereClause,
        },
        with: {
          tenant: {
            columns: {
              tenantId: true,
              name: true,
            },
          },
          userCreate: {
            columns: {
              userId: true,
              firstName: true,
              lastName: true,
              nickName: true,
              role: true,
            },
          },
          userReview: {
            columns: {
              userId: true,
              firstName: true,
              lastName: true,
              nickName: true,
              role: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
          logId: 'asc',
        },
        limit,
        offset,
      }),
      this.db.$count(
        parkingLogs,
        rawWhereClause && rawWhereClause(parkingLogs, operators),
      ),
    ]);

    return {
      logs: result,
      pagination: new PaginationMetaDto(page, limit, total),
    };
  }

  async getLogById(logId: number) {
    const cacheKey = CACHE_KEYS.PARKING.LOGS.BY_ID(logId);

    const cachedLog = await this.cacheService.get<typeof log>(cacheKey);

    if (cachedLog != null) {
      if (!this.environmentService.isProd) {
        this.cacheLogger.log(`Return log id ${logId} from cache`);
      }

      return cachedLog;
    }

    const log = await this.db.query.parkingLogs.findFirst({
      columns: {
        createdBy: false,
        reviewedBy: false,
      },
      where: {
        logId: { eq: logId },
      },
      with: {
        tenant: {
          columns: {
            tenantId: true,
            name: true,
          },
        },
        userCreate: {
          columns: {
            userId: true,
            firstName: true,
            lastName: true,
            nickName: true,
            role: true,
          },
        },
        userReview: {
          columns: {
            userId: true,
            firstName: true,
            lastName: true,
            nickName: true,
            role: true,
          },
        },
        logEntries: {
          columns: {
            logId: false,
          },
          with: {
            logRevisions: {
              columns: {
                logEntryId: false,
                revisedBy: false,
              },
              with: {
                userRevise: {
                  columns: {
                    userId: true,
                    firstName: true,
                    lastName: true,
                    nickName: true,
                    role: true,
                  },
                },
              },
              orderBy: {
                logRevisionId: 'desc',
              },
            },
          },
          orderBy: {
            logEntryId: 'desc',
          },
        },
      },
    });

    if (log == null) {
      throw NotFound('log');
    }

    if (!this.environmentService.isProd) {
      this.databaseLogger.log(`Retrieved log id ${logId} from database`);
    }

    await this.cacheService.set(cacheKey, log);

    return log;
  }

  async reviewLog(logId: number, params: ReviewParams) {
    const { userId } = params;

    const parkingLog = await this.db.query.parkingLogs.findFirst({
      columns: {
        logId: true,
        reviewedBy: true,
      },
      where: {
        logId: { eq: logId },
      },
    });

    if (parkingLog == null) {
      throw NotFound('log');
    }

    if (parkingLog.reviewedBy != null) {
      throw AlreadyExists('reviewedBy');
    }

    const reviewedLog = await this.db.transaction(async (tx) => {
      await tx
        .update(parkingLogs)
        .set({ reviewedBy: userId, reviewedAt: new Date().toISOString() })
        .where(eq(parkingLogs.logId, logId));

      return tx.query.parkingLogs.findFirst({
        columns: {
          logId: true,
          action: true,
          reviewedAt: true,
        },
        where: {
          logId: { eq: logId },
        },
        with: {
          userReview: {
            columns: {
              userId: true,
              firstName: true,
              lastName: true,
              nickName: true,
              role: true,
            },
          },
        },
      });
    });

    await this.cacheService.delete(CACHE_KEYS.PARKING.LOGS.BY_ID(logId));

    if (!this.environmentService.isProd) {
      this.cacheLogger.log(`Deleted log id ${logId} from cache`);
    }

    return reviewedLog!;
  }

  async reviseLogEntries(params: ReviseParams) {
    const { logEntries, userId } = params;

    const logEntryIds = logEntries.map(({ logEntryId }) => logEntryId);

    if (logEntryIds.length !== [...new Set(logEntryIds)].length) {
      throw Unprocessable('logEntryId');
    }

    const notFoundResult = await Promise.allSettled([
      ...logEntries.map(({ logEntryId }) =>
        this.validateLogRevisionsForeignKeyFields({ logEntryId }),
      ),
    ]);

    const notFoundLogEntryIds: number[] = [];

    notFoundResult.forEach((result, index) => {
      if (
        result.status === 'rejected' &&
        result.reason instanceof NotFoundException
      ) {
        notFoundLogEntryIds.push(logEntries[index].logEntryId);
      } else if (result.status === 'rejected') {
        throw result.reason;
      }
    });

    if (notFoundLogEntryIds.length > 0) {
      throw NotFound(
        ...notFoundLogEntryIds.map((logEntryId) => `logEntryId${logEntryId}`),
      );
    }

    const logIds: Set<number> = new Set();

    const logRevisions = await this.db.transaction(async (tx) => {
      const logRevisionIds: number[] = [];

      for (const { logEntryId, amount } of logEntries) {
        const logEntry = (await tx.query.parkingLogEntries.findFirst({
          columns: {
            logEntryId: true,
            logId: true,
            amount: true,
          },
          where: {
            logEntryId: { eq: logEntryId },
          },
        }))!;

        if (amount === logEntry.amount) {
          throw Unprocessable('amountBefore', 'amountAfter');
        }

        const [logRevision] = await tx
          .insert(parkingLogRevisions)
          .values({
            logEntryId,
            amountBefore: logEntry.amount,
            amountAfter: amount,
            revisedBy: userId,
          })
          .returning({ logRevisionId: parkingLogRevisions.logRevisionId });

        await tx
          .update(parkingLogEntries)
          .set({ amount })
          .where(eq(parkingLogEntries.logEntryId, logEntryId));

        logIds.add(logEntry.logId);
        logRevisionIds.push(logRevision.logRevisionId);
      }

      return tx.query.parkingLogRevisions.findMany({
        columns: {
          revisedBy: false,
        },
        where: {
          logRevisionId: { in: logRevisionIds },
        },
        with: {
          userRevise: {
            columns: {
              userId: true,
              firstName: true,
              lastName: true,
              nickName: true,
              role: true,
            },
          },
        },
      });
    });

    await Promise.all(
      [...logIds].map(async (logId) => {
        await this.cacheService.delete(CACHE_KEYS.PARKING.LOGS.BY_ID(logId));

        if (!this.environmentService.isProd) {
          this.cacheLogger.log(`Deleted log id ${logId} from cache`);
        }
      }),
    );

    return { logRevisions };
  }

  private async validateLogRevisionsForeignKeyFields(
    params: ValidateLogRevisionsForeignKeyFieldsParams,
  ) {
    const { logEntryId } = params;

    if (logEntryId == null) {
      return;
    }

    const result = await Promise.allSettled([
      logEntryId != null ? this.ensureLogEntryExists(logEntryId) : undefined,
    ]);

    const fields: string[] = [];
    const foreignKeyFields = [
      {
        field: 'logEntry',
        value: logEntryId,
      },
    ] as const;

    foreignKeyFields.forEach(({ field, value }, index) => {
      if (
        value != null &&
        result[index].status === 'rejected' &&
        result[index].reason instanceof NotFoundException
      ) {
        fields.push(field);
      } else if (result[index].status === 'rejected') {
        throw result[index].reason;
      }
    });

    if (fields.length > 0) {
      throw NotFound(...fields);
    }
  }
}
