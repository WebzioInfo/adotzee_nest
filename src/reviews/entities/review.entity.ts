import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';

@Entity('Reviews')
export class Review extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'Id' })
  id: number;

  @Column({ name: 'FullName', type: 'nvarchar', length: 255 })
  fullName: string;

  @Column({ name: 'Email', type: 'nvarchar', length: 255 })
  email: string;

  @Column({ name: 'MobileNumber', type: 'nvarchar', length: 20, nullable: true })
  mobileNumber?: string | null;

  @Column({ name: 'City', type: 'nvarchar', length: 100, nullable: true })
  city?: string | null;

  @Column({ name: 'State', type: 'nvarchar', length: 100, nullable: true })
  state?: string | null;

  @Column({ name: 'Course', type: 'nvarchar', length: 255 })
  course: string;

  @Column({ name: 'CollegeName', type: 'nvarchar', length: 255, nullable: true })
  collegeName?: string | null;

  @Column({ name: 'Rating', type: 'int' })
  rating: number;

  @Column({ name: 'ReviewTitle', type: 'nvarchar', length: 500 })
  reviewTitle: string;

  @Column({ name: 'ReviewMessage', type: 'nvarchar', length: 'MAX' })
  reviewMessage: string;

  @Column({ name: 'StudentPhoto', type: 'nvarchar', length: 'MAX', nullable: true })
  studentPhoto?: string | null;

  @Column({ name: 'VerificationType', type: 'nvarchar', length: 50, default: 'None' })
  verificationType: string = 'None';

  @Column({ name: 'Status', type: 'nvarchar', length: 50, default: 'Pending' })
  status: string = 'Pending';

  @Column({ name: 'Featured', type: 'bit', default: false })
  featured: boolean = false;

  @Column({ name: 'DisplayName', type: 'nvarchar', length: 255, nullable: true })
  displayName?: string | null;

  @Column({ name: 'DisplayInitials', type: 'nvarchar', length: 10, nullable: true })
  displayInitials?: string | null;

  @Column({ name: 'IsAnonymous', type: 'bit', default: false })
  isAnonymous: boolean = false;

  @Column({ name: 'ApprovedAt', type: 'datetime2', nullable: true })
  approvedAt?: Date | null;

  @Column({ name: 'ApprovedBy', type: 'nvarchar', length: 255, nullable: true })
  approvedBy?: string | null;

  @Column({ name: 'IpAddress', type: 'nvarchar', length: 50, nullable: true })
  ipAddress?: string | null;

  @Column({ name: 'UserAgent', type: 'nvarchar', length: 1000, nullable: true })
  userAgent?: string | null;
}
