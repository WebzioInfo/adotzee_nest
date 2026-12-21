import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Course } from './entities/course.entity.js';
import { AddonCourse } from '../addons/entities/addon-course.entity.js';
import { CourseCreateDto, CourseUpdateDto } from './dto/course.dto.js';
import { ApiResponse } from '../common/dto/api-response.dto.js';
import { PagedResponse } from '../common/dto/paged-response.dto.js';
import { PaginationParamsDto } from '../common/dto/pagination-params.dto.js';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private readonly courseRepo: Repository<Course>,
    @InjectRepository(AddonCourse)
    private readonly addonCourseRepo: Repository<AddonCourse>,
  ) {}

  async getPagedAsync(params: PaginationParamsDto): Promise<ApiResponse<PagedResponse<Course>>> {
    const pageNumber = params.pageNumber || 1;
    const pageSize = params.pageSize || 10;
    const skip = (pageNumber - 1) * pageSize;

    const where: any = { isDeleted: false };
    if (params.search) {
      where.name = Like(`%${params.search}%`);
    }

    const [items, totalCount] = await this.courseRepo.findAndCount({
      where,
      order: { displayOrder: 'ASC', id: 'DESC' },
      skip,
      take: pageSize,
    });

    return ApiResponse.successResponse(new PagedResponse(items, totalCount, pageNumber, pageSize));
  }

  async getByIdAsync(id: number): Promise<ApiResponse<Course>> {
    const course = await this.courseRepo.findOne({
      where: { id, isDeleted: false },
    });
    if (!course) {
      return ApiResponse.failResponse('Course not found', 'NOT_FOUND');
    }
    return ApiResponse.successResponse(course);
  }

  async createAsync(dto: CourseCreateDto): Promise<ApiResponse<Course>> {
    const course = this.courseRepo.create({
      ...dto,
      isDeleted: false,
    });
    const saved = await this.courseRepo.save(course);
    return ApiResponse.successResponse(saved, 'Course created successfully');
  }

  async updateAsync(dto: CourseUpdateDto): Promise<ApiResponse<Course>> {
    const course = await this.courseRepo.findOne({
      where: { id: dto.id, isDeleted: false },
    });
    if (!course) {
      return ApiResponse.failResponse('Course not found', 'NOT_FOUND');
    }
    Object.assign(course, dto);
    const saved = await this.courseRepo.save(course);
    return ApiResponse.successResponse(saved, 'Course updated successfully');
  }

  async deleteAsync(id: number): Promise<ApiResponse<boolean>> {
    const course = await this.courseRepo.findOne({
      where: { id, isDeleted: false },
    });
    if (!course) {
      return ApiResponse.failResponse('Course not found', 'NOT_FOUND');
    }
    course.isDeleted = true;
    await this.courseRepo.save(course);
    return ApiResponse.successResponse(true, 'Course deleted successfully');
  }

  async reorderAsync(ids: number[]): Promise<ApiResponse<boolean>> {
    for (let i = 0; i < ids.length; i++) {
      await this.courseRepo.update({ id: ids[i], isDeleted: false }, { displayOrder: i + 1 });
    }
    return ApiResponse.successResponse(true, 'Courses reordered successfully');
  }

  async filterByTypeStreamAsync(type: string, stream: string): Promise<ApiResponse<Course[]>> {
    const where: any = { isDeleted: false };
    if (type) where.type = type;
    if (stream) where.stream = stream;

    const items = await this.courseRepo.find({
      where,
      order: { displayOrder: 'ASC', id: 'DESC' },
    });
    return ApiResponse.successResponse(items);
  }

  async getDashboardStats(): Promise<ApiResponse<any>> {
    const totalCourses = await this.courseRepo.count({ where: { isDeleted: false } });
    const ugCount = await this.courseRepo.count({ where: { isDeleted: false, type: 'UG' } });
    const pgCount = await this.courseRepo.count({ where: { isDeleted: false, type: 'PG' } });
    return ApiResponse.successResponse({
      totalCourses,
      ugCount,
      pgCount,
    });
  }

  async getAddonCoursesByCourseIdAsync(courseId: number): Promise<ApiResponse<AddonCourse[]>> {
    const addons = await this.addonCourseRepo.find({
      where: { courseId, isDeleted: false },
      order: { displayOrder: 'ASC', id: 'DESC' },
    });
    return ApiResponse.successResponse(addons);
  }
}
