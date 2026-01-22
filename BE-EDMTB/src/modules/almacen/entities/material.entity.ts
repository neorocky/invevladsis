import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { CodigoClase } from './codigoClase.entity';
import { CodigoPartida } from './codigoPartida.entity';
import { Proveedor } from './proveedor.entity';
import { UnidadMedida} from './unidadMedida.entity';
import { DetalleIngreso } from './detalleIngreso.entity';
import { DetalleSalida } from './detalleSalida.entity';

@Entity({ name: 'almacen.material' })

export class Material {
    @PrimaryGeneratedColumn()
    id_material: number;
  
    @Column({ nullable: true })
    id_usuario: number;
  
    @Column()
    id_codigo_clase: number;
  
    @Column()
    id_codigo_partida: number;
  
    // @Column()
    // id_proveedor: number;
  
    @Column()
    id_unidad_medida: number;
  
    @Column({ length: 100, nullable: true })
    descripcion: string;

    @Column()
    codigo: number;

    @Column({ length: 100, nullable: true })
    imagen: string;

    @Column()
    estado: number;

    total_ingreso?: number;
    total_salida?: number;

    @ManyToOne(() => CodigoPartida)
    @JoinColumn({ name: 'id_codigo_partida' })
    codigoPartida: CodigoPartida;

    @ManyToOne(() => CodigoClase)
    @JoinColumn({ name: 'id_codigo_clase' })
    codigoClase: CodigoClase;

    // @ManyToOne(() => Proveedor)
    // @JoinColumn({ name: 'id_proveedor' })
    // proveedor: Proveedor;

    @ManyToOne(() => UnidadMedida)
    @JoinColumn({ name: 'id_unidad_medida' })
    unidadMedida: UnidadMedida;

    @OneToMany(() => DetalleIngreso, (detalle) => detalle.material)
    detalles: DetalleIngreso[];


    @OneToMany(() => DetalleSalida, (detalle) => detalle.material)
    detalle_salida: DetalleSalida[];
  }
