import { Module } from '@nestjs/common';
import { RoleService } from './service/role.service';
import { RoleController } from './controller/role.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Role } from './entity/role.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Role])], // Aquí puedes agregar tus entidades de rol si las tienes
  providers: [RoleService],
  controllers: [RoleController],
})
export class RoleModule {}
