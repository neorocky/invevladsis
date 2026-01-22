

import { IsString, IsNotEmpty, IsOptional, IsNumber, IsInt, IsArray } from 'class-validator';
import { Type } from 'class-transformer';


export class DetalleSalidaDto {
    @IsInt() @IsNotEmpty() id_salida_material: number;
    @IsInt() @IsNotEmpty() id_usuario: number;

    @IsArray() @IsNotEmpty() materiales: {
        id_material: number;
        cantidad: number;
        precio_unitario: number;
        subtotal: number;
    }[];
}