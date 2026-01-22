import { Module } from '@nestjs/common';
import { EspacioController } from './controller/espacio.controller';
import { EspacioService } from './service/espacio.service';
import { Espacio } from './entity/espacio.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from 'src/modules/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Espacio]), AuthModule],
  controllers: [EspacioController],
  providers: [EspacioService],
  exports: [EspacioService],
})
export class EspacioModule {}
