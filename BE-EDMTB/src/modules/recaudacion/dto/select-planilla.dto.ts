import { IsString, IsNumber, IsOptional } from 'class-validator';

export class SelectPlanillaDto {
  @IsString()
  tipoPlanilla: string;

  @IsString()
  periodo: string;

  @IsString()
  fechaLim: Date;

  @IsOptional()
  montoBs: number;

  @IsOptional()
  fechaUfv: Date;

  @IsOptional()
  tcUfv: number;

  @IsNumber()
  usuario: number;
}
