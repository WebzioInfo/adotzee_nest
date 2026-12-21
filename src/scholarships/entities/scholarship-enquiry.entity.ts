import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';
import { Scholarship } from './scholarship.entity.js';

@Entity('ScholarshipEnquiries')
export class ScholarshipEnquiry extends BaseEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'Id' })
  id: string;

  @Column({ name: 'ScholarshipId', type: 'uniqueidentifier' })
  scholarshipId: string;

  @ManyToOne(() => Scholarship, { nullable: true })
  @JoinColumn({ name: 'ScholarshipId' })
  scholarship?: Scholarship | null;

  @Column({ name: 'FullName', type: 'nvarchar', length: 200 })
  fullName: string;

  @Column({ name: 'MobileNumber', type: 'nvarchar', length: 20 })
  mobileNumber: string;

  @Column({ name: 'EmailAddress', type: 'nvarchar', length: 200 })
  emailAddress: string;

  @Column({ name: 'State', type: 'nvarchar', length: 100 })
  state: string;

  @Column({ name: 'PlusTwoPercentage', type: 'nvarchar', length: 20 })
  plusTwoPercentage: string;

  @Column({ name: 'PreferredCourse', type: 'nvarchar', length: 200 })
  preferredCourse: string;

  @Column({ name: 'PreferredCollege', type: 'nvarchar', length: 200, nullable: true })
  preferredCollege?: string | null;
}
