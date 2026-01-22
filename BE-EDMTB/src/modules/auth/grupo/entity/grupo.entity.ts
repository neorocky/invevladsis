import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'grupos' })
export class Grupo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column()
  rutaIcono: string;

  @Column()
  descripcion: string;

  @Column({ length: 5, default: 'A' })
  estado: string;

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
