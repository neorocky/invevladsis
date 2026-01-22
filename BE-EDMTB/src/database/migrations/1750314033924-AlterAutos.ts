import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlterAutos1750314033924 implements MigrationInterface {
  name = 'AlterAutos1750314033924';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "autos" RENAME COLUMN "usuarioCreacion" TO "creationUser"`,
    );
    await queryRunner.query(`ALTER TABLE "autos" DROP COLUMN "creationUser"`);
    await queryRunner.query(`ALTER TABLE "autos" ADD "creationUser" integer`);
    await queryRunner.query(
      `ALTER TABLE "autos" ADD CONSTRAINT "FK_8093cb943fb42b07e62106cc839" FOREIGN KEY ("idEmpresa") REFERENCES "empresas"("id") ON DELETE SET NULL ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "autos" ADD CONSTRAINT "FK_b321aaa175682479c0a210cb554" FOREIGN KEY ("idEspacio") REFERENCES "espacios"("id") ON DELETE SET NULL ON UPDATE CASCADE`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "autos" DROP CONSTRAINT "FK_b321aaa175682479c0a210cb554"`,
    );
    await queryRunner.query(
      `ALTER TABLE "autos" DROP CONSTRAINT "FK_8093cb943fb42b07e62106cc839"`,
    );
    await queryRunner.query(`ALTER TABLE "autos" DROP COLUMN "creationUser"`);
    await queryRunner.query(
      `ALTER TABLE "autos" ADD "creationUser" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "autos" RENAME COLUMN "creationUser" TO "usuarioCreacion"`,
    );
  }
}
