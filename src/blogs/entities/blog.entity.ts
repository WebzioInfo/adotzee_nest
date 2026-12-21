import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';

@Entity('Blogs')
export class Blog extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'Id' })
  id: number;

  @Column({ name: 'Title', type: 'nvarchar', length: 255 })
  title: string;

  @Index({ unique: true })
  @Column({ name: 'Slug', type: 'nvarchar', length: 255 })
  slug: string;

  @Column({ name: 'Excerpt', type: 'nvarchar', length: 500, nullable: true })
  excerpt?: string | null;

  @Column({ name: 'Content', type: 'nvarchar', length: 'MAX' })
  content: string;

  @Column({ name: 'CoverImage', type: 'nvarchar', length: 1000, nullable: true })
  coverImage?: string | null;

  @Column({ name: 'CoverImageAlt', type: 'nvarchar', length: 255, nullable: true })
  coverImageAlt?: string | null;

  @Column({ name: 'BannerImage', type: 'nvarchar', length: 1000, nullable: true })
  bannerImage?: string | null;

  @Column({ name: 'AuthorName', type: 'nvarchar', length: 100, nullable: true })
  authorName?: string | null;

  @Column({ name: 'AuthorRole', type: 'nvarchar', length: 100, nullable: true })
  authorRole?: string | null;

  @Column({ name: 'AuthorAvatar', type: 'nvarchar', length: 1000, nullable: true })
  authorAvatar?: string | null;

  @Column({ name: 'Category', type: 'nvarchar', length: 100, nullable: true })
  category?: string | null;

  @Column({ name: 'Tags', type: 'nvarchar', length: 255, nullable: true })
  tags?: string | null;

  @Column({ name: 'Status', type: 'nvarchar', length: 50, default: 'Draft' })
  status: string = 'Draft';

  @Column({ name: 'Featured', type: 'bit', default: false })
  featured: boolean = false;

  @Column({ name: 'ReadTimeMinutes', type: 'int', default: 5 })
  readTimeMinutes: number = 5;

  @Column({ name: 'ViewsCount', type: 'int', default: 0 })
  viewsCount: number = 0;

  @Column({ name: 'LikesCount', type: 'int', default: 0 })
  likesCount: number = 0;

  @Column({ name: 'SharesCount', type: 'int', default: 0 })
  sharesCount: number = 0;

  @Column({ name: 'SeoTitle', type: 'nvarchar', length: 255, nullable: true })
  seoTitle?: string | null;

  @Column({ name: 'MetaDescription', type: 'nvarchar', length: 500, nullable: true })
  metaDescription?: string | null;

  @Column({ name: 'CanonicalUrl', type: 'nvarchar', length: 500, nullable: true })
  canonicalUrl?: string | null;

  @Column({ name: 'PublishedAt', type: 'datetime2', nullable: true })
  publishedAt?: Date | null;

  @Column({ name: 'ScheduledAt', type: 'datetime2', nullable: true })
  scheduledAt?: Date | null;
}
