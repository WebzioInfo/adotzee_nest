import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';

@Entity('Users')
export class User extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'Id' })
  id: number;

  @Column({ name: 'Name', type: 'nvarchar', length: 255 })
  name: string;

  @Index({ unique: true })
  @Column({ name: 'Email', type: 'nvarchar', length: 255 })
  email: string;

  @Column({ name: 'Password', type: 'nvarchar', length: 255 })
  password: string;

  @Column({ name: 'IsBlocked', type: 'bit', default: false })
  isBlocked: boolean = false;

  @Column({ name: 'Role', type: 'nvarchar', length: 50, default: 'User' })
  role: string = 'User';
}
