import { PickType } from '@nestjs/mapped-types';
import { Expose, Type } from 'class-transformer';
import { LogEntryResponseDto } from './log-entry-response.dto';
import { UserResponseDto } from '../../../users/dto/user-response.dto';

class UserInLogRevisionDto extends PickType(UserResponseDto, [
  'userId',
  'firstName',
  'lastName',
  'nickName',
  'role',
] as const) {}

export class LogRevisionResponseDto extends PickType(LogEntryResponseDto, [
  'logEntryId',
] as const) {
  @Expose()
  logRevisionId: number;

  @Expose()
  amountBefore: number;

  @Expose()
  amountAfter: number;

  @Expose()
  @Type(() => UserInLogRevisionDto)
  userRevise: UserInLogRevisionDto;
}
