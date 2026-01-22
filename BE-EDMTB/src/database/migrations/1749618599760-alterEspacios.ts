import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterEspacios1749618599760 implements MigrationInterface {
    name = 'AlterEspacios1749618599760'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "espacios" ADD "rubro" character varying(5)`);
        await queryRunner.query(`ALTER TABLE "espacios" ADD "medidorLuz" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "espacios" DROP COLUMN "medidorLuz"`);
        await queryRunner.query(`ALTER TABLE "espacios" DROP COLUMN "rubro"`);
    }

}
