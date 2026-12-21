import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Patch,
  Body,
  Param,
  Query,
  ParseIntPipe,
  HttpStatus,
  Res,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { LeadsService } from './leads.service.js';
import { LeadCreateDto, LeadUpdateDto } from './dto/lead.dto.js';
import { PaginationParamsDto } from '../common/dto/pagination-params.dto.js';
import { ApiResponse } from '../common/dto/api-response.dto.js';

@ApiTags('Leads')
@Controller('api/leads')
export class LeadsController {
  constructor(private readonly service: LeadsService) {}

  @Get()
  async getAll(@Query() params: PaginationParamsDto) {
    return this.service.getPagedAsync(params);
  }

  @Get('stats')
  async getDashboardStats() {
    return this.service.getDashboardStatsAsync();
  }

  @Get('source-breakdown')
  async getSourceBreakdown(@Res() res: Response) {
    const stats = await this.service.getDashboardStatsAsync();
    if (stats.success && stats.data) {
      return res.status(HttpStatus.OK).json(ApiResponse.successResponse(stats.data.leadsBySource));
    }
    return res
      .status(HttpStatus.BAD_REQUEST)
      .json(ApiResponse.failResponse('Failed to fetch source breakdown'));
  }

  @Get('status-breakdown')
  async getStatusBreakdown(@Res() res: Response) {
    const stats = await this.service.getDashboardStatsAsync();
    if (stats.success && stats.data) {
      return res.status(HttpStatus.OK).json(ApiResponse.successResponse(stats.data.leadsByStatus));
    }
    return res
      .status(HttpStatus.BAD_REQUEST)
      .json(ApiResponse.failResponse('Failed to fetch status breakdown'));
  }

  @Get('monthly-trend')
  async getMonthlyTrend(@Res() res: Response) {
    const stats = await this.service.getDashboardStatsAsync();
    if (stats.success && stats.data) {
      return res.status(HttpStatus.OK).json(ApiResponse.successResponse(stats.data.monthlyLeads));
    }
    return res
      .status(HttpStatus.BAD_REQUEST)
      .json(ApiResponse.failResponse('Failed to fetch monthly trend'));
  }

  @Get(':id')
  async get(@Param('id', ParseIntPipe) id: number) {
    return this.service.getByIdAsync(id);
  }

  @Post()
  async create(@Body() dto: LeadCreateDto) {
    return this.service.createAsync(dto);
  }

  @Put()
  async update(@Body() dto: LeadUpdateDto) {
    return this.service.updateAsync(dto);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.service.deleteAsync(id);
  }

  @Patch(':id/status/:status')
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Param('status', ParseIntPipe) status: number,
  ) {
    return this.service.updateStatusAsync(id, status);
  }
}
