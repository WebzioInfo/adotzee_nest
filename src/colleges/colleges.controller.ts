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
import { CollegesService } from './colleges.service.js';
import { CollegeCreateDto, CollegeUpdateDto } from './dto/college.dto.js';
import { PaginationParamsDto } from '../common/dto/pagination-params.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';




@ApiTags('Colleges')
@Controller('api/colleges')
export class CollegesController {
  constructor(private readonly service: CollegesService) { }

  @Get()
  async getAll(@Query() params: PaginationParamsDto) {
    return this.service.getPagedAsync(params);
  }

  @Get('all')
  async getAllUnpaginated() {
    return this.service.getAllUnpaginatedAsync();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin')
  @Put('reorder')
  async reorder(@Body() ids: number[]) {
    return this.service.reorderAsync(ids);
  }

  @Get(':id')
  async get(@Param('id', ParseIntPipe) id: number) {
    return this.service.getByIdAsync(id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin')
  @Post()
  async create(@Body() dto: CollegeCreateDto) {
    return this.service.createAsync(dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin')
  @Put()
  async update(@Body() dto: CollegeUpdateDto) {
    return this.service.updateAsync(dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin')
  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.service.deleteAsync(id);
  }
}
