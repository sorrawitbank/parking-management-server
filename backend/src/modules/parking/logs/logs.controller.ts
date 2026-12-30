import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { GetLogResponseDto } from './dto/get-log-response.dto';
import { GetLogsQueryDto } from './dto/get-logs-query.dto';
import {
  GetLogsResponse,
  GetLogsResponseDto,
} from './dto/get-logs-response.dto';
import { LogIdDto } from './dto/log-id.dto';
import { ReviewLogResponseDto } from './dto/review-log-response.dto';
import { ReviseLogEntriesResponseDto } from './dto/revise-log-entries-response.dto';
import { ReviseLogEntriesDto } from './dto/revise-log-entries.dto';
import { LogsService } from './logs.service';
import { CurrentUser, Roles } from '../../auth/decorators';
import { AuthGuard } from '../../auth/guards/auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { UserRole } from '../../../common/enums/user-role.enum';

@Controller()
@UseGuards(AuthGuard)
export class LogsController {
  constructor(private readonly logsService: LogsService) {}

  @Get()
  async getLogs(@Query() query: GetLogsQueryDto): Promise<GetLogsResponseDto> {
    const { logs, pagination } = await this.logsService.getLogs(query);

    return {
      data: plainToInstance(GetLogsResponse, logs),
      pagination,
    };
  }

  @Get(':logId')
  async getLogById(@Param() params: LogIdDto): Promise<GetLogResponseDto> {
    const log = await this.logsService.getLogById(params.logId);

    return plainToInstance(GetLogResponseDto, log);
  }

  @Patch(':logId/review')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  async reviewLog(
    @Param() params: LogIdDto,
    @CurrentUser('userId') userId: string,
  ): Promise<ReviewLogResponseDto> {
    const reviewedLog = await this.logsService.reviewLog(params.logId, {
      userId,
    });

    return plainToInstance(ReviewLogResponseDto, reviewedLog);
  }

  @Patch('/entries/revise')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  async reviseLogEntries(
    @Body() body: ReviseLogEntriesDto,
    @CurrentUser('userId') userId: string,
  ): Promise<ReviseLogEntriesResponseDto> {
    const logRevisions = await this.logsService.reviseLogEntries({
      ...body,
      userId,
    });

    return plainToInstance(ReviseLogEntriesResponseDto, logRevisions);
  }
}
