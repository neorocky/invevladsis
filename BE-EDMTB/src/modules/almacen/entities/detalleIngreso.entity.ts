import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Material } from './material.entity';
import { OpcionIngreso } from './opcion.entity';
import { SubOpcionIngreso } from './subopcion.entity';
import { Proveedor } from './proveedor.entity';

import { CodigoClase } from './codigoClase.entity';
import { CodigoPartida } from './codigoPartida.entity';
import { UnidadMedida} from './unidadMedida.entity';

@Entity({ name: 'almacen.ingreso_material_detalle' })

export class DetalleIngreso {
    @PrimaryGeneratedColumn()
    id_ingreso_material_detalle: number;

    @Column()
    id_ingreso_material: number;

    @Column()
    id_material: number;

    @Column()
    cantidad: number;

    @Column('decimal', { precision: 12, scale: 2 })
    precio_unitario: number;

    @Column('decimal', { precision: 12, scale: 2, nullable: true })
    subtotal: number;

    @Column()
    id_usuario: number;

    @Column()
    estado: number;

    @Column()
    fecha_registro: Date;

    @ManyToOne(() => Material, (material) => material.detalles)
    @JoinColumn({ name: 'id_material' })
    material: Material;
    
}
