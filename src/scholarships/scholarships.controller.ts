import { Controller, Get, Post, Body, Res, HttpStatus } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { ScholarshipsService } from './scholarships.service.js';
import { CreateScholarshipEnquiryDto } from './dto/scholarship.dto.js';

@ApiTags('Scholarships')
@Controller('api/scholarships')
export class ScholarshipsController {
  constructor(private readonly scholarshipService: ScholarshipsService) {}

  @Get('active')
  async getActiveScholarships() {
    return this.scholarshipService.getActiveScholarshipsAsync();
  }

  @Post('apply')
  async applyForScholarship(
    @Body() applicationDto: CreateScholarshipEnquiryDto,
    @Res() res: Response,
  ) {
    const response = await this.scholarshipService.applyForScholarshipAsync(applicationDto);
    if (!response.success) {
      return res.status(HttpStatus.BAD_REQUEST).json(response);
    }
    return res.status(HttpStatus.OK).json(response);
  }
}
