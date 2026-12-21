import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';

@Entity('Scholarships')
export class Scholarship extends BaseEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'Id' })
  id: string;

  @Column({ name: 'Name', type: 'nvarchar', length: 200 })
  name: string;

  @Column({ name: 'Provider', type: 'nvarchar', length: 100, default: 'Adotzee' })
  provider: string = 'Adotzee';

  @Column({ name: 'Type', type: 'nvarchar', length: 100, default: 'Private Scholarship' })
  type: string = 'Private Scholarship';

  @Column({ name: 'Status', type: 'nvarchar', length: 50, default: 'Coming Soon' })
  status: string = 'Coming Soon';

  @Column({ name: 'Amount', type: 'nvarchar', length: 200, default: '' })
  amount: string = '';

  @Column({ name: 'Description', type: 'nvarchar', length: 2000, default: '' })
  description: string = '';

  @Column({ name: 'EligibilityJson', type: 'nvarchar', length: 'MAX', default: '[]' })
  eligibilityJson: string = '[]';

  @Column({ name: 'Disclaimer', type: 'nvarchar', length: 1000, default: '' })
  disclaimer: string = '';

  @Column({ name: 'ApplicationStartDate', type: 'datetime2', nullable: true })
  applicationStartDate?: Date | null;

  @Column({ name: 'ApplicationEndDate', type: 'datetime2', nullable: true })
  applicationEndDate?: Date | null;

  @Column({ name: 'IsActive', type: 'bit', default: true })
  isActive: boolean = true;

  @Column({ name: 'IsFeatured', type: 'bit', default: false })
  isFeatured: boolean = false;

  @Column({ name: 'BannerImageUrl', type: 'nvarchar', length: 500, nullable: true })
  bannerImageUrl?: string | null;

  @Column({ name: 'TotalAvailable', type: 'int', default: 0 })
  totalAvailable: number = 0;

  @Column({ name: 'TermsAndConditions', type: 'nvarchar', length: 2000, nullable: true })
  termsAndConditions?: string | null;
}
