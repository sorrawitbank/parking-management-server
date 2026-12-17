import { Expose } from 'class-transformer';

export class StatusResponseDto {
  @Expose()
  assignmentStatusId: number;

  @Expose()
  nameTh: string;

  @Expose()
  nameEn: string;

  @Expose()
  backgroundColorLight: string;

  @Expose()
  backgroundColorDark: string;

  @Expose()
  textColorLight: string;

  @Expose()
  textColorDark: string;

  @Expose()
  monthDiffRange: Int4RangeValue;
}
