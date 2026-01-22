import { Column, Entity, PrimaryGeneratedColumn,  OneToMany } from 'typeorm';
import { Ingreso } from './ingreso.entity';

@Entity({ name: 'almacen.opcion_ingreso' })

export class OpcionIngreso  {
    @PrimaryGeneratedColumn()
    id_opcion_ingreso: number;

    @Column({ length: 100, nullable: true })
    descripcion: string;

    @Column()
    estado: number;

    @OneToMany(() => Ingreso, ingreso => ingreso.opcionIngreso)
    ingresos: Ingreso[];
}