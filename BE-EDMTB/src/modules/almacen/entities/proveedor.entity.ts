import { Column, Entity, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Material } from './material.entity';
import { Ingreso } from './ingreso.entity';

@Entity({ name: 'almacen.proveedor' })

export class Proveedor  {
    @PrimaryGeneratedColumn()
    id_proveedor: number;
  
    @Column()
    id_usuario: number;
  
    @Column({ length: 100, nullable: true })
    razon_social: string;

    @Column({ length: 100, nullable: true })
    nit: string;

    @Column({ length: 100, nullable: true })
    telefono: string;

    @Column({ length: 100, nullable: true })
    direccion: string;

    @Column()
    estado: number;

    // @OneToMany(() => Material, material => material.proveedor)
    // materiales: Material[];

    @OneToMany(() => Ingreso, ingreso => ingreso.proveedor)
    ingresos: Ingreso[];
  }
