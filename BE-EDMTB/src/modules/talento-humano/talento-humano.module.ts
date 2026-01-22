import { Module } from '@nestjs/common';
import { CabeceraNominaModule } from './cabecera-nomina/cabecera-nomina.module';

@Module({
  imports: [
    CabeceraNominaModule
  ],
})
export class TalentoHumanoModule {}
