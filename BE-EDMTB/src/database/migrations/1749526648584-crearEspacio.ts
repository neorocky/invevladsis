import { MigrationInterface, QueryRunner } from "typeorm";

export class CrearEspacio1749526648584 implements MigrationInterface {
    name = 'CrearEspacio1749526648584'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "espacios" ("id" SERIAL NOT NULL, "terminal" character varying NOT NULL, "codigo" character varying NOT NULL, "estado" character varying NOT NULL, "ubicacion" character varying(100), "metrosCuadrados" integer, "nroAmbientes" integer, "idEmpresa" integer, "observacion1" character varying, "observacion2" character varying, "observacion3" character varying, "creationUser" integer, "creationDate" TIMESTAMP NOT NULL DEFAULT now(), "editionDate" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_499dd7197047432e1058397e852" PRIMARY KEY ("id")); COMMENT ON COLUMN "espacios"."creationDate" IS 'Fecha de creación'; COMMENT ON COLUMN "espacios"."editionDate" IS 'Fecha de actualización'`);
        await queryRunner.query(`ALTER TABLE "espacios" ADD CONSTRAINT "FK_d47bb7071f61956382c35f38fac" FOREIGN KEY ("idEmpresa") REFERENCES "empresas"("id") ON DELETE SET NULL ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "espacios" DROP CONSTRAINT "FK_d47bb7071f61956382c35f38fac"`);
        await queryRunner.query(`DROP TABLE "espacios"`);
    }

}
