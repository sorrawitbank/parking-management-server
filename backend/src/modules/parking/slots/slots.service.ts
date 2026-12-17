import { Inject, Injectable, Logger } from '@nestjs/common';
import { CACHE_KEYS } from '../../../common/cache/cache.constant';
import { CacheService } from '../../../common/cache/cache.service';
import { NotFound } from '../../../common/errors';
import { EnvironmentService } from '../../../common/services/environment.service';
import { DATABASE_CONNECTION } from '../../../database/database.constants';
import { type Database } from '../../../database/interfaces';

@Injectable()
export class SlotsService {
  constructor(
    @Inject(DATABASE_CONNECTION) private readonly db: Database,
    private readonly cacheService: CacheService,
    private readonly environmentService: EnvironmentService,
  ) {}

  private readonly databaseLogger = new Logger('Database');
  private readonly cacheLogger = new Logger('Cache');

  async ensureParkingSlotExists(slotId: string) {
    const parkingSlot = await this.db.query.parkingSlots.findFirst({
      columns: {
        slotId: true,
      },
      where: {
        slotId: { eq: slotId },
      },
    });

    if (parkingSlot == null) {
      throw NotFound('slot');
    }
  }

  async getParkingSlots() {
    const cacheKey = CACHE_KEYS.PARKING.SLOTS.ALL;

    const cachedParkingSlots =
      await this.cacheService.get<typeof parkingSlots>(cacheKey);

    if (cachedParkingSlots) {
      if (!this.environmentService.isProd) {
        this.cacheLogger.log('Return parking slots from cache');
      }

      return cachedParkingSlots;
    }

    const parkingSlots = await this.db.query.parkingSlots.findMany({
      columns: {
        createdAt: false,
        updatedAt: false,
      },
    });

    this.databaseLogger.log('Retrieved parking slots from database');

    await this.cacheService.set(
      cacheKey,
      parkingSlots,
      7 * 24 * 60 * 60 * 1000,
    );

    return parkingSlots;
  }

  async getParkingSlotsWithStatus() {
    return this.db.query.parkingSlotsWithStatus.findMany();
  }

  async getParkingSlotsWithStatusById(slotId: string) {
    const parkingSlot = await this.db.query.parkingSlotsWithStatus.findFirst({
      where: {
        slotId: { eq: slotId },
      },
    });

    if (parkingSlot == null) {
      throw NotFound('slot');
    }

    return parkingSlot;
  }
}
