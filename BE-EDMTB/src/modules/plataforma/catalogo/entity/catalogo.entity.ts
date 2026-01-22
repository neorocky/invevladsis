import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'catalogos' })
export class Catalogo {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column({ length: 100 })
  codigo: string;

  @Column({ length: 100, nullable: true })
  descripcion: string;

  @Column()
  valor: string;

  @Column({ length: 5, default: 'A' })
  estado?: string;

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
    delete this.id;
    delete this.estado;
    delete this.creationDate;
    delete this.editionDate;

    return this; // Elimina el campo password del objeto JSON devuelto en la respuesta API
  }
}
