import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Empresa } from '../../empresa/entity/empresa.entity';

@Entity({ name: 'espacios' })
export class Espacio {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  terminal: string;

  @Column()
  codigo: string;

  @Column()
  estado: string;

  @Column({ length: 5, nullable: true })
  rubro: string;

  @Column({ length: 100, nullable: true })
  ubicacion: string;

  @Column({ nullable: true })
  metrosCuadrados: number;

  @Column({ nullable: true })
  nroAmbientes: number;

  @Column({ nullable: true })
  medidorLuz: string;

  @Column({ nullable: true })
  idEmpresa: number;

  @ManyToOne(() => Empresa, (empresa) => empresa.id, {
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'idEmpresa' })
  empresa: Empresa;

  @Column({ nullable: true })
  observacion1: string;

  @Column({ nullable: true })
  observacion2: string;

  @Column({ nullable: true })
  observacion3: string;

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
