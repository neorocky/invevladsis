import { IsNotEmpty, IsString, IsInt } from 'class-validator';
export class RegisterGrupoDto {
  @IsNotEmpty()
  @IsString()
  nombre: string;

  @IsNotEmpty()
  @IsString()
  icono: string;

  @IsNotEmpty()
  @IsString()
  descripcion: string;

  @IsNotEmpty()
  @IsInt()
  userId?: number;
}
