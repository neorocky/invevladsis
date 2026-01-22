import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Empresa } from '../../empresa/entity/empresa.entity';
import { Espacio } from '../../espacio/entity/espacio.entity';

@Entity({ name: 'autos' })
export class Auto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 35 })
  correlativo: string;

  @Column()
  idEmpresa: number;

  @ManyToOne(() => Empresa, (empresa) => empresa.id, {
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'idEmpresa' })
  empresa: Empresa;

  @Column({ length: 100 })
  repLegal: string;

  @Column({ length: 100 })
  ciRepLegal: string;

  @Column({ length: 100 })
  dirRepLegal: string;

  @Column({ length: 50 })
  nroPoder: string;

  @Column()
  idEspacio: number;

  @ManyToOne(() => Espacio, (espacio) => espacio.id, {
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'idEspacio' })
  espacio: Espacio;

  @Column()
  codActividad: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  montoUFV: number;

  @Column()
  fecInicio: Date;

  @Column()
  fecFin: Date;

  @Column()
  fecFirma: Date;

  @Column({ length: 5, default: 'A' })
  estado?: string;

  @Column({ nullable: true })
  creationUser: number;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    comment: 'Fecha de creación',
  })
  creationDate?: Date;

  @Column({
    type: 'timestamptz',
    nullable: true,
    comment: 'Fecha de actualización',
  })
  editionDate?: Date;

  toJSON() {
    delete this.estado;
    delete this.creationDate;
    delete this.editionDate;

    return this; // Elimina el campo password del objeto JSON devuelto en la respuesta API
  }
}
