import { PickType } from '@nestjs/mapped-types';
import { Expose, Type } from 'class-transformer';
import { LogResponseDto } from './log-response.dto';
import { TenantResponseDto } from '../../../tenants/dto/tenant-response.dto';
import { PaginationResponseDto } from '../../../../common/dto/pagination-response.dto';

class TenantInLogDto extends PickType(TenantResponseDto, [
  'tenantId',
  'name',
] as const) {}

export class GetLogsResponse extends LogResponseDto {
  @Expose()
  @Type(() => TenantInLogDto)
  tenant: TenantInLogDto;
}

export class GetLogsResponseDto extends PaginationResponseDto<GetLogsResponse> {}
