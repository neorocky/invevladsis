import { config } from 'dotenv';
import { DataSource } from 'typeorm';

config({ path: '.env' });

const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: ['src/**/*.entity{.ts,.js}'], //esto permite cargar las entidades de forma automatica
  migrations: ['src/database/migrations/*{.ts,.js}'], //esto permite cargar las migraciones de forma automatica
  migrationsTableName: 'migrations', //esto permite cambiar el nombre de la tabla de migraciones
});

export default dataSource;
