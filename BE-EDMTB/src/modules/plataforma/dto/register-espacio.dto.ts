import { IsString, IsOptional, IsNumber } from 'class-validator';

export class RegisterEspacioDto {
  @IsString()
  terminal: string;

  @IsString()
  codigo: string;

  @IsString()
  estado: string;

  @IsString()
  @IsOptional()
  rubro: string;

  @IsString()
  @IsOptional()
  ubicacion?: string;

  @IsOptional()
  metrosCuadrados?: number;

  @IsNumber()
  @IsOptional()
  nroAmbientes?: number;

  @IsString()
  @IsOptional()
  medidorLuz: string;

  @IsNumber()
  @IsOptional()
  idEmpresa: number;

  @IsString()
  @IsOptional()
  observacion1?: string;

  @IsString()
  @IsOptional()
  observacion2?: string;

  @IsString()
  @IsOptional()
  observacion3?: string;

  @IsOptional()
  creationUser?: number;
}
