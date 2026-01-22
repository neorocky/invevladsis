import { MigrationInterface, QueryRunner } from "typeorm";

export class CrearCabpagos1749785069037 implements MigrationInterface {
    name = 'CrearCabpagos1749785069037'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "cabpagos" ("id" SERIAL NOT NULL, "tipoproceso" character varying(5) NOT NULL, "fechagen" TIMESTAMP NOT NULL, "fechalim" TIMESTAMP NOT NULL, "periodo" character varying NOT NULL, "estado" character varying(3) NOT NULL DEFAULT 'GEN', "creationUser" integer, "creationDate" TIMESTAMP NOT NULL DEFAULT now(), "editionDate" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_6c69faf958d6c2d9c0bf9668c3b" PRIMARY KEY ("id")); COMMENT ON COLUMN "cabpagos"."creationDate" IS 'Fecha de creación'; COMMENT ON COLUMN "cabpagos"."editionDate" IS 'Fecha de actualización'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "cabpagos"`);
    }

}
