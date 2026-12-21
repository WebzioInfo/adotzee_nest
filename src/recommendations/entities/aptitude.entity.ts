import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';
import { Lead } from '../../leads/entities/lead.entity.js';

@Entity('AptitudeCategories')
export class AptitudeCategory extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'Id' })
  id: number;

  @Column({ name: 'Name', type: 'nvarchar', length: 255 })
  name: string;

  @Column({ name: 'Description', type: 'nvarchar', length: 1000, nullable: true })
  description?: string | null;
}

@Entity('AptitudeQuestions')
export class AptitudeQuestion extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'Id' })
  id: number;

  @Column({ name: 'Text', type: 'nvarchar', length: 1000 })
  text: string;

  @Column({ name: 'CategoryId', type: 'int' })
  categoryId: number;

  @ManyToOne(() => AptitudeCategory, { nullable: true })
  @JoinColumn({ name: 'CategoryId' })
  category?: AptitudeCategory | null;

  @Column({ name: 'Weightage', type: 'int', default: 1 })
  weightage: number = 1;

  @Column({ name: 'IsActive', type: 'bit', default: true })
  isActive: boolean = true;
}

@Entity('AssessmentResults')
export class AssessmentResult extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'Id' })
  id: number;

  @Column({ name: 'LeadId', type: 'int' })
  leadId: number;

  @ManyToOne(() => Lead, { nullable: true })
  @JoinColumn({ name: 'LeadId' })
  lead?: Lead | null;

  @Column({ name: 'ResultJson', type: 'nvarchar', length: 'MAX', nullable: true })
  resultJson?: string | null;
}
