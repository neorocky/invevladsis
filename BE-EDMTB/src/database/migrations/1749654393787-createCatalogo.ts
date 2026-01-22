import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateCatalogo1749654393787 implements MigrationInterface {
    name = 'CreateCatalogo1749654393787'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "catalogos" ("id" SERIAL NOT NULL, "codigo" character varying(100) NOT NULL, "descripcion" character varying(100), "estado" character varying(5) NOT NULL DEFAULT 'A', "creationDate" TIMESTAMP NOT NULL DEFAULT now(), "editionDate" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_1d78e1f35ded834637978e7cbf2" PRIMARY KEY ("id")); COMMENT ON COLUMN "catalogos"."creationDate" IS 'Fecha de creación'; COMMENT ON COLUMN "catalogos"."editionDate" IS 'Fecha de actualización'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "catalogos"`);
    }

}
