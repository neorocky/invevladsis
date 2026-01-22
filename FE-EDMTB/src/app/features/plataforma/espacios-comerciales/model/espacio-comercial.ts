export interface EspacioComercial {
  id?: string;
  terminal?: string;
  codigo?: string;
  ubicacion?: string;
  rubro: string;
  empresa: string;
  estado: string;
}

export interface EspacioBandeja {
  id: number;
  terminal: string;
  codigo: string;
  estado: string;
  rubro: string;
  ubicacion: string;
  metrosCuadrados: number;
  nroAmbientes: number;
  medidorLuz: string;
  idEmpresa: any;
  observacion1: string;
  observacion2: any;
  observacion3: any;
  creationUser: number;
  creationDate: string;
  editionDate: string;
}

export interface EspacioForm {
  id: string;
  terminal: string;
  codigo: string;
  estado: string;
  rubro: string;
  ubicacion: string;
  metrosCuadrados: number;
  nroAmbientes: number;
  medidorLuz: string;
  observacion1: string;
  creationUser: number;
}
