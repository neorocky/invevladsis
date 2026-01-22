import { Module } from '@nestjs/common';
import { OpcionService } from './service/opcion.service';
import { OpcionController } from './controller/opcion.controller';

@Module({
  providers: [OpcionService],
  controllers: [OpcionController]
})
export class OpcionModule {}
