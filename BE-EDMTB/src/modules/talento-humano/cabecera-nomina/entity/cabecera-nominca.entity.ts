import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'cabpagos' })
export class CabeceraNomina {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column({ length: 5 })
  tipoproceso: string;

  @Column()
  fechagen: Date;

  @Column()
  fechalim: Date;

  @Column()
  periodo: string;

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
