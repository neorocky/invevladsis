import { IsString, IsNumber } from 'class-validator';

export class RegisterPlanillaSsbbDto {
  @IsString()
  periodo: string;

  @IsNumber()
  usuario: number;

  @IsString()
  fechaLim: Date;

  @IsNumber()
  montoBs: number;
}
