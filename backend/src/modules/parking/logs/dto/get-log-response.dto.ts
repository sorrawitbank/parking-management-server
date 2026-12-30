import { IntersectionType, OmitType, PickType } from '@nestjs/mapped-types';
import { Expose, Type } from 'class-transformer';
import { LogEntryResponseDto } from './log-entry-response.dto';
import { LogResponseDto } from './log-response.dto';
import { LogRevisionResponseDto } from './log-revision-response.dto';
import { TenantResponseDto } from '../../../tenants/dto/tenant-response.dto';
import { AuditResponseDto } from '../../../../common/dto/audit-response.dto';

class TenantInLogDto extends PickType(TenantResponseDto, [
  'tenantId',
  'name',
] as const) {}

class LogRevisionInLogEntryDto extends IntersectionType(
  OmitType(LogRevisionResponseDto, ['logEntryId'] as const),
  PickType(AuditResponseDto, ['revisedAt'] as const),
) {}

class LogEntryInLogDto extends OmitType(LogEntryResponseDto, [
  'logId',
] as const) {
  @Expose()
  @Type(() => LogRevisionInLogEntryDto)
  logRevisions: LogRevisionInLogEntryDto[];
}

export class GetLogResponseDto extends IntersectionType(
  LogResponseDto,
  PickType(AuditResponseDto, ['createdAt', 'reviewedAt'] as const),
) {
  @Expose()
  @Type(() => TenantInLogDto)
  tenant: TenantInLogDto;

  @Expose()
  @Type(() => LogEntryInLogDto)
  logEntries: LogEntryInLogDto[];
}
