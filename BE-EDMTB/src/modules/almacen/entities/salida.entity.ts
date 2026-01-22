import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn  } from 'typeorm';
import { UnidadAdministrativa } from './unidadAdministrativa.entity';

@Entity({ name: 'almacen.salida_material' })

export class Salida  {
    @PrimaryGeneratedColumn()
    id_salida_material: number;

    @Column()
    n_requerimiento_gestion: number;

    @Column()
    n_requerimiento_unidad: number;

    @Column()
    id_unidad_administrativa: number;

    @Column()
    destino: string;

    @Column()
    gestion: string;

    @Column()
    fecha_salida: string;

    @Column()
    estado: number;
    
    @Column()
    id_usuario: number;



    @ManyToOne(() => UnidadAdministrativa)
    @JoinColumn({ name: 'id_unidad_administrativa' })
    unidadAdministrativa: UnidadAdministrativa;
  }