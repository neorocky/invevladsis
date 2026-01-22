import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterSegPagos1750833631698 implements MigrationInterface {
    name = 'AlterSegPagos1750833631698'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "segpagos" DROP COLUMN "montoBoleta"`);
        await queryRunner.query(`ALTER TABLE "segpagos" ADD "montoBoleta" numeric(10,2) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "segpagos" DROP COLUMN "montoBoleta"`);
        await queryRunner.query(`ALTER TABLE "segpagos" ADD "montoBoleta" integer`);
    }

}
