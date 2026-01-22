import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CabeceraNomina } from './entity/cabecera-nomina.entity';
import { CabeceraNominaController } from './controller/cabecera-nomina.controller';
import { CabeceraNominaService } from './service/cabecera-nomina.service';
import { AuthModule } from 'src/modules/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([CabeceraNomina]), AuthModule],
  exports: [CabeceraNominaService],
  controllers: [CabeceraNominaController],
  providers: [CabeceraNominaService],
})
export class CabeceraNominaModule {}
