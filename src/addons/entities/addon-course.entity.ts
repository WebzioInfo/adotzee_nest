import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';
import type { Course } from '../../courses/entities/course.entity.js';
import type { AddonCollege } from './addon-college.entity.js';

@Entity('AddonCourses')
export class AddonCourse extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'Id' })
  id: number;

  @Column({ name: 'Name', type: 'nvarchar', length: 255 })
  name: string;

  @Column({ name: 'CourseId', type: 'int' })
  courseId: number;

  @ManyToOne('Course', (c: Course) => c.addonCourses, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'CourseId' })
  course: Course;

  @Column({ name: 'DisplayOrder', type: 'int', default: 0 })
  displayOrder: number = 0;

  @OneToMany('AddonCollege', (ac: AddonCollege) => ac.addonCourse)
  addonColleges: AddonCollege[];
}
