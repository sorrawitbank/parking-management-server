import { Controller, Get, Query } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { CalculationsService } from './calculations.service';
import { GetCancelDataQueryDto } from './dto/get-cancel-data-query.dto';
import { GetCancelDataResponseDto } from './dto/get-cancel-data-response.dto';
import { GetRentDataQueryDto } from './dto/get-rent-data-query.dto';
import { GetRentDataResponseDto } from './dto/get-rent-data-response.dto';

@Controller()
export class CalculationsController {
  constructor(private readonly calculationsService: CalculationsService) {}

  @Get('rent')
  async getRentData(
    @Query() query: GetRentDataQueryDto,
  ): Promise<GetRentDataResponseDto> {
    const { assignedDate, monthlyFee, actuallyPay } = query;

    const data = {
      fee: this.calculationsService.calculateFee(monthlyFee, assignedDate, {
        actuallyPay,
      }),
      paidUntilMonth:
        this.calculationsService.calculatePaidUntilMonth(assignedDate),
    };

    return plainToInstance(GetRentDataResponseDto, data);
  }

  @Get('cancel')
  async getCancelData(
    @Query() query: GetCancelDataQueryDto,
  ): Promise<GetCancelDataResponseDto> {
    const { endedDate, paidUntilMonth, monthlyFee, actuallyPay, assignmentId } =
      query;

    const data = {
      cancelFee: await this.calculationsService.calculateCancelFee(
        monthlyFee,
        endedDate,
        paidUntilMonth,
        { actuallyPay, assignmentId },
      ),
    };

    return plainToInstance(GetCancelDataResponseDto, data);
  }
}
