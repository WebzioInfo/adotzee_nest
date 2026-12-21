import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Course } from '../courses/entities/course.entity.js';
import { College } from '../colleges/entities/college.entity.js';
import { AddonCourse } from '../addons/entities/addon-course.entity.js';
import { Blog } from '../blogs/entities/blog.entity.js';
import { SearchService } from './search.service.js';
import { SearchController } from './search.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([Course, College, AddonCourse, Blog])],
  controllers: [SearchController],
  providers: [SearchService],
  exports: [SearchService],
})
export class SearchModule {}
