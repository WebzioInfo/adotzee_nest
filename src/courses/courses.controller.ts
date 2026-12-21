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
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { CoursesService } from './courses.service.js';
import { CourseCreateDto, CourseUpdateDto } from './dto/course.dto.js';
import { PaginationParamsDto } from '../common/dto/pagination-params.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@ApiTags('Courses')
@Controller('api/courses')
export class CoursesController {
  constructor(private readonly service: CoursesService) {}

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

  @Get('filter')
  async filterByTypeStream(@Query('type') type?: string, @Query('stream') stream?: string) {
    return this.service.filterByTypeStreamAsync(type ?? '', stream ?? '');
  }

  @Get('stats')
  async getStats() {
    return this.service.getDashboardStats();
  }

  @Get(':id')
  async get(@Param('id', ParseIntPipe) id: number) {
    return this.service.getByIdAsync(id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin')
  @Post()
  async create(@Body() dto: CourseCreateDto) {
    return this.service.createAsync(dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin')
  @Put()
  async update(@Body() dto: CourseUpdateDto) {
    return this.service.updateAsync(dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin')
  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.service.deleteAsync(id);
  }

  @Get(':id/addons')
  async getAddonsForCourse(@Param('id', ParseIntPipe) id: number) {
    return this.service.getAddonCoursesByCourseIdAsync(id);
  }
}
