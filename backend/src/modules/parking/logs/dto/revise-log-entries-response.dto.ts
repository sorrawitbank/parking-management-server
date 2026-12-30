import { IntersectionType, PickType } from '@nestjs/mapped-types';
import { Expose, Type } from 'class-transformer';
import { LogRevisionResponseDto } from './log-revision-response.dto';
import { AuditResponseDto } from '../../../../common/dto/audit-response.dto';

export class LogRevisionInReviseLogEntriesDto extends IntersectionType(
  LogRevisionResponseDto,
  PickType(AuditResponseDto, ['revisedAt'] as const),
) {}

export class ReviseLogEntriesResponseDto {
  @Expose()
  @Type(() => LogRevisionInReviseLogEntriesDto)
  logRevisions: LogRevisionInReviseLogEntriesDto[];
}
