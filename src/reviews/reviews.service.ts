import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Review } from './entities/review.entity.js';
import {
  CreateReviewDto,
  UpdateReviewDto,
  ReviewQueryParametersDto,
} from './dto/review.dto.js';
import { PagedResponse } from '../common/dto/paged-response.dto.js';
import { resolvePagination } from '../common/dto/pagination-params.dto.js';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private readonly reviewRepo: Repository<Review>,
  ) {}

  async createAsync(
    dto: CreateReviewDto,
    ipAddress?: string,
    userAgent?: string,
  ): Promise<Review> {
    const initials = dto.fullName
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0].toUpperCase())
      .join('')
      .slice(0, 2);

    const review = this.reviewRepo.create({
      ...dto,
      displayName: dto.isAnonymous ? 'Anonymous' : dto.fullName,
      displayInitials: dto.isAnonymous ? 'AN' : initials,
      status: 'Pending',
      verificationType: 'None',
      featured: false,
      ipAddress: ipAddress ?? null,
      userAgent: userAgent ?? null,
      isDeleted: false,
    });

    return this.reviewRepo.save(review);
  }

  async getFeaturedAsync(): Promise<Review[]> {
    return this.reviewRepo.find({
      where: { isDeleted: false, status: 'Approved', featured: true },
      order: { createdAt: 'DESC' },
      take: 10,
    });
  }

  async getAllAsync(params: ReviewQueryParametersDto): Promise<PagedResponse<Review>> {
    const { pageNumber, pageSize, search, skip } = resolvePagination(params);

    const where: any = { isDeleted: false };
    if (params.status) where.status = params.status;
    if (params.course) where.course = params.course;
    if (params.rating) where.rating = params.rating;
    if (search) {
      where.reviewTitle = Like(`%${search}%`);
    }

    const [items, totalCount] = await this.reviewRepo.findAndCount({
      where,
      order: { createdAt: 'DESC' },
      skip,
      take: pageSize,
    });

    return new PagedResponse(items, totalCount, pageNumber, pageSize);
  }

  async getByIdAsync(id: number): Promise<Review | null> {
    return this.reviewRepo.findOne({ where: { id, isDeleted: false } });
  }

  async updateStatusAsync(
    id: number,
    dto: UpdateReviewDto,
    approvedBy: string,
  ): Promise<Review | null> {
    const review = await this.reviewRepo.findOne({ where: { id, isDeleted: false } });
    if (!review) return null;

    review.status = dto.status;
    if (dto.verificationType) review.verificationType = dto.verificationType;
    if (dto.status === 'Approved') {
      review.approvedAt = new Date();
      review.approvedBy = approvedBy;
    }
    return this.reviewRepo.save(review);
  }

  async toggleFeatureAsync(id: number, featured: boolean): Promise<Review | null> {
    const review = await this.reviewRepo.findOne({ where: { id, isDeleted: false } });
    if (!review) return null;

    review.featured = featured;
    return this.reviewRepo.save(review);
  }

  async deleteAsync(id: number): Promise<boolean> {
    const review = await this.reviewRepo.findOne({ where: { id, isDeleted: false } });
    if (!review) return false;

    review.isDeleted = true;
    await this.reviewRepo.save(review);
    return true;
  }
}
