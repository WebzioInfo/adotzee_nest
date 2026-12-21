import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  UseGuards,
  HttpStatus,
  Res,
  BadRequestException,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import type { Response } from 'express';
import { AddonsService } from './addons.service.js';
import { AddonCourseCreateDto, AddonCourseUpdateDto } from './dto/addon.dto.js';
import { PaginationParamsDto } from '../common/dto/pagination-params.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@ApiTags('Addons')
@Controller('api/addons')
export class AddonsController {
  constructor(private readonly service: AddonsService) {}

  @Get()
  async getAll(@Query() params: PaginationParamsDto) {
    return this.service.getPagedAsync(params);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin')
  @Put('reorder')
  async reorder(@Body() ids: number[]) {
    return this.service.reorderAsync(ids);
  }

  @Get('by-course/:courseId')
  async getByCourseId(@Param('courseId', ParseIntPipe) courseId: number) {
    return this.service.getByCourseIdAsync(courseId);
  }

  @Get('colleges')
  async getCollegesWithoutAddon() {
    return { success: true, code: null, message: null, data: [] };
  }

  @Get(':id')
  async get(@Param('id', ParseIntPipe) id: number) {
    return this.service.getByIdAsync(id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin')
  @Post()
  async create(@Body() dto: AddonCourseCreateDto) {
    return this.service.createAsync(dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin')
  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: AddonCourseUpdateDto) {
    if (id !== dto.id) {
      throw new BadRequestException('ID mismatch');
    }
    return this.service.updateAsync(dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin')
  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.service.deleteAsync(id);
  }

  @Get(':id/colleges')
  async getCollegesForAddon(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const result = await this.service.getCollegesByAddonIdAsync(id);
    if (!result.success) {
      return res.status(HttpStatus.NOT_FOUND).json(result);
    }
    return res.status(HttpStatus.OK).json(result);
  }
}
