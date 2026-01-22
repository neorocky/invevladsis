import { IsString, IsInt, IsOptional } from 'class-validator';

export class CabeceraNominaDto {
  @IsOptional()
  @IsInt()
  id_cabecera_planilla?: number; // Opcional, lo asigna la DB

  @IsInt()
  id_tipo_personal: number;      

  @IsString()
  mes: string;

  @IsInt()
  anio: number;

} 