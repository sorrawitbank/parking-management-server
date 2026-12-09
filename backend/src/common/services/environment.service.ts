import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class EnvironmentService {
  constructor(private readonly configService: ConfigService) {
    const environmentLogger = new Logger('Environment');
    environmentLogger.log(`Running in ${this.nodeEnv} environment`);
  }

  private get nodeEnv(): string {
    return this.configService.get('NODE_ENV') || 'development';
  }

  get isProd(): boolean {
    return this.nodeEnv === 'production';
  }

  get isDev(): boolean {
    return this.nodeEnv === 'development';
  }

  get isTest(): boolean {
    return this.nodeEnv === 'test';
  }
}
