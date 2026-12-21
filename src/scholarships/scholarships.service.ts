import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Scholarship } from './entities/scholarship.entity.js';
import { ScholarshipEnquiry } from './entities/scholarship-enquiry.entity.js';
import { CreateScholarshipEnquiryDto } from './dto/scholarship.dto.js';
import { ApiResponse } from '../common/dto/api-response.dto.js';

@Injectable()
export class ScholarshipsService {
  constructor(
    @InjectRepository(Scholarship)
    private readonly scholarshipRepo: Repository<Scholarship>,
    @InjectRepository(ScholarshipEnquiry)
    private readonly enquiryRepo: Repository<ScholarshipEnquiry>,
  ) {}

  async getActiveScholarshipsAsync(): Promise<ApiResponse<Scholarship[]>> {
    const items = await this.scholarshipRepo.find({
      where: { isDeleted: false, isActive: true },
      order: { isFeatured: 'DESC', createdAt: 'DESC' },
    });
    return ApiResponse.successResponse(items);
  }

  async applyForScholarshipAsync(
    dto: CreateScholarshipEnquiryDto,
  ): Promise<ApiResponse<string>> {
    const scholarship = await this.scholarshipRepo.findOne({
      where: { id: dto.scholarshipId, isDeleted: false },
    });
    if (!scholarship) {
      return ApiResponse.failResponse('Scholarship not found.');
    }

    const enquiry = this.enquiryRepo.create({
      ...dto,
      isDeleted: false,
    });
    await this.enquiryRepo.save(enquiry);
    return ApiResponse.successResponse(
      enquiry.id,
      'Scholarship application submitted successfully.',
    );
  }
}
