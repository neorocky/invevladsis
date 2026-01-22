import { ormAsyncConfig } from './config/orm.config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import envConfig from './config/env.config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { PlataformaModule } from './modules/plataforma/plataforma.module';
import { RecaudacionModule } from './modules/recaudacion/recaudacion.module';
import { UploadModule } from './modules/upload/upload.module';
import { AlmacenModule } from './modules/almacen/almacen.module';
import { TalentoHumanoModule } from './modules/talento-humano/talento-humano.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '.env.development', '.env.production'],
      load: [envConfig],
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
    }),
    TypeOrmModule.forRootAsync(ormAsyncConfig),
    AuthModule,
    PlataformaModule,
    RecaudacionModule,
    UploadModule,
    AlmacenModule,
    TalentoHumanoModule
  ],
})
export class AppModule {}
