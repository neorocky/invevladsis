import { MigrationInterface, QueryRunner } from "typeorm";

export class ModUser1748578202604 implements MigrationInterface {
    name = 'ModUser1748578202604'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "USERS" ADD "refreshToken" character varying`);
        await queryRunner.query(`ALTER TABLE "USERS" ADD CONSTRAINT "UQ_16348a64640625de02abc838e35" UNIQUE ("phone")`);
        await queryRunner.query(`ALTER TABLE "USERS" ADD CONSTRAINT "UQ_8ec233f55282e9b488d47f27a89" UNIQUE ("hireDate")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "USERS" DROP CONSTRAINT "UQ_8ec233f55282e9b488d47f27a89"`);
        await queryRunner.query(`ALTER TABLE "USERS" DROP CONSTRAINT "UQ_16348a64640625de02abc838e35"`);
        await queryRunner.query(`ALTER TABLE "USERS" DROP COLUMN "refreshToken"`);
    }

}
