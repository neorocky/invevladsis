import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddAuthEntities1748407832256 implements MigrationInterface {
  name = 'AddAuthEntities1748407832256';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "ROLES" ("id" SERIAL NOT NULL, "name" character varying(50) NOT NULL, "description" text NOT NULL, "creationDate" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "editionDate" TIMESTAMP, CONSTRAINT "UQ_130b69a58da8bb01c373f8ca3dd" UNIQUE ("name"), CONSTRAINT "PK_12e12839de05b41ee6236517924" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "PERMISSIONS" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "roleId" integer NOT NULL, "haveAdd" boolean NOT NULL, "haveEdit" boolean NOT NULL, "haveDelete" boolean NOT NULL, "haveView" boolean NOT NULL, "creationDate" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "editionDate" TIMESTAMP, CONSTRAINT "PK_cb483e9e83c02477f3500302520" PRIMARY KEY ("name", "roleId"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_597849b1c3a13068a69235f32a" ON "PERMISSIONS" ("id") `,
    );
    await queryRunner.query(
      `CREATE TABLE "USERS" ("id" SERIAL NOT NULL, "fullName" character varying(150) NOT NULL, "email" character varying(100) NOT NULL, "password" character varying(100) NOT NULL, "phone" character varying(50) NOT NULL, "roleId" integer, "hireDate" date NOT NULL, "lastloginDate" TIMESTAMP WITH TIME ZONE, "creationDate" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "editedDate" TIMESTAMP, CONSTRAINT "UQ_a1689164dbbcca860ce6d17b2e1" UNIQUE ("email"), CONSTRAINT "PK_b16c39a00c89083529c6166fa5b" PRIMARY KEY ("id")); COMMENT ON COLUMN "USERS"."hireDate" IS 'Hire date of the user'`,
    );
    await queryRunner.query(
      `ALTER TABLE "PERMISSIONS" ADD CONSTRAINT "FK_8a3617caecaa55fc83af369b518" FOREIGN KEY ("roleId") REFERENCES "ROLES"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "USERS" ADD CONSTRAINT "FK_c09a1fb00da88a06e1907bd46df" FOREIGN KEY ("roleId") REFERENCES "ROLES"("id") ON DELETE SET NULL ON UPDATE CASCADE`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "USERS" DROP CONSTRAINT "FK_c09a1fb00da88a06e1907bd46df"`,
    );
    await queryRunner.query(
      `ALTER TABLE "PERMISSIONS" DROP CONSTRAINT "FK_8a3617caecaa55fc83af369b518"`,
    );
    await queryRunner.query(`DROP TABLE "USERS"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_597849b1c3a13068a69235f32a"`,
    );
    await queryRunner.query(`DROP TABLE "PERMISSIONS"`);
    await queryRunner.query(`DROP TABLE "ROLES"`);
  }
}
