import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsNotEmpty,
  IsNumber,
  ValidateNested,
} from 'class-validator';
import { LogEntryIdDto } from './log-entry-id.dto';
import { ErrorType } from '../../../../common/enums/error-type.enum';

class LogEntryInReviseLogEntriesDto extends LogEntryIdDto {
  @IsNumber({ maxDecimalPlaces: 2 }, { message: ErrorType.INVALID_TYPE })
  @IsNotEmpty({ message: ErrorType.REQUIRED })
  @Type(() => Number)
  readonly amount: number;
}

export class ReviseLogEntriesDto {
  @ValidateNested({ each: true, message: ErrorType.INVALID_TYPE })
  @ArrayNotEmpty({ message: ErrorType.REQUIRED })
  @IsArray({ message: ErrorType.INVALID_TYPE })
  @IsNotEmpty({ message: ErrorType.REQUIRED })
  @Type(() => LogEntryInReviseLogEntriesDto)
  readonly logEntries: LogEntryInReviseLogEntriesDto[];
}
