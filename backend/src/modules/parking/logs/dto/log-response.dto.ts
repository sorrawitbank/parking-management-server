import { PickType } from '@nestjs/mapped-types';
import { Expose, Type } from 'class-transformer';
import { AssignmentResponseDto } from '../../assignments/dto/assignment-response.dto';
import { UserResponseDto } from '../../../users/dto/user-response.dto';
import { AssignmentAction } from '../../../../common/enums/assignment-action.enum';

class UserInLogDto extends PickType(UserResponseDto, [
  'userId',
  'firstName',
  'lastName',
  'nickName',
  'role',
] as const) {}

export class LogResponseDto extends PickType(AssignmentResponseDto, [
  'assignmentId',
] as const) {
  @Expose()
  logId: number;

  @Expose()
  action: AssignmentAction;

  @Expose()
  @Type(() => UserInLogDto)
  userCreate: UserInLogDto;

  @Expose()
  @Type(() => UserInLogDto)
  userReview: UserInLogDto | null;
}
