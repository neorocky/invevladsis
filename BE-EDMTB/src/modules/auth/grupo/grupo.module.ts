import { Module } from '@nestjs/common';
import { GrupoService } from './service/grupo.service';
import { GrupoController } from './controller/grupo.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Grupo } from './entity/grupo.entity'; // Importamos el modelo User

@Module({
  imports: [TypeOrmModule.forFeature([Grupo])], // Importamos el modelo User para TypeORM
  exports: [GrupoService], // Exportamos el UserService para que pueda ser utilizado en otros módulos
  providers: [GrupoService],
  controllers: [GrupoController],
})
export class GrupoModule {}
