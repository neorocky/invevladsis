import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Material } from './material.entity';

@Entity({ name: 'almacen.ingreso_material_detalle' })

export class DetalleSalida {
    @PrimaryGeneratedColumn()
    id_salida_material_detalle: number;

    @Column()
    id_salida_material: number;

    @Column()
    id_material: number;

    @Column()
    cantidad_solicitada: number;

    @Column()
    id_usuario: number;
    
}
