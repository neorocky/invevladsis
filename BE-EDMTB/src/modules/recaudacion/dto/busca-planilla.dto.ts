import { IsString } from 'class-validator';

export class BuscaPlanillaDto {
  @IsString()
  tipoproceso: string;

  @IsString()
  periodo: string;
}
