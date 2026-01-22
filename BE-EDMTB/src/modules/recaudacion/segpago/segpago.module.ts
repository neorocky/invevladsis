import { Module } from '@nestjs/common';
import { SegPagoService } from './service/segpago.service';
import { SegpagoController } from './controller/segpago.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SegPago } from './entity/segpago.entity';
import { AuthModule } from 'src/modules/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([SegPago]), AuthModule],
  exports: [SegPagoService],
  providers: [SegPagoService],
  controllers: [SegpagoController],
})
export class SegPagoModule {}
