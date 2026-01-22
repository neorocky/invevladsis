import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CabPago } from './entity/cabpago.entity';
import { CabpagoController } from './controller/cabpago.controller';
import { CabpagoService } from './service/cabpago.service';
import { AuthModule } from 'src/modules/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([CabPago]), AuthModule],
  exports: [CabpagoService],
  controllers: [CabpagoController],
  providers: [CabpagoService],
})
export class CabpagoModule {}
