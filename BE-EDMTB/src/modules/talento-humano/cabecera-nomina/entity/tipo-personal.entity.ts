import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ name: 'tipo_personal', schema: 'talento_humano' })
export class TipoPersonal {
  @PrimaryGeneratedColumn({ name: 'id_tipo_personal' })
  id_tipo_personal: number;

  @Column({ name: 'partida', type: 'text', nullable: true })
  partida?: string;

  @Column({ name: 'descripcion', type: 'text', nullable: true })
  descripcion?: string;

  @Column({ name: 'estado', type: 'int', default: 1 })
  estado?: number;
}