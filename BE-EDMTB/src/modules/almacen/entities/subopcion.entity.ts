import { Column, Entity, PrimaryGeneratedColumn,  OneToMany } from 'typeorm';
import { Ingreso } from './ingreso.entity';

@Entity({ name: 'almacen.subopcion_ingreso' })

export class SubOpcionIngreso  {
    @PrimaryGeneratedColumn()
    id_subopcion_ingreso: number;

    @Column()
    id_opcion_ingreso: number;

    @Column({ length: 100, nullable: true })
    descripcion: string;

    @Column()
    estado: number;

    @OneToMany(() => Ingreso, ingreso => ingreso.subOpcionIngreso)
    ingresos: Ingreso[];
}