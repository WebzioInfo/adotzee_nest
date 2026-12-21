import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Scholarship } from './entities/scholarship.entity.js';
import { ScholarshipEnquiry } from './entities/scholarship-enquiry.entity.js';
import { ScholarshipsService } from './scholarships.service.js';
import { ScholarshipsController } from './scholarships.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([Scholarship, ScholarshipEnquiry])],
  controllers: [ScholarshipsController],
  providers: [ScholarshipsService],
  exports: [ScholarshipsService],
})
export class ScholarshipsModule {}
