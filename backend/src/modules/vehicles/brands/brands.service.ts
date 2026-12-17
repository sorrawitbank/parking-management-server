import { Inject, Injectable, Logger } from '@nestjs/common';
import { CACHE_KEYS } from '../../../common/cache/cache.constant';
import { CacheService } from '../../../common/cache/cache.service';
import { NotFound } from '../../../common/errors';
import { EnvironmentService } from '../../../common/services/environment.service';
import { DATABASE_CONNECTION } from '../../../database/database.constants';
import { type Database } from '../../../database/interfaces';

@Injectable()
export class BrandsService {
  constructor(
    @Inject(DATABASE_CONNECTION) private readonly db: Database,
    private readonly cacheService: CacheService,
    private readonly environmentService: EnvironmentService,
  ) {}

  private readonly databaseLogger = new Logger('Database');
  private readonly cacheLogger = new Logger('Cache');

  async ensureVehicleBrandExists(vehicleBrandId: number) {
    const vehicleBrand = await this.db.query.vehicleBrands.findFirst({
      columns: {
        vehicleBrandId: true,
      },
      where: {
        vehicleBrandId: { eq: vehicleBrandId },
      },
    });

    if (vehicleBrand == null) {
      throw NotFound('vehicleBrand');
    }
  }

  async getVehicleBrands() {
    const cacheKey = CACHE_KEYS.VEHICLES.BRANDS.ALL;

    const cachedVehicleBrands =
      await this.cacheService.get<typeof vehicleBrands>(cacheKey);

    if (cachedVehicleBrands) {
      if (!this.environmentService.isProd) {
        this.cacheLogger.log('Return vehicle brands from cache');
      }

      return cachedVehicleBrands;
    }

    const vehicleBrands = await this.db.query.vehicleBrands.findMany({
      columns: {
        createdAt: false,
        updatedAt: false,
      },
    });

    this.databaseLogger.log('Retrieved vehicle brands from database');

    await this.cacheService.set(
      cacheKey,
      vehicleBrands,
      7 * 24 * 60 * 60 * 1000,
    );

    return vehicleBrands;
  }
}
