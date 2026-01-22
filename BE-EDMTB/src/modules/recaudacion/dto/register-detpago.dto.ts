import { IsString, IsNumber } from 'class-validator';

export class RegisterDetPagoDto {
  @IsNumber()
  idCabpago: number;
  @IsNumber()
  idAuto: number;
  @IsNumber()
  idEmp: number;
  @IsNumber()
  montoBs: number;
  @IsNumber()
  montoUfv: number;
  @IsNumber()
  descuentoBs: number;
  @IsString()
  fechaUfv: string;
}

export class EstadoDetpagoDto {
  @IsString()
  estado: string;
}
