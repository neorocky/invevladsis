import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../../user/entity/user.entity';
import { Opcion } from '../../opcion/entity/opcion.entity';

@Entity({ name: 'accesos' })
export class Acceso {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  idUser: number;

  @Column()
  idTool: number;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    comment: 'Fecha de asigancion del acceso',
  })
  fechaAsigna: Date;

  @Column({ length: 5, default: 'A' })
  estado: string;

  @ManyToOne(() => User, (user) => user.id, {
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'idUser' })
  user: User;

  @ManyToOne(() => Opcion, (opcion) => opcion.id, {
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'idTool' })
  opcion: Opcion;

  @Column()
  creationUser: number;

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
}
