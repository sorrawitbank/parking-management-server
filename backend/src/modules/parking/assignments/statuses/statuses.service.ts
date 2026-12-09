import { Inject, Injectable, Logger } from '@nestjs/common';
import { CACHE_KEYS } from '../../../../common/cache/cache.constant';
import { CacheService } from '../../../../common/cache/cache.service';
import { EnvironmentService } from '../../../../common/services/environment.service';
import { DATABASE_CONNECTION } from '../../../../database/database.constants';
import { type Database } from '../../../../database/interfaces';

@Injectable()
export class StatusesService {
  constructor(
    @Inject(DATABASE_CONNECTION) private readonly db: Database,
    private readonly cacheService: CacheService,
    private readonly environmentService: EnvironmentService,
  ) {}

  private readonly databaseLogger = new Logger('Database');
  private readonly cacheLogger = new Logger('Cache');

  async getParkingAssignmentStatuses() {
    const cacheKey = CACHE_KEYS.PARKING.ASSIGNMENTS.STATUSES.ALL;

    const cachedParkingAssignmentStatuses =
      await this.cacheService.get<typeof parkingAssignmentStatuses>(cacheKey);

    if (cachedParkingAssignmentStatuses) {
      if (!this.environmentService.isProd) {
        this.cacheLogger.log('Return parking assignment statuses from cache');
      }

      return cachedParkingAssignmentStatuses;
    }

    const parkingAssignmentStatuses =
      await this.db.query.parkingAssignmentStatuses.findMany({
        columns: {
          createdAt: false,
          updatedAt: false,
        },
      });

    this.databaseLogger.log(
      'Retrieved parking assignment statuses from database',
    );

    await this.cacheService.set(
      cacheKey,
      parkingAssignmentStatuses,
      7 * 24 * 60 * 60 * 1000,
    );

    return parkingAssignmentStatuses;
  }
}
