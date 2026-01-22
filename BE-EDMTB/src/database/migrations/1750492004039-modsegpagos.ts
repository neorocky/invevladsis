import { MigrationInterface, QueryRunner } from 'typeorm';

export class Modsegpagos1750492004039 implements MigrationInterface {
  name = 'Modsegpagos1750492004039';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "detpagos" DROP COLUMN "montoBs"`);
    await queryRunner.query(
      `ALTER TABLE "detpagos" ADD "montoBs" numeric(10,2) NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "detpagos" DROP COLUMN "montoUfv"`);
    await queryRunner.query(
      `ALTER TABLE "detpagos" ADD "montoUfv" numeric(10,4) NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "detpagos" DROP COLUMN "descuentoBs"`);
    await queryRunner.query(
      `ALTER TABLE "detpagos" ADD "descuentoBs" numeric(10,2) NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "detpagos" DROP COLUMN "descuentoBs"`);
    await queryRunner.query(
      `ALTER TABLE "detpagos" ADD "descuentoBs" integer NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "detpagos" DROP COLUMN "montoUfv"`);
    await queryRunner.query(
      `ALTER TABLE "detpagos" ADD "montoUfv" integer NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "detpagos" DROP COLUMN "montoBs"`);
    await queryRunner.query(
      `ALTER TABLE "detpagos" ADD "montoBs" integer NOT NULL`,
    );
  }
}
