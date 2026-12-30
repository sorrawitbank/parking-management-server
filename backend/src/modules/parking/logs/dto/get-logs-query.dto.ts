import { IsBoolean, IsEnum, IsOptional, IsUUID } from 'class-validator';
import {
  ParseBoolean,
  ParseStringArray,
  ToCase,
} from '../../../../common/decorators';
import { PaginationQueryDto } from '../../../../common/dto/pagination-query.dto';
import { AssignmentAction } from '../../../../common/enums/assignment-action.enum';
import { ErrorType } from '../../../../common/enums/error-type.enum';

export class GetLogsQueryDto extends PaginationQueryDto {
  @IsEnum(AssignmentAction, { each: true, message: ErrorType.INVALID_FORMAT })
  @IsOptional()
  @ParseStringArray()
  @ToCase('Upper')
  readonly actions?: AssignmentAction[];

  @IsUUID(4, { each: true, message: ErrorType.INVALID_FORMAT })
  @IsOptional()
  @ParseStringArray()
  readonly createdByUserIds?: string[];

  @IsBoolean({ message: ErrorType.INVALID_TYPE })
  @IsOptional()
  @ParseBoolean({ strict: true })
  readonly isReviewed?: boolean;
}
