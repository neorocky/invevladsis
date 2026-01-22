import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Permission } from '../../permission/entity/permission.entity';

@Entity({ name: 'roles' })
export class Role {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50 })
  name: string;

  @Column({ type: 'text' })
  description: string;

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

  @OneToMany(() => Permission, (permission) => permission.role)
  permissions: Permission[];
}
