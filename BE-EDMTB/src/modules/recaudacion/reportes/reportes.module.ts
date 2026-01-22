import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportesService } from './service/reportes.service';
import { ReportesController } from './controller/reportes.controller';
import { DetPago } from '../detpago/entity/detpago.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DetPago])],
  providers: [ReportesService],
  controllers: [ReportesController],
  exports: [ReportesService],
})
export class ReportesModule {}
