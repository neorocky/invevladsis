import { IsString } from 'class-validator';

export class ListaEspacioDto {
  @IsString()
  terminal: string;
  @IsString()
  estado: string;
  @IsString()
  rubro: string;
  
}
