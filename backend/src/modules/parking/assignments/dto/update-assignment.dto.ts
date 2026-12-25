import { PartialType, PickType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  Max,
  Min,
} from 'class-validator';
import { CreateAssignmentDto } from './create-assignment.dto';
import { SlotIdDto } from '../../slots/dto/slot-id.dto';
import { ToCase, Trim } from '../../../../common/decorators';
import { ErrorType } from '../../../../common/enums/error-type.enum';
import { PaymentMethod } from '../../../../common/enums/payment-method.enum';

export class UpdateAssignmentDto extends PartialType(
  PickType(CreateAssignmentDto, ['tenantId', 'monthlyFee'] as const),
  { skipNullProperties: false },
) {}

export class PayAssignmentDto {
  @Max(12, { message: ErrorType.ABOVE_MAXIMUM })
  @Min(1, { message: ErrorType.BELOW_MINIMUM })
  @IsInt({ message: ErrorType.INVALID_TYPE })
  @IsOptional()
  @Type(() => Number)
  readonly months: number = 1;

  @IsEnum(PaymentMethod, { message: ErrorType.INVALID_FORMAT })
  @IsNotEmpty({ message: ErrorType.REQUIRED })
  @ToCase('Upper')
  @Trim()
  readonly paymentMethod: PaymentMethod;
}

export class MoveAssignmentDto extends SlotIdDto {}

export class CancelAssignmentDto {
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
