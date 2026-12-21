import { Controller, Get, HttpStatus, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { DataSource } from 'typeorm';
import type { Response } from 'express';

@ApiTags('Health')
@Controller('api/health')
export class HealthController {
  constructor(private readonly dataSource: DataSource) {}

  @Get()
  async get(@Res() res: Response) {
    try {
      await this.dataSource.query('SELECT 1');
      return res.status(HttpStatus.OK).json({
        status: 'Healthy',
        database: 'Connected',
        timestamp: new Date().toISOString(),
      });
    } catch (ex: any) {
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'Unhealthy',
        error: ex?.message || 'Unknown error',
        timestamp: new Date().toISOString(),
      });
    }
  }
}
