import { Module } from '@nestjs/common';
import { AccesoService } from './service/acceso.service';
import { AccesoController } from './controller/acceso.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Acceso } from './entity/acceso.entity'; // Importamos el modelo Acceso

@Module({
  imports: [TypeOrmModule.forFeature([Acceso])], // Importamos el modelo Acceso para TypeORM
  exports: [AccesoService], // Exportamos el AccesoService para que pueda ser utilizado en otros módulos
  providers: [AccesoService],
  controllers: [AccesoController],
})
export class AccesoModule {}
