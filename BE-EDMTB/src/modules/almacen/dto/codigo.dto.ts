import { IsString, IsNotEmpty, IsOptional, IsNumber, IsInt } from 'class-validator';
import { Type } from 'class-transformer';


export class CodigoPartidaDto {
  @IsInt() @IsNotEmpty() @IsOptional() id_codigo_partida?: number;
  @IsInt() @IsNotEmpty() codigo: number;
  @IsString() @IsNotEmpty() descripcion: string;
  @IsInt() @IsNotEmpty() id_usuario: number;
  @IsString() @IsNotEmpty() @IsOptional() estado: number;
}

export class EliminarCodigoPartidaDto {
  @IsInt() id_codigo_partida: number;
  @IsInt() id_usuario: number;
}

export class CodigoClaseDto {
  @IsInt() @IsNotEmpty() @IsOptional() id_codigo_clase?: number;
  @IsInt() @IsNotEmpty() id_codigo_partida: number;
  @IsInt() @IsNotEmpty() codigo: number;
  @IsString() @IsNotEmpty() descripcion: string;
  @IsInt() @IsNotEmpty() id_usuario: number;
  @IsInt() @IsNotEmpty() @IsOptional() estado: number;
}

export class EliminarCodigoClaseDto {
  @IsInt() id_codigo_clase: number;
  @IsInt() id_usuario: number;
}