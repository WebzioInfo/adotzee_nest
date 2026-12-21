import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';
import type { AddonCourse } from '../../addons/entities/addon-course.entity.js';

@Entity('Courses')
export class Course extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'Id' })
  id: number;

  @Column({ name: 'Name', type: 'nvarchar', length: 255 })
  name: string;

  @Column({ name: 'Type', type: 'nvarchar', length: 50 })
  type: string;

  @Column({ name: 'Stream', type: 'nvarchar', length: 100 })
  stream: string;

  @Column({ name: 'Duration', type: 'nvarchar', length: 100 })
  duration: string;

  @Column({ name: 'DisplayOrder', type: 'int', default: 0 })
  displayOrder: number = 0;

  @OneToMany('AddonCourse', (ac: AddonCourse) => ac.course)
  addonCourses: AddonCourse[];
}
