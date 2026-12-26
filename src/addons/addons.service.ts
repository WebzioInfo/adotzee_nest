import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AddonCourse } from './entities/addon-course.entity.js';
import { AddonCollege } from './entities/addon-college.entity.js';
import { College } from '../colleges/entities/college.entity.js';
import { AddonCourseCreateDto, AddonCourseUpdateDto } from './dto/addon.dto.js';
import { ApiResponse } from '../common/dto/api-response.dto.js';
import { PagedResponse } from '../common/dto/paged-response.dto.js';
import { PaginationParamsDto, resolvePagination } from '../common/dto/pagination-params.dto.js';

@Injectable()
export class AddonsService {
  constructor(
    @InjectRepository(AddonCourse)
    private readonly addonRepo: Repository<AddonCourse>,
    @InjectRepository(AddonCollege)
    private readonly addonCollegeRepo: Repository<AddonCollege>,
  ) {}

  async getPagedAsync(params: PaginationParamsDto): Promise<ApiResponse<PagedResponse<AddonCourse>>> {
    const { pageNumber, pageSize, search, skip } = resolvePagination(params);

    const qb = this.addonRepo
      .createQueryBuilder('addon')
      .leftJoinAndSelect('addon.course', 'course')
      .leftJoinAndSelect('addon.addonColleges', 'addonColleges')
      .leftJoinAndSelect('addonColleges.college', 'college')
      .where('addon.isDeleted = :isDeleted', { isDeleted: false });

    if (search && search.trim()) {
      const term = `%${search.trim()}%`;
      qb.andWhere('(addon.name LIKE :term OR course.name LIKE :term)', { term });
    }

    const [items, totalCount] = await qb
      .orderBy('addon.displayOrder', 'ASC')
      .addOrderBy('addon.id', 'DESC')
      .skip(skip)
      .take(pageSize)
      .getManyAndCount();

    const mapped = items.map((a) => ({
      ...a,
      courseName: a.course?.name ?? '',
      collegeNames: (a.addonColleges || [])
        .filter((ac) => !ac.isDeleted && ac.college && !ac.college.isDeleted)
        .map((ac) => ac.college.name)
        .filter(Boolean) as string[],
    }));

    return ApiResponse.successResponse(new PagedResponse(mapped as any, totalCount, pageNumber, pageSize));
  }

  async getByIdAsync(id: number): Promise<ApiResponse<AddonCourse>> {
    const addon = await this.addonRepo.findOne({
      where: { id, isDeleted: false },
      relations: { course: true, addonColleges: { college: true } },
    });
    if (!addon) {
      return ApiResponse.failResponse('Addon course not found', 'NOT_FOUND');
    }
    const mapped = {
      ...addon,
      courseName: addon.course?.name ?? '',
      collegeNames: (addon.addonColleges || [])
        .filter((ac) => !ac.isDeleted && ac.college && !ac.college.isDeleted)
        .map((ac) => ac.college.name)
        .filter(Boolean) as string[],
    };
    return ApiResponse.successResponse(mapped as any);
  }

  async createAsync(dto: AddonCourseCreateDto): Promise<ApiResponse<AddonCourse>> {
    const addon = this.addonRepo.create({
      name: dto.name,
      courseId: dto.courseId,
      isDeleted: false,
    });
    const saved = await this.addonRepo.save(addon);

    if (dto.collegeIds && dto.collegeIds.length > 0) {
      const links = dto.collegeIds.map((collegeId) =>
        this.addonCollegeRepo.create({
          addonCourseId: saved.id,
          collegeId,
          isDeleted: false,
        }),
      );
      await this.addonCollegeRepo.save(links);
    }

    return ApiResponse.successResponse(saved, 'Addon course created successfully');
  }

  async updateAsync(dto: AddonCourseUpdateDto): Promise<ApiResponse<AddonCourse>> {
    const addon = await this.addonRepo.findOne({
      where: { id: dto.id, isDeleted: false },
    });
    if (!addon) {
      return ApiResponse.failResponse('Addon course not found', 'NOT_FOUND');
    }

    addon.name = dto.name;
    addon.courseId = dto.courseId;
    const saved = await this.addonRepo.save(addon);

    if (dto.collegeIds !== undefined) {
      await this.addonCollegeRepo.update(
        { addonCourseId: saved.id, isDeleted: false },
        { isDeleted: true },
      );
      if (dto.collegeIds.length > 0) {
        const links = dto.collegeIds.map((collegeId) =>
          this.addonCollegeRepo.create({
            addonCourseId: saved.id,
            collegeId,
            isDeleted: false,
          }),
        );
        await this.addonCollegeRepo.save(links);
      }
    }

    return ApiResponse.successResponse(saved, 'Addon course updated successfully');
  }

  async deleteAsync(id: number): Promise<ApiResponse<boolean>> {
    const addon = await this.addonRepo.findOne({
      where: { id, isDeleted: false },
    });
    if (!addon) {
      return ApiResponse.failResponse('Addon course not found', 'NOT_FOUND');
    }
    addon.isDeleted = true;
    await this.addonRepo.save(addon);
    return ApiResponse.successResponse(true, 'Addon course deleted successfully');
  }

  async reorderAsync(ids: number[]): Promise<ApiResponse<boolean>> {
    for (let i = 0; i < ids.length; i++) {
      await this.addonRepo.update({ id: ids[i], isDeleted: false }, { displayOrder: i + 1 });
    }
    return ApiResponse.successResponse(true, 'Addon courses reordered successfully');
  }

  async getCollegesByAddonIdAsync(id: number): Promise<ApiResponse<College[]>> {
    const addon = await this.addonRepo.findOne({
      where: { id, isDeleted: false },
    });
    if (!addon) {
      return ApiResponse.failResponse('Addon course not found', 'NOT_FOUND');
    }

    const links = await this.addonCollegeRepo.find({
      where: { addonCourseId: id, isDeleted: false },
      relations: { college: true },
    });

    const colleges = links
      .map((l) => l.college)
      .filter((c) => c && !c.isDeleted);

    return ApiResponse.successResponse(colleges);
  }

  async getByCourseIdAsync(courseId: number): Promise<ApiResponse<AddonCourse[]>> {
    const addons = await this.addonRepo.find({
      where: { courseId, isDeleted: false },
      order: { displayOrder: 'ASC', id: 'DESC' },
    });
    return ApiResponse.successResponse(addons);
  }
}
