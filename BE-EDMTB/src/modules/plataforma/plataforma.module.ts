import { Module } from '@nestjs/common';
import { EmpresaModule } from './empresa/empresa.module';
import { EmpresaController } from './empresa/controller/empresa.controller';
import { EspacioModule } from './espacio/espacio.module';
import { PersonaModule } from './persona/persona.module';
import { CatalogoModule } from './catalogo/catalogo.module';
import { AutoModule } from './auto/auto.module';

@Module({
  imports: [EmpresaModule, EspacioModule, PersonaModule, CatalogoModule, AutoModule],
  controllers: [EmpresaController],
})
export class PlataformaModule {}
