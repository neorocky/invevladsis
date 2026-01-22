import { MigrationInterface, QueryRunner } from "typeorm";

export class CrearEmpresa1749405765816 implements MigrationInterface {
    name = 'CrearEmpresa1749405765816'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "empresas" ("id" SERIAL NOT NULL, "razonSocial" character varying NOT NULL, "tipoId" character varying NOT NULL, "nroId" character varying NOT NULL, "repLegal" character varying(100), "ciRepLegal" character varying(100), "fechaInicio" TIMESTAMP, "rubro" character varying, "telefono" character varying, "email" character varying, "estado" character varying(5) NOT NULL DEFAULT 'A', "comentariio" character varying, "creationUser" integer, "creationDate" TIMESTAMP NOT NULL DEFAULT now(), "editionDate" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_ce7b122b37c6499bfd6520873e1" PRIMARY KEY ("id")); COMMENT ON COLUMN "empresas"."creationDate" IS 'Fecha de creación'; COMMENT ON COLUMN "empresas"."editionDate" IS 'Fecha de actualización'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "empresas"`);
    }

}
