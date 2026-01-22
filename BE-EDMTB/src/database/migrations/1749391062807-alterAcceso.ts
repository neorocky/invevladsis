import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlterAcceso1749391062807 implements MigrationInterface {
  name = 'AlterAcceso1749391062807';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "accesos" ADD CONSTRAINT "FK_5ff9552cc930bbfa2b3243275b9" FOREIGN KEY ("idTool") REFERENCES "opciones"("id") ON DELETE SET NULL ON UPDATE CASCADE`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "accesos" DROP CONSTRAINT "FK_5ff9552cc930bbfa2b3243275b9"`,
    );
  }
}
