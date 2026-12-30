import { PickType } from '@nestjs/mapped-types';
import { Expose } from 'class-transformer';
import { LogResponseDto } from './log-response.dto';
import { PaymentMethod } from '../../../../common/enums/payment-method.enum';

export class LogEntryResponseDto extends PickType(LogResponseDto, [
  'logId',
] as const) {
  @Expose()
  logEntryId: number;

  @Expose()
  accountingMonth: string;

  @Expose()
  amount: number;

  @Expose()
  paymentMethod: PaymentMethod;
}
