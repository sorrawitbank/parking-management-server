import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import { IsNumber, IsOptional, Min } from 'class-validator';
import { endOfMonth } from 'date-fns';
import { AssignmentIdDto } from '../../dto/assignment-id.dto';
import { IsEndOfMonth, IsOnlyDate } from '../../../../../common/decorators';
import { ErrorType } from '../../../../../common/enums/error-type.enum';
import { toStartOfDayUtc } from '../../../../../common/utils';

export class GetCancelDataQueryDto extends PartialType(AssignmentIdDto) {
  @Min(0, { message: ErrorType.BELOW_MINIMUM })
  @IsNumber({ maxDecimalPlaces: 2 }, { message: ErrorType.INVALID_TYPE })
  @IsOptional()
  @Type(() => Number)
  readonly monthlyFee: number = 1000;

  @IsOnlyDate({ message: ErrorType.INVALID_FORMAT })
  @IsOptional()
  @Type(() => Date)
  readonly endedDate: Date = toStartOfDayUtc(new Date());

  @IsEndOfMonth({ message: ErrorType.INVALID_FORMAT })
  @IsOnlyDate({ message: ErrorType.INVALID_FORMAT })
  @IsOptional()
  @Type(() => Date)
  readonly paidUntilMonth: Date = toStartOfDayUtc(endOfMonth(new Date()));

  @IsNumber({ maxDecimalPlaces: 2 }, { message: ErrorType.INVALID_TYPE })
  @IsOptional()
  @Type(() => Number)
  readonly actuallyPay?: number;
}
