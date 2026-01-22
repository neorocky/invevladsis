import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Grupo } from '../../grupo/entity/grupo.entity';

@Entity({ name: 'opciones' })
export class Opcion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  idGrupo: number;

  @Column()
  nombre: string;

  @Column()
  ruta: string;

  @Column()
  rutaIcono: string;

  @Column({ length: 5, default: 'A' })
  estado: string;

  @ManyToOne(() => Grupo, (grupo) => grupo.id, {
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'idGrupo' })
  grupo: Grupo;

  @Column({ nullable: true })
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
