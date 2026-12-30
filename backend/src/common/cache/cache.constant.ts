export const CACHE_KEYS = {
  PARKING: {
    ASSIGNMENTS: {
      STATUSES: {
        ALL: 'parking_assignments_statuses:all',
      },
    },
    LOGS: {
      BY_ID: (logId: number) => `logs:${logId}`,
    },
    SLOTS: {
      ALL: 'parking_slots:all',
      STATUSES: {
        ALL: 'parking_slots_statuses:all',
      },
    },
  },
  PROVINCES: {
    ALL: 'provinces:all',
  },
  TENANTS: {
    BY_ID: (tenantId: string) => `tenants:${tenantId}`,
  },
  VEHICLES: {
    BY_ID: (vehicleId: string) => `vehicles:${vehicleId}`,
    BRANDS: {
      ALL: 'vehicle_brands:all',
    },
    TYPES: {
      ALL: 'vehicle_types:all',
    },
  },
};
