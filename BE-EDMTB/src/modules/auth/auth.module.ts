import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { RoleModule } from './role/role.module';
import { PermissionModule } from './permission/permission.module';
import { JwtStrategy } from './service/jwt.strategy';
import { JwtModule } from '@nestjs/jwt';
import { jwtAsyncConfig } from 'src/config/jwt.config';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './service/auth.service';
import { AuthController } from './controller/auth.controller';
import { AccesoModule } from './acceso/acceso.module';
import { OpcionModule } from './opcion/opcion.module';
import { GrupoModule } from './grupo/grupo.module';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync(jwtAsyncConfig),
    UserModule,
    RoleModule,
    PermissionModule,
    AccesoModule,
    OpcionModule,
    GrupoModule,
  ],
  exports: [JwtStrategy, PassportModule, JwtModule, UserModule, AuthService],
  providers: [JwtStrategy, AuthService],
  controllers: [AuthController],
})
export class AuthModule {}
