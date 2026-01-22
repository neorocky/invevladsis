import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DetalleNomina } from './entity/detalle-nominca.entity';
import { DetalleNominaController } from './controller/detalle-nominca.controller';
import { DetalleNominaService } from './service/detalle-nominca.service';
import { AuthModule } from 'src/modules/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([DetalleNomina]), AuthModule],
  exports: [DetalleNominaService],
  controllers: [DetalleNominaController],
  providers: [DetalleNominaService],
})
export class DetalleNominaModule {}
