import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModuleAsyncOptions } from '@nestjs/typeorm';

export const ormAsyncConfig: TypeOrmModuleAsyncOptions = {
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: () => {
    return {
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [__dirname + '/../**/*.entity{.ts,.js}'], //esto permite cargar las entidades de forma automatica
      synchronize: false, // esto permite sincronizar la base de datos con las entidades, si hay cambios en las entidades se aplican a la base de datos de manera automatica. si se maneja migratiosn esto debe ir false
      logging: true, //esto permite mostrar en consola las consultas SQL
    };
  },
};
