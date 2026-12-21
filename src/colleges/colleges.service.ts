import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { College } from './entities/college.entity.js';
import { CollegeCreateDto, CollegeUpdateDto } from './dto/college.dto.js';
import { ApiResponse } from '../common/dto/api-response.dto.js';
import { PagedResponse } from '../common/dto/paged-response.dto.js';
import { PaginationParamsDto } from '../common/dto/pagination-params.dto.js';

@Injectable()
export class CollegesService {
  constructor(
    @InjectRepository(College)
    private readonly collegeRepo: Repository<College>,
  ) {}

  async getPagedAsync(params: PaginationParamsDto): Promise<ApiResponse<PagedResponse<College>>> {
    const pageNumber = params.pageNumber || 1;
    const pageSize = params.pageSize || 10;
    const skip = (pageNumber - 1) * pageSize;

    const where: any = { isDeleted: false };
    if (params.search) {
      where.name = Like(`%${params.search}%`);
    }

    const [items, totalCount] = await this.collegeRepo.findAndCount({
      where,
      order: { displayOrder: 'ASC', id: 'DESC' },
      skip,
      take: pageSize,
    });

    return ApiResponse.successResponse(new PagedResponse(items, totalCount, pageNumber, pageSize));
  }

  async getAllUnpaginatedAsync(): Promise<ApiResponse<College[]>> {
    const items = await this.collegeRepo.find({
      where: { isDeleted: false },
      order: { displayOrder: 'ASC', id: 'DESC' },
    });
    return ApiResponse.successResponse(items);
  }

  async getByIdAsync(id: number): Promise<ApiResponse<College>> {
    const college = await this.collegeRepo.findOne({
      where: { id, isDeleted: false },
    });
    if (!college) {
      return ApiResponse.failResponse('College not found', 'NOT_FOUND');
    }
    return ApiResponse.successResponse(college);
  }

  async createAsync(dto: CollegeCreateDto): Promise<ApiResponse<College>> {
    const college = this.collegeRepo.create({
      ...dto,
      isDeleted: false,
    });
    const saved = await this.collegeRepo.save(college);
    return ApiResponse.successResponse(saved, 'College created successfully');
  }

  async updateAsync(dto: CollegeUpdateDto): Promise<ApiResponse<College>> {
    const college = await this.collegeRepo.findOne({
      where: { id: dto.id, isDeleted: false },
    });
    if (!college) {
      return ApiResponse.failResponse('College not found', 'NOT_FOUND');
    }
    Object.assign(college, dto);
    const saved = await this.collegeRepo.save(college);
    return ApiResponse.successResponse(saved, 'College updated successfully');
  }

  async deleteAsync(id: number): Promise<ApiResponse<boolean>> {
    const college = await this.collegeRepo.findOne({
      where: { id, isDeleted: false },
    });
    if (!college) {
      return ApiResponse.failResponse('College not found', 'NOT_FOUND');
    }
    college.isDeleted = true;
    await this.collegeRepo.save(college);
    return ApiResponse.successResponse(true, 'College deleted successfully');
  }

  async reorderAsync(ids: number[]): Promise<ApiResponse<boolean>> {
    for (let i = 0; i < ids.length; i++) {
      await this.collegeRepo.update({ id: ids[i], isDeleted: false }, { displayOrder: i + 1 });
    }
    return ApiResponse.successResponse(true, 'Colleges reordered successfully');
  }
}
