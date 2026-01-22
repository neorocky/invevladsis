import { IsNumber, IsOptional, IsString } from 'class-validator';

export class RegisterSegpagoDto {
  @IsNumber()
  idDetpago: number;

  @IsString()
  formaPago: string;

  @IsNumber()
  montoBoleta: number;

  @IsOptional()
  @IsString()
  fechaBoleta: string; // Assuming this is a date string

  @IsString()
  fechaPresentacion: string; // Assuming this is a date string

  @IsOptional()
  @IsString()
  nroBoleta: string;

  @IsOptional()
  @IsString()
  imagenBoleta: string;

  @IsOptional()
  @IsString()
  comentario: string;
}
