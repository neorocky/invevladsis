import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreaSegyDetpagos1750478951062 implements MigrationInterface {
  name = 'CreaSegyDetpagos1750478951062';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "detpagos" ("id" SERIAL NOT NULL, "idCabpago" integer NOT NULL, "idAuto" integer NOT NULL, "idEmp" integer NOT NULL, "montoBs" integer NOT NULL, "montoUfv" integer NOT NULL, "descuentoBs" integer NOT NULL, "fechaUfv" TIMESTAMP NOT NULL, "estado" character varying(3) NOT NULL DEFAULT 'GEN', "creationUser" integer, "creationDate" TIMESTAMP NOT NULL DEFAULT now(), "editionDate" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_5512b73ff8544ed22792613d2c2" PRIMARY KEY ("id")); COMMENT ON COLUMN "detpagos"."creationDate" IS 'Fecha de creación'; COMMENT ON COLUMN "detpagos"."editionDate" IS 'Fecha de actualización'`,
    );
    await queryRunner.query(
      `CREATE TABLE "segpagos" ("id" SERIAL NOT NULL, "idDetpago" integer NOT NULL, "nroBoleta" character varying, "fechaBoleta" TIMESTAMP, "montoBoleta" integer, "fechaPresentacion" TIMESTAMP NOT NULL, "formaPago" character varying, "imagenBoleta" character varying, "comentario" character varying, "estado" character varying(3) NOT NULL DEFAULT 'GEN', "creationUser" integer, "creationDate" TIMESTAMP NOT NULL DEFAULT now(), "editionDate" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_3fb43f0d4c6378ac1939ab07253" PRIMARY KEY ("id")); COMMENT ON COLUMN "segpagos"."creationDate" IS 'Fecha de creación'; COMMENT ON COLUMN "segpagos"."editionDate" IS 'Fecha de actualización'`,
    );
    await queryRunner.query(
      `ALTER TABLE "detpagos" ADD CONSTRAINT "FK_89af420ff77587200833d3bb722" FOREIGN KEY ("idCabpago") REFERENCES "cabpagos"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "detpagos" ADD CONSTRAINT "FK_cd8bd4d50b52173694a29751d5c" FOREIGN KEY ("idAuto") REFERENCES "autos"("id") ON DELETE SET NULL ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "detpagos" ADD CONSTRAINT "FK_5c4bb51da4cb283d6bb831144ff" FOREIGN KEY ("idEmp") REFERENCES "empresas"("id") ON DELETE SET NULL ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "segpagos" ADD CONSTRAINT "FK_0645a97023a9879094149116bc6" FOREIGN KEY ("idDetpago") REFERENCES "detpagos"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "segpagos" DROP CONSTRAINT "FK_0645a97023a9879094149116bc6"`,
    );
    await queryRunner.query(
      `ALTER TABLE "detpagos" DROP CONSTRAINT "FK_5c4bb51da4cb283d6bb831144ff"`,
    );
    await queryRunner.query(
      `ALTER TABLE "detpagos" DROP CONSTRAINT "FK_cd8bd4d50b52173694a29751d5c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "detpagos" DROP CONSTRAINT "FK_89af420ff77587200833d3bb722"`,
    );
    await queryRunner.query(`DROP TABLE "segpagos"`);
    await queryRunner.query(`DROP TABLE "detpagos"`);
  }
}
