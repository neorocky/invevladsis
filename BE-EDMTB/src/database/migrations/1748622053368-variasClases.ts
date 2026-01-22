import { MigrationInterface, QueryRunner } from 'typeorm';

export class VariasClases1748622053368 implements MigrationInterface {
  name = 'VariasClases1748622053368';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "products" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "categoryId" integer, "quantityPerUnit" integer NOT NULL DEFAULT '1', "unitPrice" numeric(10,2) NOT NULL, "unitsInStock" integer NOT NULL DEFAULT '0', "discontinued" boolean NOT NULL, "productImageName" character varying, "productImagePath" character varying, "isActive" boolean NOT NULL DEFAULT true, "creationDate" TIMESTAMP NOT NULL DEFAULT now(), "editionDate" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_4c9fb58de893725258746385e16" UNIQUE ("name"), CONSTRAINT "PK_0806c755e0aca124e67c0cf6d7d" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "permission" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "roleId" integer NOT NULL, "haveAdd" boolean NOT NULL, "haveEdit" boolean NOT NULL, "haveDelete" boolean NOT NULL, "haveView" boolean NOT NULL, "creationDate" TIMESTAMP NOT NULL DEFAULT now(), "editionDate" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_8b3e51d8130eab6e579015abbc0" PRIMARY KEY ("name", "roleId")); COMMENT ON COLUMN "permission"."creationDate" IS 'Fecha de creación'; COMMENT ON COLUMN "permission"."editionDate" IS 'Fecha de actualización'`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_3b8b97af9d9d8807e41e6f4836" ON "permission" ("id") `,
    );
    await queryRunner.query(
      `CREATE TABLE "roles" ("id" SERIAL NOT NULL, "name" character varying(50) NOT NULL, "description" text NOT NULL, "creationDate" TIMESTAMP NOT NULL DEFAULT now(), "editionDate" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_c1433d71a4838793a49dcad46ab" PRIMARY KEY ("id")); COMMENT ON COLUMN "roles"."creationDate" IS 'Fecha de creación'; COMMENT ON COLUMN "roles"."editionDate" IS 'Fecha de actualización'`,
    );
    await queryRunner.query(
      `CREATE TABLE "users" ("id" SERIAL NOT NULL, "fullName" character varying(150) NOT NULL, "phone" character varying(150) NOT NULL, "email" character varying(100) NOT NULL, "password" character varying NOT NULL, "roleId" integer, "hireDate" date NOT NULL, "lastLoginDate" TIMESTAMP WITH TIME ZONE, "refreshToken" character varying, "creationDate" TIMESTAMP NOT NULL DEFAULT now(), "editionDate" TIMESTAMP WITH TIME ZONE, CONSTRAINT "UQ_a000cca60bcf04454e727699490" UNIQUE ("phone"), CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id")); COMMENT ON COLUMN "users"."hireDate" IS 'Fecha de contratación'; COMMENT ON COLUMN "users"."lastLoginDate" IS 'Fecha de ultimo inicio de sesión'; COMMENT ON COLUMN "users"."refreshToken" IS 'Token de actualización'; COMMENT ON COLUMN "users"."creationDate" IS 'Fecha de creación'; COMMENT ON COLUMN "users"."editionDate" IS 'Fecha de actualización'`,
    );
    await queryRunner.query(
      `ALTER TABLE "permission" ADD CONSTRAINT "FK_cdb4db95384a1cf7a837c4c683e" FOREIGN KEY ("roleId") REFERENCES "roles"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "users" ADD CONSTRAINT "FK_368e146b785b574f42ae9e53d5e" FOREIGN KEY ("roleId") REFERENCES "roles"("id") ON DELETE SET NULL ON UPDATE CASCADE`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "users" DROP CONSTRAINT "FK_368e146b785b574f42ae9e53d5e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "permission" DROP CONSTRAINT "FK_cdb4db95384a1cf7a837c4c683e"`,
    );
    await queryRunner.query(`DROP TABLE "users"`);
    await queryRunner.query(`DROP TABLE "roles"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_3b8b97af9d9d8807e41e6f4836"`,
    );
    await queryRunner.query(`DROP TABLE "permission"`);
    await queryRunner.query(`DROP TABLE "products"`);
  }
}
