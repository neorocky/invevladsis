// src/almacen/dto/create-almacen.dto.ts
import { IsString, IsNotEmpty, IsOptional, IsNumber,  IsInt } from 'class-validator';
import { Type } from 'class-transformer';

export class MaterialDto {
  // @IsInt() @Type(() => Number) @IsNotEmpty() id_usuario?: number;

  @IsInt() @Type(() => Number) @IsOptional() id_material?: number;

  @IsInt() @Type(() => Number) @IsOptional() id_codigo_clase: number;

  @IsInt() @Type(() => Number) @IsOptional() id_codigo_partida: number;

  // @IsInt() @Type(() => Number) @IsNotEmpty() id_proveedor: number;

  @IsInt() @Type(() => Number) @IsNotEmpty() id_unidad_medida: number;

  @IsInt() @Type(() => Number) @IsOptional() codigo: number;

  @IsString() @IsNotEmpty() descripcion: string;

  @IsString() @IsOptional() imagen?: string;

  @IsInt() @IsOptional() estado?: number;
}

export class EliminarMaterialDto  {
  @IsInt() id_material: number;
  @IsInt() id_usuario: number;
}