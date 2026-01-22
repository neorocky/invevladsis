import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DetPago } from './entity/detpago.entity';
import { DetpagoController } from './controller/detpago.controller';
import { DetpagoService } from './service/detpago.service';
import { AuthModule } from 'src/modules/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([DetPago]), AuthModule],
  exports: [DetpagoService],
  controllers: [DetpagoController],
  providers: [DetpagoService],
})
export class DetpagoModule {}
