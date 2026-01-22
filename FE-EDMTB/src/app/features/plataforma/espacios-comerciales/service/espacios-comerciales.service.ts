import { Injectable } from '@angular/core';
import { EspacioBandeja, EspacioForm } from '../model/espacio-comercial';
import { Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../../../enviroments/enviroment';

@Injectable()
export class EspaciosComercialesService {
  private baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  getEspacio(page: number, take: number): Observable<EspacioBandeja[]> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('take', take.toString());

    return this.http.get<EspacioBandeja[]>(`${this.baseUrl}/espacio`, {
      params,
    });
  }
  crear(espacio: EspacioForm): Observable<EspacioForm> {
    return this.http.post<EspacioForm>(`${this.baseUrl}/espacio/register`, {
      ...espacio,
      id: undefined,
    });
  }
  actualizar(espacio: EspacioForm): Observable<EspacioForm> {
    // TODO: sugerir que acepte el id
    return this.http.put<EspacioForm>(`${this.baseUrl}/espacio/${espacio.id}`, {
      ...espacio,
      id: undefined,
    });
  }
}
