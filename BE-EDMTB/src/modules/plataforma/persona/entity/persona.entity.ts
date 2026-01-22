import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'personas' })
export class Persona {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  nombre1: string;
  @Column({ nullable: true })
  nombre2: string;
  @Column()
  apellido1: string;
  @Column({ nullable: true })
  apellido2: string;
  @Column({ nullable: true })
  apellidoC: string;
  @Column()
  nroId: string;
  @Column({ nullable: true })
  fechaNac: Date;
  @Column({ nullable: true })
  eCivil: string;
  @Column({ nullable: true })
  sexo: string;
  @Column()
  telefono: string;
  @Column()
  email: string;
  @Column({ length: 100, nullable: true })
  direccion: string;
  @Column({ nullable: true })
  cargo: number;
  @Column({ length: 5, default: 'A' })
  estado: string;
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
