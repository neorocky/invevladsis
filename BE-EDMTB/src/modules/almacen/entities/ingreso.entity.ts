import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn  } from 'typeorm';
import { Material } from './material.entity';
import { OpcionIngreso } from './opcion.entity';
import { SubOpcionIngreso } from './subopcion.entity';
import { Proveedor } from './proveedor.entity';
import { UnidadAdministrativa } from './unidadAdministrativa.entity';

@Entity({ name: 'almacen.ingreso_material' })

export class Ingreso  {
    @PrimaryGeneratedColumn()
    id_ingreso_material: number;

    @Column({ length: 100, nullable: true })
    fecha_ingreso: string;

    @Column()
    id_opcion_ingreso: number;
  
    @Column()
    id_subopcion_ingreso: number;

    @Column()
    id_proveedor: number;

@Column('decimal', { precision: 12, scale: 2, nullable: true })
total: number;

    @Column({ length: 100, nullable: true })
    fecha_factura: string;

    @Column()
    factura: number;

    @Column({ length: 250, nullable: true })
    codigo_proceso: string;

    @Column({ length: 250, nullable: true })
    orden_compra: string;

    @Column()
    id_unidad_administrativa: number;

    @Column({ length: 250, nullable: true })
    concepto: string;

    @Column()
    gestion: string;

    @Column()
    numero_requerimiento: number;

    @Column()
    id_ingreso_material_gestion: number;

    @Column()
    estado: number;

    @Column()
    id_usuario: number;

    @ManyToOne(() => OpcionIngreso)
    @JoinColumn({ name: 'id_opcion_ingreso' })
    opcionIngreso: OpcionIngreso;

    @ManyToOne(() => SubOpcionIngreso)
    @JoinColumn({ name: 'id_subopcion_ingreso' })
    subOpcionIngreso: SubOpcionIngreso;

    @ManyToOne(() => Proveedor)
    @JoinColumn({ name: 'id_proveedor' })
    proveedor: Proveedor;

    @ManyToOne(() => UnidadAdministrativa)
    @JoinColumn({ name: 'id_unidad_administrativa' })
    unidadAdministrativa: UnidadAdministrativa;
  }
