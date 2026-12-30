import { IntersectionType, PickType } from '@nestjs/mapped-types';
import { LogResponseDto } from './log-response.dto';
import { AuditResponseDto } from '../../../../common/dto/audit-response.dto';

export class ReviewLogResponseDto extends IntersectionType(
  PickType(LogResponseDto, ['logId', 'action', 'userReview'] as const),
  PickType(AuditResponseDto, ['reviewedAt'] as const),
) {}
