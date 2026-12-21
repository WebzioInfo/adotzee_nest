import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Course } from '../courses/entities/course.entity.js';
import { College } from '../colleges/entities/college.entity.js';
import { AddonCourse } from '../addons/entities/addon-course.entity.js';
import { Blog } from '../blogs/entities/blog.entity.js';
import { ApiResponse } from '../common/dto/api-response.dto.js';

@Injectable()
export class SearchService {
  constructor(
    @InjectRepository(Course)
    private readonly courseRepo: Repository<Course>,
    @InjectRepository(College)
    private readonly collegeRepo: Repository<College>,
    @InjectRepository(AddonCourse)
    private readonly addonRepo: Repository<AddonCourse>,
    @InjectRepository(Blog)
    private readonly blogRepo: Repository<Blog>,
  ) {}

  async globalSearchAsync(q: string): Promise<ApiResponse<any>> {
    const pattern = Like(`%${q}%`);

    const [courses, colleges, addons, blogs] = await Promise.all([
      this.courseRepo.find({ where: { isDeleted: false, name: pattern }, take: 10 }),
      this.collegeRepo.find({ where: { isDeleted: false, name: pattern }, take: 10 }),
      this.addonRepo.find({ where: { isDeleted: false, name: pattern }, take: 10 }),
      this.blogRepo.find({
        where: { isDeleted: false, status: 'Published', title: pattern },
        take: 10,
      }),
    ]);

    return ApiResponse.successResponse({
      courses,
      colleges,
      addons,
      blogs,
    });
  }
}
