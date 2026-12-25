import { IntersectionType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  MaxDate,
  Min,
  MinDate,
} from 'class-validator';
import { addDays } from 'date-fns';
import { SlotIdDto } from '../../slots/dto/slot-id.dto';
import { TenantIdDto } from '../../../tenants/dto/tenant-id.dto';
import { IsOnlyDate, ToCase, Trim } from '../../../../common/decorators';
import { ErrorType } from '../../../../common/enums/error-type.enum';
import { PaymentMethod } from '../../../../common/enums/payment-method.enum';
import { toStartOfDayUtc } from '../../../../common/utils';

export class CreateAssignmentDto extends IntersectionType(
  TenantIdDto,
  SlotIdDto,
) {
  @Min(0, { message: ErrorType.BELOW_MINIMUM })
  @IsNumber({ maxDecimalPlaces: 2 }, { message: ErrorType.INVALID_TYPE })
  @IsNotEmpty({ message: ErrorType.REQUIRED })
  @Type(() => Number)
  readonly monthlyFee: number;

  @MaxDate(() => toStartOfDayUtc(addDays(new Date(), 14)), {
    message: ErrorType.ABOVE_MAXIMUM,
  })
  @MinDate(() => toStartOfDayUtc(addDays(new Date(), -7)), {
    message: ErrorType.BELOW_MINIMUM,
  })
  @IsOnlyDate({ message: ErrorType.INVALID_FORMAT })
  @IsNotEmpty({ message: ErrorType.REQUIRED })
  @Type(() => Date)
  readonly assignedDate: Date;

  @Min(0, { message: ErrorType.BELOW_MINIMUM })
  @IsNumber({ maxDecimalPlaces: 2 }, { message: ErrorType.INVALID_TYPE })
  @IsNotEmpty({ message: ErrorType.REQUIRED })
  @Type(() => Number)
  readonly actuallyPay: number;

  @IsEnum(PaymentMethod, { message: ErrorType.INVALID_FORMAT })
  @IsNotEmpty({ message: ErrorType.REQUIRED })
  @ToCase('Upper')
  @Trim()
  readonly paymentMethod: PaymentMethod;
}
