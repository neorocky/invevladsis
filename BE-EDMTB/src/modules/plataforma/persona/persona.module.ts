import { Module } from '@nestjs/common';
import { PersonaService } from './service/persona.service';
import { PersonaController } from './controller/persona.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Persona } from './entity/persona.entity';
import { AuthModule } from 'src/modules/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Persona]), AuthModule],
  exports: [PersonaService],
  providers: [PersonaService],
  controllers: [PersonaController],
})
export class PersonaModule {}
