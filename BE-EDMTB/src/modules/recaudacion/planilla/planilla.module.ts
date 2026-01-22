import { Module } from '@nestjs/common';
import { PlanillaController } from './controller/planilla.controller';
import { PlanillaService } from './service/planilla.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Auto } from 'src/modules/plataforma/auto/entity/auto.entity';
import { CabPago } from 'src/modules/recaudacion/cabpago/entity/cabpago.entity';
import { DetPago } from 'src/modules/recaudacion/detpago/entity/detpago.entity';
import { Espacio } from 'src/modules/plataforma/espacio/entity/espacio.entity';

@Module({
  exports: [PlanillaService],
  imports: [TypeOrmModule.forFeature([Auto, CabPago, DetPago, Espacio])],
  controllers: [PlanillaController],
  providers: [PlanillaService],
})
export class PlanillaModule {}
