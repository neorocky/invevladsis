import { IsString, IsNotEmpty, IsOptional, IsNumber, IsInt } from 'class-validator';
import { Type } from 'class-transformer';


export class IngresoDto {
  @IsInt() @IsOptional() id_ingreso_material?: number;
  @IsString() @IsNotEmpty() fecha_ingreso: string;
  @IsInt() @IsNotEmpty() id_opcion_ingreso: number;
  @IsInt() @IsNotEmpty() id_subopcion_ingreso: number;
  @IsInt() @IsNotEmpty() id_proveedor: number;

  @IsNumber({}, { message: 'total debe ser un número válido' })
  @IsOptional()
  @Type(() => Number)
  total: number;

  @IsInt() @IsNotEmpty() factura: number;
  @IsString() @IsNotEmpty() fecha_factura: string;

  @IsString() @IsOptional() codigo_proceso: string;
  @IsString() @IsOptional() orden_compra: string;
  @IsInt() @IsOptional() id_unidad_administrativa: number;
  @IsString()  @IsOptional() concepto: string;
  @IsString() @IsNotEmpty() gestion: string;
  @IsInt() @IsOptional() numero_requerimiento: number;
  @IsInt() @IsNotEmpty() id_ingreso_material_gestion: number;

  @IsString() @IsOptional() estado: number;
}


