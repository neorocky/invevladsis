import { Module } from '@nestjs/common';
import { UserService } from './service/user.service';
import { UserController } from './controller/user.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entity/user.entity'; // Importamos el modelo User
import { UserAccess } from './entity/userAccess.entity'; // Importamos la vista UserAccess

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    TypeOrmModule.forFeature([UserAccess]),
  ], // Importamos el modelo User para TypeORM
  exports: [UserService], // Exportamos el UserService para que pueda ser utilizado en otros módulos
  providers: [UserService],
  controllers: [UserController],
})
export class UserModule {}
