import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'empresas' })
export class Empresa {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  razonSocial: string;

  @Column()
  tipoId: string;

  @Column()
  nroId: string;

  @Column({ length: 100, nullable: true })
  repLegal: string;

  @Column({ length: 100, nullable: true })
  ciRepLegal: string;

  @Column({ nullable: true })
  fechaInicio: Date;

  @Column({ nullable: true })
  rubro: string;

  @Column({ nullable: true })
  telefono: string;

  @Column({ nullable: true })
  email: string;

  @Column({ length: 5, default: 'A' })
  estado: string;

  @Column({ nullable: true })
  comentariio: string;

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
