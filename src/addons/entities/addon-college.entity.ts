import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';
import type { AddonCourse } from './addon-course.entity.js';
import type { College } from '../../colleges/entities/college.entity.js';

@Entity('AddonColleges')
export class AddonCollege extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'Id' })
  id: number;

  @Column({ name: 'AddonCourseId', type: 'int' })
  addonCourseId: number;

  @ManyToOne('AddonCourse', (ac: AddonCourse) => ac.addonColleges, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'AddonCourseId' })
  addonCourse: AddonCourse;

  @Column({ name: 'CollegeId', type: 'int' })
  collegeId: number;

  @ManyToOne('College', (c: College) => c.addonColleges, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'CollegeId' })
  college: College;
}
