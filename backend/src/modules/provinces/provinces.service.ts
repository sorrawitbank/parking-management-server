import { Inject, Injectable, Logger } from '@nestjs/common';
import { CACHE_KEYS } from '../../common/cache/cache.constant';
import { CacheService } from '../../common/cache/cache.service';
import { NotFound } from '../../common/errors';
import { EnvironmentService } from '../../common/services/environment.service';
import { DATABASE_CONNECTION } from '../../database/database.constants';
import { type Database } from '../../database/interfaces';

@Injectable()
export class ProvincesService {
  constructor(
    @Inject(DATABASE_CONNECTION) private readonly db: Database,
    private readonly cacheService: CacheService,
    private readonly environmentService: EnvironmentService,
  ) {}

  private readonly databaseLogger = new Logger('Database');
  private readonly cacheLogger = new Logger('Cache');

  async ensureProvinceExists(provinceId: number) {
    const province = await this.db.query.provinces.findFirst({
      columns: {
        provinceId: true,
      },
      where: {
        provinceId: { eq: provinceId },
      },
    });

    if (province == null) {
      throw NotFound('province');
    }
  }

  async getProvinces() {
    const cacheKey = CACHE_KEYS.PROVINCES.ALL;

    const cachedProvinces =
      await this.cacheService.get<typeof provinces>(cacheKey);

    if (cachedProvinces) {
      if (!this.environmentService.isProd) {
        this.cacheLogger.log('Returning provinces from cache');
      }

      return cachedProvinces;
    }

    const provinces = await this.db.query.provinces.findMany({
      columns: {
        createdAt: false,
        updatedAt: false,
      },
    });

    this.databaseLogger.log('Retrieved provinces from database');

    await this.cacheService.set(cacheKey, provinces, 7 * 24 * 60 * 60 * 1000);

    return provinces;
  }
}
