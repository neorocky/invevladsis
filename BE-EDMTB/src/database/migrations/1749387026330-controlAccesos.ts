import { MigrationInterface, QueryRunner } from "typeorm";

export class ControlAccesos1749387026330 implements MigrationInterface {
    name = 'ControlAccesos1749387026330'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "grupos" RENAME COLUMN "icono" TO "rutaIcono"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "grupos" RENAME COLUMN "rutaIcono" TO "icono"`);
    }

}
