import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';
import type { AddonCollege } from '../../addons/entities/addon-college.entity.js';

@Entity('Colleges')
export class College extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'Id' })
  id: number;

  @Column({ name: 'Name', type: 'nvarchar', length: 255, nullable: true })
  name?: string | null;

  @Column({ name: 'Address', type: 'nvarchar', length: 500, nullable: true })
  address?: string | null;

  @Column({ name: 'Latitude', type: 'float', nullable: true })
  latitude?: number | null;

  @Column({ name: 'Longitude', type: 'float', nullable: true })
  longitude?: number | null;

  @Column({ name: 'GoogleMapsUrl', type: 'nvarchar', length: 500, nullable: true })
  googleMapsUrl?: string | null;

  @Column({ name: 'PlaceId', type: 'nvarchar', length: 255, nullable: true })
  placeId?: string | null;

  @Column({ name: 'IsRecommended', type: 'bit', nullable: true })
  isRecommended?: boolean | null;

  @Column({ name: 'DisplayOrder', type: 'int', default: 0 })
  displayOrder: number = 0;

  @OneToMany('AddonCollege', (ac: AddonCollege) => ac.college)
  addonColleges: AddonCollege[];
}
