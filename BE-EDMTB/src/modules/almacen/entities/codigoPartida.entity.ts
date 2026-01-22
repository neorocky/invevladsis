import { Column, Entity, PrimaryGeneratedColumn,  OneToMany } from 'typeorm';
import { CodigoClase } from './codigoClase.entity'; 
import { Material } from './material.entity';
import { DetalleIngreso } from './detalleIngreso.entity';

@Entity({ name: 'almacen.codigo_partida' })

export class CodigoPartida  {
    @PrimaryGeneratedColumn()
    id_codigo_partida: number;
  
    @Column()
    codigo: number;

    @Column({ length: 100, nullable: true })
    descripcion: string;

    @Column()
    id_usuario: number;
    
    @Column()
    estado: number;

    @OneToMany(() => CodigoClase, clase => clase.codigoPartida)
    codigoClases: CodigoClase[];

    @OneToMany(() => Material, material => material.codigoPartida)
    materiales: Material[];
}