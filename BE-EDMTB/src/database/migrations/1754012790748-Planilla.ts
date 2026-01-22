import { MigrationInterface, QueryRunner } from "typeorm";

export class Planilla1754012790748 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        // Crear el schema si no existe
        await queryRunner.query(`CREATE SCHEMA IF NOT EXISTS talento_humano`);

        // Tabla tipo_personal
        await queryRunner.query(`
            CREATE TABLE talento_humano.tipo_personal (
                id_tipo_personal SERIAL PRIMARY KEY,
                partida text,
                descripcion text,
                estado integer default 1
            )
        `);

        // Tabla cabecera_planilla
        await queryRunner.query(`
            CREATE TABLE talento_humano.cabecera_planilla (
                id_cabecera_planilla SERIAL PRIMARY KEY,
                id_tipo_personal INTEGER NOT NULL REFERENCES talento_humano.tipo_personal(id_tipo_personal) ON DELETE CASCADE,
                mes VARCHAR(20) NOT NULL,
                anio INTEGER NOT NULL,
                estado integer default 1,
                fecha_creacion TIMESTAMP(0) NOT NULL DEFAULT now(),
                id_usuario_creacion INTEGER NOT NULL
            )
        `);
-
        // Tabla detalle_planilla
        await queryRunner.query(`
            CREATE TABLE talento_humano.detalle_planilla (
                id_detalle_planilla SERIAL PRIMARY KEY,
                id_cabecera_planilla INTEGER NOT NULL REFERENCES talento_humano.cabecera_planilla(id_cabecera_planilla) ON DELETE CASCADE,
                id_kardex INTEGER NOT NULL,
                monto NUMERIC(12,2) NOT NULL,
                creationDate TIMESTAMP NOT NULL DEFAULT now()
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE talento_humano.detalle_planilla`);
        await queryRunner.query(`DROP TABLE talento_humano.cabecera_planilla`);
        await queryRunner.query(`DROP TABLE talento_humano.tipo_personal`);
        await queryRunner.query(`DROP SCHEMA IF EXISTS talento_humano CASCADE`);
    }
}