import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, Index } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';
import { User } from '../../auth/entities/user.entity.js';

@Entity('Leads')
export class Lead extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'Id' })
  id: number;

  @Column({ name: 'FullName', type: 'nvarchar', length: 255 })
  fullName: string;

  @Column({ name: 'PhoneNumber', type: 'nvarchar', length: 50 })
  phoneNumber: string;

  @Index()
  @Column({ name: 'Email', type: 'nvarchar', length: 255, nullable: true })
  email?: string | null;

  @Column({ name: 'CourseInterested', type: 'nvarchar', length: 255, nullable: true })
  courseInterested?: string | null;

  @Column({ name: 'CollegeInterested', type: 'nvarchar', length: 255, nullable: true })
  collegeInterested?: string | null;

  @Column({ name: 'Source', type: 'int', default: 0 })
  source: number = 0;

  @Index()
  @Column({ name: 'Status', type: 'int', default: 0 })
  status: number = 0;

  @Column({ name: 'Priority', type: 'int', default: 1 })
  priority: number = 1;

  @Column({ name: 'Notes', type: 'nvarchar', length: 'MAX', nullable: true })
  notes?: string | null;

  @Column({ name: 'FollowUpDate', type: 'datetime2', nullable: true })
  followUpDate?: Date | null;

  @Index()
  @Column({ name: 'AssignedToUserId', type: 'int', nullable: true })
  assignedToUserId?: number | null;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'AssignedToUserId' })
  assignedToUser?: User | null;
}
