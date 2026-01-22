import { IsString, IsNotEmpty, IsOptional, IsNumber,  IsInt } from 'class-validator';
import { Type } from 'class-transformer';


export class UnidadMedidaDto {
  @IsInt()    @IsNotEmpty()  @IsOptional() id_unidad_medida?: number;
  @IsString() @IsNotEmpty()   nombre: string;
  @IsInt()    @IsNotEmpty()   id_usuario: number;
  @IsString() @IsNotEmpty()  @IsOptional() estado: number;
}

export class EliminarUnidadMedidaDto  {
  @IsInt() id_unidad_medida: number;
  @IsInt() id_usuario: number;
}

