import { IsString, IsNumber } from 'class-validator';

export class RegisterAutoDto {
  @IsString()
  correlativo: string;

  @IsNumber()
  idEmpresa: number;

  @IsString()
  repLegal: string;

  @IsString()
  ciRepLegal: string;

  @IsString()
  dirRepLegal: string;

  @IsString()
  nroPoder: string;

  @IsNumber()
  idEspacio: number;

  @IsString()
  codActividad: string;

  @IsNumber()
  montoUFV: number;

  @IsString()
  fecInicio: Date;

  @IsString()
  fecFin: Date;

  @IsString()
  fecFirma: Date;

  
}

export class RegUserEjem {
  fullName: string;
  phone: string;
  email: string;
  password: string;
  roleId: number;
  hireDate: string;
}
