import { MigrationInterface, QueryRunner } from 'typeorm';

export class vistaAccesos17493910622808 implements MigrationInterface {
  name = 'vistaAccesos17493910622808';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `create view accesosUser as
       select u.id idUser,   
         u."fullName" ,	
         g.nombre  modulo,
         g."rutaIcono" iconoModulo,
         o.nombre opcionMenu,
         o.ruta opcionRuta,
         o."rutaIcono",
         u.email credential
       from grupos g ,opciones o ,accesos a ,users u 
       where g.id  = o."idGrupo"
       and o.id = a."idTool"
       and a."idUser"  = u.id`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP VIEW VIEW accesosUser`);
  }
}
