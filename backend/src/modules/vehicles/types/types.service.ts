import { Inject, Injectable, Logger } from '@nestjs/common';
import { CACHE_KEYS } from '../../../common/cache/cache.constant';
import { CacheService } from '../../../common/cache/cache.service';
import { NotFound } from '../../../common/errors';
import { EnvironmentService } from '../../../common/services/environment.service';
import { DATABASE_CONNECTION } from '../../../database/database.constants';
import { type Database } from '../../../database/interfaces';

@Injectable()
export class TypesService {
  constructor(
    @Inject(DATABASE_CONNECTION) private readonly db: Database,
    private readonly cacheService: CacheService,
    private readonly environmentService: EnvironmentService,
  ) {}

  private readonly databaseLogger = new Logger('Database');
  private readonly cacheLogger = new Logger('Cache');

  async ensureVehicleTypeExists(vehicleTypeId: number) {
    const vehicleType = await this.db.query.vehicleTypes.findFirst({
      columns: {
        vehicleTypeId: true,
      },
      where: {
        vehicleTypeId: { eq: vehicleTypeId },
      },
    });

    if (vehicleType == null) {
      throw NotFound('vehicleType');
    }
  }

  async getVehicleTypes() {
    const cacheKey = CACHE_KEYS.VEHICLES.TYPES.ALL;

    const cachedVehicleTypes =
      await this.cacheService.get<typeof vehicleTypes>(cacheKey);

    if (cachedVehicleTypes) {
      if (!this.environmentService.isProd) {
        this.cacheLogger.log('Return vehicle types from cache');
      }

      return cachedVehicleTypes;
    }

    const vehicleTypes = await this.db.query.vehicleTypes.findMany({
      columns: {
        createdAt: false,
        updatedAt: false,
      },
    });

    this.databaseLogger.log('Retrieved vehicle types from database');

    await this.cacheService.set(
      cacheKey,
      vehicleTypes,
      7 * 24 * 60 * 60 * 1000,
    );

    return vehicleTypes;
  }
}
