import { Column, Entity, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Material } from './material.entity';
import { DetalleIngreso } from './detalleIngreso.entity';

@Entity({ name: 'almacen.unidad_medida' })

export class UnidadMedida  {
    @PrimaryGeneratedColumn()
    id_unidad_medida: number;
  
    @Column()
    id_usuario: number;
  
    @Column({ length: 100, nullable: true })
    nombre: string;

    @Column()
    estado: number;

    @OneToMany(() => Material, material => material.unidadMedida)
    materiales: Material[];


  }
