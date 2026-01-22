import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../enviroments/enviroment';

@Injectable({
  providedIn: 'root',
})

export class UnidadMedidaService {
  URL_API = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  guardarRegistro(registro: any): Observable<any> {
    return this.http.post<any>(this.URL_API + '/unidad_medida', registro);
  }

  actualizarRegistro(id:number, registro: any): Observable<any> {
    return this.http.put<any>(this.URL_API + '/unidad_medida/'+id, registro);
  }

  obtenerRegistros(): Observable<any> {
    return this.http.get<any>(this.URL_API + '/unidad_medida');
  }

  eliminarRegistro(registro: any): Observable<any> {
    return this.http.patch<any>(this.URL_API + '/unidad_medida', registro);
  }
}
