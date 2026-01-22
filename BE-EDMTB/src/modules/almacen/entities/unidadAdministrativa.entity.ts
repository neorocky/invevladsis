import { Column, Entity, PrimaryGeneratedColumn,  OneToMany } from 'typeorm';
import { Ingreso } from './ingreso.entity';
import { Salida } from './salida.entity';

@Entity({ name: 'almacen.unidad_administrativa' })

export class UnidadAdministrativa  {
    @PrimaryGeneratedColumn()
    id_unidad_administrativa: number;

    @Column({ length: 100, nullable: true })
    abreviacion: string;

    @Column({ length: 200, nullable: true })
    descripcion: string;

    @Column({ length: 200, nullable: true })
    categoria_programatica: string;

    @Column({ length: 200, nullable: true })
    unidad_ejecutora: string;

    @Column()
    estado: number;

    @OneToMany(() => Ingreso, ingreso => ingreso.unidadAdministrativa)
    ingresos: Ingreso[];

    @OneToMany(() => Salida, salida => salida.unidadAdministrativa)
    salidas: Salida[];
}