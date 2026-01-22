import { IsString, IsOptional } from 'class-validator';

export class RegisterCabPagoDto {
  @IsString()
  tipoproceso: string;

  @IsString()
  fechagen: string;

  @IsString()
  @IsOptional()
  fechalim: string;

  @IsString()
  periodo: string;
}
