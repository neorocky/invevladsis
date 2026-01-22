import { TypeOrmModule } from '@nestjs/typeorm';
import { Catalogo } from './entity/catalogo.entity';
import { Module } from '@nestjs/common';
import { CatalogoService } from './service/catalogo.service';
import { CatalogoController } from './controller/catalogo.controller';

@Module({
  providers: [CatalogoService],
  controllers: [CatalogoController],
  imports: [TypeOrmModule.forFeature([Catalogo])],
  exports: [CatalogoService],
})
export class CatalogoModule {}
