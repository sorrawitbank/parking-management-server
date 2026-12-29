import { Inject, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { eq, operators } from 'drizzle-orm';
import { concat } from 'drizzle-orm/pg-core/expressions';
import { BrandsService } from './brands/brands.service';
import { GetVehiclesQueryDto } from './dto/get-vehicles-query.dto';
import { TypesService } from './types/types.service';
import { ProvincesService } from '../provinces/provinces.service';
import { TenantsService } from '../tenants/tenants.service';
import { CACHE_KEYS } from '../../common/cache/cache.constant';
import { CacheService } from '../../common/cache/cache.service';
import { PaginationMetaDto } from '../../common/dto/pagination-meta.dto';
import { AlreadyExists, NotFound, Required } from '../../common/errors';
import { EnvironmentService } from '../../common/services/environment.service';
import { DATABASE_CONNECTION } from '../../database/database.constants';
import { vehicles } from '../../database/database.schemas';

@Injectable()
export class VehiclesService {
  constructor(
    @Inject(DATABASE_CONNECTION) private readonly db: Database,
    private readonly cacheService: CacheService,
    private readonly environmentService: EnvironmentService,
    private readonly tenantsService: TenantsService,
    private readonly provincesService: ProvincesService,
    private readonly typesService: TypesService,
    private readonly brandsService: BrandsService,
  ) {}

  private readonly databaseLogger = new Logger('Database');
  private readonly cacheLogger = new Logger('Cache');

  async getVehicles(query: GetVehiclesQueryDto) {
    const { page, limit, offset, ...conditions } = query;

    const rawWhereClause: FindManyWhere<'vehicles'>['RAW'] = Object.values(
      conditions,
    ).some((value) => value !== undefined)
      ? (table, { and, ilike, inArray, isNotNull, isNull, or }) => {
          const {
            provinceIds,
            vehicleTypeIds,
            vehicleBrandIds,
            includeNullBrand,
            keyword,
          } = conditions;

          return and(
            provinceIds ? inArray(table.provinceId, provinceIds) : undefined,
            vehicleTypeIds
              ? inArray(table.vehicleTypeId, vehicleTypeIds)
              : undefined,
            includeNullBrand === undefined
              ? vehicleBrandIds
                ? inArray(table.vehicleBrandId, vehicleBrandIds)
                : undefined
              : includeNullBrand
                ? or(
                    vehicleBrandIds
                      ? inArray(table.vehicleBrandId, vehicleBrandIds)
                      : undefined,
                    isNull(table.vehicleBrandId),
                  )
                : vehicleBrandIds
                  ? inArray(table.vehicleBrandId, vehicleBrandIds)
                  : isNotNull(table.vehicleBrandId),
            keyword
              ? or(
                  ilike(
                    concat(table.licensePlatePrefix, table.licensePlateNumber),
                    `%${keyword}%`,
                  ),
                  ilike(table.note, `%${keyword}%`),
                )
              : undefined,
          )!;
        }
      : undefined;

    const [result, total] = await Promise.all([
      this.db.query.vehicles.findMany({
        columns: {
          tenantId: false,
          note: false,
          createdAt: false,
          updatedAt: false,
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
        },
        orderBy: {
          updatedAt: 'desc',
          vehicleId: 'asc',
        },
        limit,
        offset,
      }),
      this.db.$count(
        vehicles,
        rawWhereClause && rawWhereClause(vehicles, operators),
      ),
    ]);

    return {
      vehicles: result,
      pagination: new PaginationMetaDto(page, limit, total),
    };
  }

  async getVehicleById(vehicleId: string) {
    const cacheKey = CACHE_KEYS.VEHICLES.BY_ID(vehicleId);

    const cachedVehicle = await this.cacheService.get<typeof vehicle>(cacheKey);

    if (cachedVehicle != null) {
      if (!this.environmentService.isProd) {
        this.cacheLogger.log(`Return vehicle id ${vehicleId} from cache`);
      }

      return cachedVehicle;
    }

    const vehicle = await this.db.query.vehicles.findFirst({
      columns: {
        tenantId: false,
      },
      where: {
        vehicleId: { eq: vehicleId },
      },
      with: {
        tenant: {
          columns: {
            tenantId: true,
            name: true,
          },
        },
      },
    });

    if (vehicle == null) {
      throw NotFound('vehicle');
    }

    if (!this.environmentService.isProd) {
      this.databaseLogger.log(
        `Retrieved vehicle id ${vehicleId} from database`,
      );
    }

    await this.cacheService.set(cacheKey, vehicle);

    return vehicle;
  }

  async createVehicle(vehicle: typeof vehicles.$inferInsert) {
    const {
      tenantId,
      licensePlatePrefix,
      licensePlateNumber,
      provinceId,
      vehicleTypeId,
      vehicleBrandId,
    } = vehicle;

    await this.validateVehicleForeignKeyFields({
      tenantId,
      provinceId,
      vehicleTypeId,
      vehicleBrandId,
    });

    await this.validateVehicleUniqueFields({
      licensePlatePrefix,
      licensePlateNumber,
      provinceId,
    });

    const createdVehicle = await this.db.transaction(async (tx) => {
      const [createdVehicle] = await tx
        .insert(vehicles)
        .values(vehicle)
        .returning({ vehicleId: vehicles.vehicleId });

      return tx.query.vehicles.findFirst({
        columns: {
          tenantId: false,
          updatedAt: false,
        },
        where: {
          vehicleId: { eq: createdVehicle.vehicleId },
        },
        with: {
          tenant: {
            columns: {
              tenantId: true,
              name: true,
            },
          },
        },
      });
    });

    return createdVehicle!;
  }

  async updateVehicle(
    vehicleId: string,
    vehicle: Partial<typeof vehicles.$inferInsert>,
  ) {
    if (Object.keys(vehicle).length === 0) {
      throw Required('body');
    }

    const {
      tenantId,
      licensePlatePrefix,
      licensePlateNumber,
      provinceId,
      vehicleTypeId,
      vehicleBrandId,
    } = vehicle;

    await this.validateVehicleForeignKeyFields({
      tenantId,
      provinceId,
      vehicleTypeId,
      vehicleBrandId,
    });

    await this.validateVehicleUniqueFields({
      licensePlatePrefix,
      licensePlateNumber,
      provinceId,
      excludeVehicleId: vehicleId,
    });

    const updatedVehicle = await this.db.transaction(async (tx) => {
      const [updatedVehicle] = await tx
        .update(vehicles)
        .set(vehicle)
        .where(eq(vehicles.vehicleId, vehicleId))
        .returning({ vehicleId: vehicles.vehicleId });

      if (updatedVehicle == null) {
        throw NotFound('vehicle');
      }

      return tx.query.vehicles.findFirst({
        columns: {
          tenantId: false,
          createdAt: false,
        },
        where: {
          vehicleId: { eq: vehicleId },
        },
        with: {
          tenant: {
            columns: {
              tenantId: true,
              name: true,
            },
          },
        },
      });
    });

    await this.cacheService.delete(CACHE_KEYS.VEHICLES.BY_ID(vehicleId));

    if (!this.environmentService.isProd) {
      this.cacheLogger.log(`Deleted vehicle id ${vehicleId} from cache`);
    }

    return updatedVehicle!;
  }

  async deleteVehicle(vehicleId: string) {
    const [deletedVehicle] = await this.db
      .delete(vehicles)
      .where(eq(vehicles.vehicleId, vehicleId))
      .returning({ vehicleId: vehicles.vehicleId });

    if (deletedVehicle == null) {
      throw NotFound('vehicle');
    }

    await this.cacheService.delete(CACHE_KEYS.VEHICLES.BY_ID(vehicleId));

    this.cacheLogger.log(`Deleted vehicle id ${vehicleId} from cache`);
  }

  private async validateVehicleForeignKeyFields(
    params: ValidateVehicleForeignKeyFieldsParams,
  ) {
    const { tenantId, provinceId, vehicleTypeId, vehicleBrandId } = params;

    if (
      tenantId == null &&
      provinceId == null &&
      vehicleTypeId == null &&
      vehicleBrandId == null
    ) {
      return;
    }

    const results = await Promise.allSettled([
      tenantId != null
        ? this.tenantsService.ensureTenantExists(tenantId)
        : undefined,
      provinceId != null
        ? this.provincesService.ensureProvinceExists(provinceId)
        : undefined,
      vehicleTypeId != null
        ? this.typesService.ensureVehicleTypeExists(vehicleTypeId)
        : undefined,
      vehicleBrandId != null
        ? this.brandsService.ensureVehicleBrandExists(vehicleBrandId)
        : undefined,
    ]);

    const fields: string[] = [];
    const foreignKeyFields = [
      {
        field: 'tenant',
        value: tenantId,
      },
      {
        field: 'province',
        value: provinceId,
      },
      {
        field: 'vehicleType',
        value: vehicleTypeId,
      },
      {
        field: 'vehicleBrand',
        value: vehicleBrandId,
      },
    ] as const;

    foreignKeyFields.forEach(({ field, value }, index) => {
      if (
        value != null &&
        results[index].status === 'rejected' &&
        results[index].reason instanceof NotFoundException
      ) {
        fields.push(field);
      } else if (results[index].status === 'rejected') {
        throw results[index].reason;
      }
    });

    if (fields.length > 0) {
      throw NotFound(...fields);
    }
  }

  private async validateVehicleUniqueFields(
    params: ValidateVehicleUniqueFieldsParams,
  ) {
    const {
      licensePlatePrefix,
      licensePlateNumber,
      provinceId,
      excludeVehicleId,
    } = params;

    if (
      licensePlatePrefix == null &&
      licensePlateNumber == null &&
      provinceId == null
    ) {
      return;
    }

    const uniqueFields = [
      {
        field: 'licensePlatePrefix',
        key: 'licensePlatePrefix',
        value: licensePlatePrefix,
      },
      {
        field: 'licensePlateNumber',
        key: 'licensePlateNumber',
        value: licensePlateNumber,
      },
      {
        field: 'province',
        key: 'provinceId',
        value: provinceId,
      },
    ] as const;

    const whereClause: FindManyWhere<'vehicles'>['AND'] = [];

    if (licensePlatePrefix && licensePlateNumber && provinceId) {
      whereClause.push(
        { licensePlatePrefix: { eq: licensePlatePrefix } },
        { licensePlateNumber: { eq: licensePlateNumber } },
        { provinceId: { eq: provinceId } },
      );
    } else if (excludeVehicleId) {
      const excludeVehicle = await this.db.query.vehicles.findFirst({
        columns: {
          vehicleId: true,
          licensePlatePrefix: true,
          licensePlateNumber: true,
          provinceId: true,
        },
        where: {
          vehicleId: { eq: excludeVehicleId },
        },
      });

      if (excludeVehicle == null) {
        throw NotFound('vehicle');
      }

      whereClause.push({
        licensePlatePrefix: {
          eq: licensePlatePrefix ?? excludeVehicle.licensePlatePrefix,
        },
        licensePlateNumber: {
          eq: licensePlateNumber ?? excludeVehicle.licensePlateNumber,
        },
        provinceId: {
          eq: provinceId ?? excludeVehicle.provinceId,
        },
      });
    } else {
      const fields = uniqueFields
        .filter(({ value }) => value == null)
        .map((field) => field.field);

      throw Required(...fields);
    }

    const existingVehicles = await this.db.query.vehicles.findMany({
      where: {
        AND: [{ vehicleId: { ne: excludeVehicleId } }, ...whereClause],
      },
    });

    const conflicts = uniqueFields.filter(
      ({ key, value }) =>
        value != null &&
        existingVehicles.some((vehicle) => vehicle[key] === value),
    );

    if (conflicts.length > 0) {
      const fields = conflicts.map((item) => item.field);

      throw AlreadyExists(...fields);
    }
  }
}
