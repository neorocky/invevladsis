import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { CodigoPartida } from './codigoPartida.entity'; // Asegúrate de importar esto
import { Material } from './material.entity';
import { DetalleIngreso } from './detalleIngreso.entity';

@Entity({ name: 'almacen.codigo_clase' })

export class CodigoClase  {
    @PrimaryGeneratedColumn()
    id_codigo_clase: number;

    @Column()
    id_codigo_partida: number;
 
    @ManyToOne(() => CodigoPartida, partida => partida.codigoClases)
    @JoinColumn({ name: 'id_codigo_partida' }) // Muy importante
    codigoPartida: CodigoPartida;

    @Column()
    codigo: number;

    @Column({ length: 100, nullable: true })
    descripcion: string;

    @Column()
    id_usuario: number;
    
    @Column()
    estado: number;

    @OneToMany(() => Material, material => material.codigoClase)
materiales: Material[];

  }