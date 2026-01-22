import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../../enviroments/enviroment';

@Injectable({
  providedIn: 'root',
})

export class IdentificacionesService {
  URL_API = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  guardarRegistro(registro: any, ruta: string): Observable<any> {
    return this.http.post<any>(this.URL_API + '/codigo' + ruta, registro);
  }

  obtenerRegistros(ruta: string): Observable<any> {
    return this.http.get<any>(this.URL_API + '/codigo' + ruta);
  }

  actualizarRegistro(registro: any, ruta: string, id : number): Observable<any> {
    return this.http.put<any>(this.URL_API + '/codigo' + ruta +'/'+id, registro);
  }

  eliminarRegistro(registro: any, ruta: string): Observable<any> {
    return this.http.patch<any>(this.URL_API + '/codigo' + ruta, registro);
  }

  obtenerCodigosClase(id_codigo_partida: any): Observable<any> {
    return this.http.get<any>(this.URL_API + `/codigo/clase/${id_codigo_partida}`);
  }

  VerificarCodigo(registro: any): Observable<any> {
    return this.http.post<any>(this.URL_API + '/almacen/verificar_codigo', registro);
  }
}
