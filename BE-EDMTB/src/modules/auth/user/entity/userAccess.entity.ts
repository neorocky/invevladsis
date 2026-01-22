import { ViewEntity, ViewColumn } from 'typeorm';

@ViewEntity({
  name: 'accesosuser', // el nombre de la vista en la BD
  synchronize: false, // importante: evita que TypeORM intente crearla
})
export class UserAccess {
  @ViewColumn()
  iduser: number;

  @ViewColumn()
  fullName: string;

  @ViewColumn()
  modulo: string;

  @ViewColumn()
  iconomodulo: string;

  @ViewColumn()
  opcionmenu: string;

  @ViewColumn()
  opcionruta: string;

  @ViewColumn()
  rutaIcono: string;

  @ViewColumn()
  credential: string;
}
