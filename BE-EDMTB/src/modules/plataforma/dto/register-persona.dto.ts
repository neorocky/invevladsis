import { IsString, IsOptional, IsNumber, IsEmail } from 'class-validator';

export class RegisterPersonaDto {
  @IsString()
  nombre1: string;
  @IsString()
  @IsOptional()
  nombre2?: string;
  @IsString()
  apellido1: string;
  @IsString()
  @IsOptional()
  apellido2?: string;
  @IsString()
  @IsOptional()
  apellidoC?: string;
  @IsString()
  nroId: string;
  @IsString()
  @IsOptional()
  fechaNac?: Date;
  @IsString()
  @IsOptional()
  eCivil?: string;
  @IsString()
  @IsOptional()
  sexo?: string;
  @IsString()
  telefono: string;
  @IsString()
  @IsEmail()
  email: string;
  @IsString()
  @IsOptional()
  direccion?: string;
  @IsNumber()
  @IsOptional()
  cargo?: number;
}
