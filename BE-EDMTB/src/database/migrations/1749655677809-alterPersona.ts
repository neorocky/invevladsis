import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterPersona1749655677809 implements MigrationInterface {
    name = 'AlterPersona1749655677809'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "catalogos" ADD "valor" character varying NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "catalogos" DROP COLUMN "valor"`);
    }

}
