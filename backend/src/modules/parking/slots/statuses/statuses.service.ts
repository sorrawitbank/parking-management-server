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

  async getParkingSlotStatuses() {
    const cacheKey = CACHE_KEYS.PARKING.SLOTS.STATUSES.ALL;

    const cachedParkingSlotStatuses =
      await this.cacheService.get<typeof parkingSlotStatuses>(cacheKey);

    if (cachedParkingSlotStatuses) {
      if (!this.environmentService.isProd) {
        this.cacheLogger.log('Return parking slot statuses from cache');
      }

      return cachedParkingSlotStatuses;
    }

    const parkingSlotStatuses =
      await this.db.query.parkingSlotStatuses.findMany({
        columns: {
          createdAt: false,
          updatedAt: false,
        },
      });

    this.databaseLogger.log('Retrieved parking slot statuses from database');

    await this.cacheService.set(
      cacheKey,
      parkingSlotStatuses,
      7 * 24 * 60 * 60 * 1000,
    );

    return parkingSlotStatuses;
  }
}
