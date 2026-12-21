import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  AptitudeCategory,
  AptitudeQuestion,
  AssessmentResult,
} from './entities/aptitude.entity.js';
import { Course } from '../courses/entities/course.entity.js';
import { College } from '../colleges/entities/college.entity.js';
import { AddonCourse } from '../addons/entities/addon-course.entity.js';
import { RecommendationsService } from './recommendations.service.js';
import { RecommendationsController } from './recommendations.controller.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AptitudeCategory,
      AptitudeQuestion,
      AssessmentResult,
      Course,
      College,
      AddonCourse,
    ]),
  ],
  controllers: [RecommendationsController],
  providers: [RecommendationsService],
  exports: [RecommendationsService],
})
export class RecommendationsModule {}
