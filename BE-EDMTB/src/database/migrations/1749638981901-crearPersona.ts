import { MigrationInterface, QueryRunner } from "typeorm";

export class CrearPersona1749638981901 implements MigrationInterface {
    name = 'CrearPersona1749638981901'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "personas" ("id" SERIAL NOT NULL, "nombre1" character varying NOT NULL, "nombre2" character varying, "apellido1" character varying NOT NULL, "apellido2" character varying, "apellidoC" character varying, "nroId" character varying NOT NULL, "fechaNac" TIMESTAMP, "eCivil" character varying, "sexo" character varying, "telefono" character varying NOT NULL, "email" character varying NOT NULL, "direccion" character varying(100), "cargo" integer, "estado" character varying(5) NOT NULL DEFAULT 'A', "creationUser" integer, "creationDate" TIMESTAMP NOT NULL DEFAULT now(), "editionDate" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_714aa5d028f8f3e6645e971cecd" PRIMARY KEY ("id")); COMMENT ON COLUMN "personas"."creationDate" IS 'Fecha de creación'; COMMENT ON COLUMN "personas"."editionDate" IS 'Fecha de actualización'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "personas"`);
    }

}
