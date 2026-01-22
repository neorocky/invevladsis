export interface EmpresaBandeja {
  id: number;
  razonSocial: string;
  tipoId: string;
  nroId: string;
  repLegal: string;
  ciRepLegal: string;
  fechaInicio: string;
  rubro: string;
  telefono: string;
  email: string;
  estado: string;
  comentariio: any;
  creationUser: number;
  creationDate: string;
  editionDate: string;
}

export interface EmpresaForm {
  id: number;
  razonSocial: string;
  tipoId: string;
  nroId: string;
  repLegal: string;
  ciRepLegal: string;
  fechaInicio: string;
  rubro: string;
  telefono: string;
  email: string;
  creationUser: number;
}
