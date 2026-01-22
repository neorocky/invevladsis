import { MigrationInterface, QueryRunner } from 'typeorm';

export class ControlAccesos1749350206420 implements MigrationInterface {
  name = 'ControlAccesos1749350206420';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "grupos" ("id" SERIAL NOT NULL, "nombre" character varying NOT NULL, "icono" character varying NOT NULL, "descripcion" character varying NOT NULL, "estado" character varying(5) NOT NULL DEFAULT 'A', "creationUser" integer NOT NULL, "creationDate" TIMESTAMP NOT NULL DEFAULT now(), "editionDate" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_34de64ec8a5ecd99afb23b2bd62" PRIMARY KEY ("id")); COMMENT ON COLUMN "grupos"."creationDate" IS 'Fecha de creación'; COMMENT ON COLUMN "grupos"."editionDate" IS 'Fecha de actualización'`,
    );
    await queryRunner.query(
      `CREATE TABLE "opciones" ("id" SERIAL NOT NULL, "idGrupo" integer NOT NULL, "nombre" character varying NOT NULL, "ruta" character varying NOT NULL, "rutaIcono" character varying NOT NULL, "estado" character varying(5) NOT NULL DEFAULT 'A', "creationUser" integer NOT NULL, "creationDate" TIMESTAMP NOT NULL DEFAULT now(), "editionDate" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_dea3c16bc97a290f52a9428520b" PRIMARY KEY ("id")); COMMENT ON COLUMN "opciones"."creationDate" IS 'Fecha de creación'; COMMENT ON COLUMN "opciones"."editionDate" IS 'Fecha de actualización'`,
    );
    await queryRunner.query(
      `CREATE TABLE "accesos" ("id" SERIAL NOT NULL, "idUser" integer NOT NULL, "idTool" integer NOT NULL, "fechaAsigna" TIMESTAMP NOT NULL DEFAULT now(), "estado" character varying(5) NOT NULL DEFAULT 'A', "creationUser" integer NOT NULL, "creationDate" TIMESTAMP NOT NULL DEFAULT now(), "editionDate" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_75b1bfc93410af04429a40bb30f" PRIMARY KEY ("id")); COMMENT ON COLUMN "accesos"."fechaAsigna" IS 'Fecha de asigancion del acceso'; COMMENT ON COLUMN "accesos"."creationDate" IS 'Fecha de creación'; COMMENT ON COLUMN "accesos"."editionDate" IS 'Fecha de actualización'`,
    );
    await queryRunner.query(
      `ALTER TABLE "opciones" ADD CONSTRAINT "FK_8ac3b28a92c05a5fa686f2c2ac7" FOREIGN KEY ("idGrupo") REFERENCES "grupos"("id") ON DELETE SET NULL ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "accesos" ADD CONSTRAINT "FK_4e0532505cc916cbc7482d5cbb1" FOREIGN KEY ("idUser") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "accesos" DROP CONSTRAINT "FK_4e0532505cc916cbc7482d5cbb1"`,
    );
    await queryRunner.query(
      `ALTER TABLE "opciones" DROP CONSTRAINT "FK_8ac3b28a92c05a5fa686f2c2ac7"`,
    );
    await queryRunner.query(`DROP TABLE "accesos"`);
    await queryRunner.query(`DROP TABLE "opciones"`);
    await queryRunner.query(`DROP TABLE "grupos"`);
  }
}
