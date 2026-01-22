import { MigrationInterface, QueryRunner } from "typeorm";

export class AddAutos1750302092769 implements MigrationInterface {
    name = 'AddAutos1750302092769'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "autos" ("id" SERIAL NOT NULL, "correlativo" character varying(35) NOT NULL, "idEmpresa" integer NOT NULL, "repLegal" character varying(100) NOT NULL, "ciRepLegal" character varying(100) NOT NULL, "dirRepLegal" character varying(100) NOT NULL, "nroPoder" character varying(50) NOT NULL, "idEspacio" integer NOT NULL, "codActividad" character varying NOT NULL, "montoUFV" numeric(10,2) NOT NULL, "fecInicio" TIMESTAMP NOT NULL, "fecFin" TIMESTAMP NOT NULL, "fecFirma" TIMESTAMP NOT NULL, "estado" character varying(5) NOT NULL DEFAULT 'A', "usuarioCreacion" character varying NOT NULL, "creationDate" TIMESTAMP NOT NULL DEFAULT now(), "editionDate" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_b158e3dd7d86983ddfe1fb71138" PRIMARY KEY ("id")); COMMENT ON COLUMN "autos"."creationDate" IS 'Fecha de creación'; COMMENT ON COLUMN "autos"."editionDate" IS 'Fecha de actualización'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "autos"`);
    }

}
