import { IsString, IsNotEmpty, IsOptional, IsNumber, IsInt, IsArray } from 'class-validator';
import { Type } from 'class-transformer';


export class DetalleIngresoDto {
    @IsInt() @IsNotEmpty() id_ingreso_material: number;


    @IsNumber({}, { message: 'total debe ser un número válido' })
    @IsOptional()
    @Type(() => Number)
    total: number;

    @IsArray() @IsNotEmpty() materiales: {
        id_material: number;
        cantidad: number;
        precio_unitario: number;
        subtotal: number;
    }[];
}