import { Module } from '@nestjs/common';
import { CabpagoModule } from './cabpago/cabpago.module';
import { DetpagoModule } from './detpago/detpago.module';
import { SegPagoModule } from './segpago/segpago.module';
import { PlanillaModule } from './planilla/planilla.module';
import { ReportesModule } from './reportes/reportes.module';

@Module({
  imports: [
    CabpagoModule,
    DetpagoModule,
    SegPagoModule,
    PlanillaModule,
    ReportesModule,
  ],
})
export class RecaudacionModule {}
