import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Role } from '../../role/entity/role.entity';

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  fullName: string;

  @Column({ length: 150, unique: true })
  phone: string;

  @Column({ length: 100, unique: true })
  email: string;

  @Column()
  password?: string;

  @Column({ nullable: true })
  roleId: number;

  @ManyToOne(() => Role, (role) => role.id, {
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'roleId' })
  role: Role;

  /* YYYY-MM-dd */
  @Column({ type: 'date', comment: 'Fecha de contratación' })
  hireDate: Date;

  @Column({
    type: 'timestamptz',
    nullable: true,
    comment: 'Fecha de ultimo inicio de sesión',
  })
  lastLoginDate?: Date; // 2025-05-15T19:34:56.789 GTM-2

  @Column({ nullable: true, comment: 'Token de actualización' })
  refreshToken?: string;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    comment: 'Fecha de creación',
  })
  creationDate: Date;

  @Column({
    type: 'timestamptz',
    nullable: true,
    comment: 'Fecha de actualización',
  })
  editionDate: Date;

  toJSON() {
    delete this.password;
    delete this.lastLoginDate;
    delete this.refreshToken;
    return this; // Elimina el campo password del objeto JSON devuelto en la respuesta API
  }
}
