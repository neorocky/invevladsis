import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { DetPago } from '../../detpago/entity/detpago.entity';

@Entity({ name: 'segpagos' })
export class SegPago {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column()
  idDetpago: number;
  @ManyToOne(() => DetPago, (detPago) => detPago.id, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'idDetpago' })
  detPago: DetPago;

  @Column({ nullable: true })
  nroBoleta: string;

  @Column({ nullable: true })
  fechaBoleta: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  montoBoleta: number;

  @Column()
  fechaPresentacion: Date;

  @Column({ nullable: true })
  formaPago: string;

  @Column({ nullable: true })
  imagenBoleta: string;

  @Column({ nullable: true })
  comentario: string;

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
