import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { TipoPersonal } from './tipo-personal.entity'; // Asegúrate de que la ruta sea correcta

@Entity({ name: 'talento_humano.cabecera_planilla' })
export class CabeceraNomina {
  @PrimaryGeneratedColumn({ name: 'id_cabecera_planilla' })
  id_cabecera_planilla?: number;

  @Column({ name: 'id_tipo_personal', type: 'int'})
  id_tipo_personal: number;

  @Column({ name: 'mes', type: 'varchar', length: 20 })
  mes: string;

  @Column({ name: 'anio', type: 'int' })
  anio: number;

  @Column({ name: 'estado', type: 'int', default: 1 })
  estado?: number;

  @Column({ name: 'fecha_creacion', type: 'timestamp', default: () => 'now()' })
  fecha_creacion?: Date;

  @Column({ name: 'id_usuario_creacion', type: 'int' })
  id_usuario_creacion: number;

    @ManyToOne(() => TipoPersonal)
  @JoinColumn({ name: 'id_tipo_personal' })
  tipo_personal: TipoPersonal;
}