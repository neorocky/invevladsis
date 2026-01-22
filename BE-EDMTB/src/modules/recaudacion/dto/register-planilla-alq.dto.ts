import { IsString, IsNumber } from 'class-validator';

export class RegisterPlanillaAlquilerDto {
  @IsString()
  periodo: string;

  @IsNumber()
  usuario: number;

  @IsString()
  fechaLim: Date;

  @IsString()
  fechaUfv: Date;

  @IsNumber()
  tcUfv: number;
}
