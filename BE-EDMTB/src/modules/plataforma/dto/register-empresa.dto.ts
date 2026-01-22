import { IsString, IsOptional, IsEmail } from 'class-validator';

export class RegisterEmpresaDto {
  @IsString()
  razonSocial?: string;

  @IsString()
  tipoId: string;

  @IsString()
  nroId: string;

  @IsString()
  repLegal: string;

  @IsString()
  ciRepLegal: string;

  @IsString()
  @IsOptional()
  fechaInicio?: string;

  @IsString()
  @IsOptional()
  rubro?: string;

  @IsOptional()
  telefono?: string;

  @IsEmail()
  @IsOptional()
  email?: string;
    @IsOptional()
  creationUser?: number;
}
