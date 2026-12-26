import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, Not } from 'typeorm';
import { Blog } from './entities/blog.entity.js';
import { BlogCreateDto, BlogUpdateDto, BlogQueryParametersDto } from './dto/blog.dto.js';
import { PagedResponse } from '../common/dto/paged-response.dto.js';
import { resolvePagination } from '../common/dto/pagination-params.dto.js';

@Injectable()
export class BlogsService {
  constructor(
    @InjectRepository(Blog)
    private readonly blogRepo: Repository<Blog>,
  ) {}

  async getAllAsync(params: BlogQueryParametersDto): Promise<PagedResponse<Blog>> {
    const { pageNumber, pageSize, search, skip } = resolvePagination(params);

    const where: any = { isDeleted: false };
    if (params.status) where.status = params.status;
    if (params.category) where.category = params.category;
    if (search) {
      where.title = Like(`%${search}%`);
    }

    const [items, totalCount] = await this.blogRepo.findAndCount({
      where,
      order: { createdAt: 'DESC' },
      skip,
      take: pageSize,
    });

    return new PagedResponse(items, totalCount, pageNumber, pageSize);
  }

  async getFeaturedAsync(count: number = 6): Promise<Blog[]> {
    return this.blogRepo.find({
      where: { isDeleted: false, status: 'Published', featured: true },
      order: { publishedAt: 'DESC', createdAt: 'DESC' },
      take: count,
    });
  }

  async getTrendingAsync(count: number = 6): Promise<Blog[]> {
    return this.blogRepo.find({
      where: { isDeleted: false, status: 'Published' },
      order: { viewsCount: 'DESC', likesCount: 'DESC' },
      take: count,
    });
  }

  async getCategoriesAsync(): Promise<string[]> {
    const blogs = await this.blogRepo
      .createQueryBuilder('blog')
      .select('DISTINCT blog.Category', 'category')
      .where('blog.IsDeleted = :isDeleted', { isDeleted: false })
      .andWhere('blog.Category IS NOT NULL')
      .getRawMany();

    return blogs.map((b) => b.category).filter(Boolean);
  }

  async getBySlugAsync(slug: string): Promise<Blog | null> {
    const blog = await this.blogRepo.findOne({
      where: { slug, isDeleted: false },
    });
    if (blog && blog.status === 'Published') {
      blog.viewsCount += 1;
      await this.blogRepo.save(blog);
    }
    return blog;
  }

  async getRelatedAsync(slug: string, count: number = 4): Promise<Blog[]> {
    const current = await this.blogRepo.findOne({ where: { slug, isDeleted: false } });
    const where: any = { isDeleted: false, status: 'Published', slug: Not(slug) };
    if (current?.category) {
      where.category = current.category;
    }
    return this.blogRepo.find({
      where,
      order: { publishedAt: 'DESC', createdAt: 'DESC' },
      take: count,
    });
  }

  async incrementLikesAsync(id: number): Promise<boolean> {
    const blog = await this.blogRepo.findOne({ where: { id, isDeleted: false } });
    if (!blog) return false;
    blog.likesCount += 1;
    await this.blogRepo.save(blog);
    return true;
  }

  async getByIdAsync(id: number): Promise<Blog | null> {
    return this.blogRepo.findOne({ where: { id, isDeleted: false } });
  }

  async createAsync(dto: BlogCreateDto): Promise<Blog> {
    const slug =
      dto.slug ||
      dto.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const blog = this.blogRepo.create({
      ...dto,
      slug,
      status: dto.status || 'Draft',
      featured: dto.featured ?? false,
      readTimeMinutes: dto.readTimeMinutes ?? 5,
      publishedAt: dto.status === 'Published' ? new Date() : null,
      scheduledAt: dto.scheduledAt ? new Date(dto.scheduledAt) : null,
      isDeleted: false,
    });
    return this.blogRepo.save(blog);
  }

  async updateAsync(id: number, dto: BlogUpdateDto): Promise<Blog | null> {
    const blog = await this.blogRepo.findOne({ where: { id, isDeleted: false } });
    if (!blog) return null;

    Object.assign(blog, {
      ...dto,
      scheduledAt: dto.scheduledAt ? new Date(dto.scheduledAt) : blog.scheduledAt,
    });
    if (dto.status === 'Published' && !blog.publishedAt) {
      blog.publishedAt = new Date();
    }
    return this.blogRepo.save(blog);
  }

  async deleteAsync(id: number): Promise<boolean> {
    const blog = await this.blogRepo.findOne({ where: { id, isDeleted: false } });
    if (!blog) return false;
    blog.isDeleted = true;
    await this.blogRepo.save(blog);
    return true;
  }
}
