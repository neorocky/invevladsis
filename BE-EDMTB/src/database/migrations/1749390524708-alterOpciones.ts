import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterOpciones1749390524708 implements MigrationInterface {
    name = 'AlterOpciones1749390524708'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "grupos" ALTER COLUMN "rutaIcono" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "opciones" ALTER COLUMN "creationUser" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "opciones" ALTER COLUMN "creationUser" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "grupos" ALTER COLUMN "rutaIcono" DROP NOT NULL`);
    }

}
