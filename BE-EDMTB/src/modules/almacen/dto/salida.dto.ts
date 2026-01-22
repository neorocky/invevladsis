import { IsString, IsNotEmpty, IsOptional, IsNumber, IsInt, IsArray } from 'class-validator';
import { Type } from 'class-transformer';


export class SalidaDto {

  @IsInt() @IsNotEmpty() n_requerimiento_gestion: number;
  @IsInt() @IsNotEmpty() n_requerimiento_unidad: number;
  @IsInt() @IsNotEmpty() id_unidad_administrativa: number;
  @IsString() @IsNotEmpty() destino: string;
  @IsString() @IsNotEmpty() gestion: string;
  @IsString() @IsNotEmpty() fecha_salida: string;

  @IsArray() @IsNotEmpty() materiales: {
    id_material: number;
    cantidad_solicitada: number;
    total_almacen: number;
    total_saldo: number;
  }[];
}


