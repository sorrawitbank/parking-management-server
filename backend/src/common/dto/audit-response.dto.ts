import { Expose } from 'class-transformer';

export class AuditResponseDto {
  @Expose()
  createdAt: string;

  @Expose()
  updatedAt: string;

  @Expose()
  reviewedAt: string | null;

  @Expose()
  revisedAt: string;
}
