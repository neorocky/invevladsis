import { IsString, IsNotEmpty, IsOptional, IsNumber,  IsInt } from 'class-validator';
import { Type } from 'class-transformer';


export class ProveedorDto {
  @IsInt() @IsNotEmpty()  @IsOptional()id_proveedor?: number;
  @IsString() @IsNotEmpty() razon_social: string;
  @IsString() @IsNotEmpty() nit: string;
  @IsString() @IsNotEmpty() telefono: string;
  @IsString() @IsNotEmpty() direccion: string;

  @IsString() @IsNotEmpty()  @IsOptional() estado: number;
}

export class EliminarProveedorDto  {
  @IsInt() id_proveedor: number;
  @IsInt() id_usuario: number;
}