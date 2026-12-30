import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { RouterModule } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CacheModule } from './common/cache/cache.module';
import { CommonModule } from './common/common.module';
import { DatabaseModule } from './database/database.module';
import { SupabaseModule } from './infrastructure/supabase/supabase.module';
import { AuthModule } from './modules/auth/auth.module';
import { AssignmentsModule as ParkingAssignmentsModule } from './modules/parking/assignments/assignments.module';
import { CalculationsModule as ParkingAssignmentCalculationsModule } from './modules/parking/assignments/calulations/calculations.module';
import { StatusesModule as ParkingAssignmentStatusesModule } from './modules/parking/assignments/statuses/statuses.module';
import { LogsModule as ParkingLogsModule } from './modules/parking/logs/logs.module';
import { SlotsModule as ParkingSlotsModule } from './modules/parking/slots/slots.module';
import { StatusesModule as ParkingSlotStatusesModule } from './modules/parking/slots/statuses/statuses.module';
import { ProvincesModule } from './modules/provinces/provinces.module';
import { TenantsModule } from './modules/tenants/tenants.module';
import { UsersModule } from './modules/users/users.module';
import { BrandsModule as VehicleBrandsModule } from './modules/vehicles/brands/brands.module';
import { TypesModule as VehicleTypesModule } from './modules/vehicles/types/types.module';
import { VehiclesModule } from './modules/vehicles/vehicles.module';
import { RequestLoggerMiddleware } from './request-logger.middleware';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    CacheModule,
    CommonModule,
    AuthModule,
    DatabaseModule,
    ParkingAssignmentCalculationsModule,
    ParkingAssignmentStatusesModule,
    ParkingAssignmentsModule,
    ParkingLogsModule,
    ParkingSlotStatusesModule,
    ParkingSlotsModule,
    ProvincesModule,
    SupabaseModule,
    TenantsModule,
    UsersModule,
    VehicleBrandsModule,
    VehicleTypesModule,
    VehiclesModule,
    RouterModule.register([
      {
        path: 'auth',
        module: AuthModule,
      },
      {
        path: 'parking',
        children: [
          {
            path: 'assignments',
            module: ParkingAssignmentsModule,
            children: [
              {
                path: 'calculations',
                module: ParkingAssignmentCalculationsModule,
              },
              {
                path: 'statuses',
                module: ParkingAssignmentStatusesModule,
              },
            ],
          },
          {
            path: 'logs',
            module: ParkingLogsModule,
          },
          {
            path: 'slots',
            module: ParkingSlotsModule,
            children: [
              {
                path: 'statuses',
                module: ParkingSlotStatusesModule,
              },
            ],
          },
        ],
      },
      {
        path: 'provinces',
        module: ProvincesModule,
      },
      {
        path: 'tenants',
        module: TenantsModule,
      },
      {
        path: 'vehicles',
        module: VehiclesModule,
        children: [
          {
            path: 'brands',
            module: VehicleBrandsModule,
          },
          {
            path: 'types',
            module: VehicleTypesModule,
          },
        ],
      },
    ]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestLoggerMiddleware).forRoutes('*');
  }
}
