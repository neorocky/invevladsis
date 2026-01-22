import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { CabPago } from '../../cabpago/entity/cabpago.entity';
import { Auto } from '../../../plataforma/auto/entity/auto.entity';
import { Empresa } from '../../../plataforma/empresa/entity/empresa.entity';

@Entity({ name: 'detpagos' })
export class DetPago {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column()
  idCabpago: number;

  @ManyToOne(() => CabPago, (cabPago) => cabPago.id, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'idCabpago' })
  cabPago: CabPago;

  @Column()
  idAuto: number;

  @ManyToOne(() => Auto, (auto) => auto.id, {
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'idAuto' })
  auto: Auto;

  @Column()
  idEmp: number;

  @ManyToOne(() => Empresa, (empresa) => empresa.id, {
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'idEmp' })
  empresa: Empresa;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  montoBs: number;

  @Column({ type: 'decimal', precision: 10, scale: 4 })
  montoUfv: number;
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  descuentoBs: number;
  @Column()
  fechaUfv: Date;

  @Column({ length: 3, default: 'GEN' })
  estado?: string;

  @Column({ nullable: true })
  creationUser?: number;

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
  editionDate?: Date;
}
