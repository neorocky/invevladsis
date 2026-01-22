export interface Persona {
  id?: string;
  nombres?: string;
  primerApellido?: string;
  segundoApellido?: string;
  cedulaIdentidad?: number;
  estadoCivil?: string;
  cargo?: string;
  fechaInicio?: string;
  telefono?: string;
  estado?: string;
}

export interface PersonaBandeja {
  id: number;
  nombre1: string;
  nombre2: string;
  apellido1: string;
  apellido2: string;
  apellidoC: string;
  nroId: string;
  fechaNac: string;
  eCivil: string;
  sexo: string;
  telefono: string;
  email: string;
  direccion: string;
  cargo: number;
  estado: string;
  creationUser: number;
  creationDate: string;
  editionDate: any;
}
export interface PersonaForm {
  id: number;
  nombre1: string;
  nombre2: string;
  apellido1: string;
  apellido2: string;
  apellidoC: any;
  nroId: string;
  fechaNac: string;
  eCivil: string;
  sexo: string;
  telefono: string;
  email: string;
  direccion: string;
  cargo: number;
  creationUser: number;
}

export interface PersonaFormOld {
  id?: string;
  nombres?: string;
  primerApellido?: string;
  segundoApellido?: string;
  cedulaIdentidad?: number;
  cargo?: string;
  fechaInicio?: string;
  estado?: string;
}
