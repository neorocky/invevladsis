import { Injectable } from '@angular/core';
import { environment } from '../../../../../enviroments/enviroment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EmpresaBandeja, EmpresaForm } from '../model/empresa';

@Injectable()
export class EmpresaService {
  private baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  getEmpresas(
    page: number,
    take: number,
    filtro?: string
  ): Observable<EmpresaBandeja[]> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('take', take.toString());

    if (filtro && filtro.trim()) {
      params = params.set('search', filtro.trim());
    }
    return this.http.get<EmpresaBandeja[]>(`${this.baseUrl}/empresa`, {
      params,
    });
  }
  crear(empresa: EmpresaForm): Observable<EmpresaForm> {
    return this.http.post<EmpresaForm>(`${this.baseUrl}/empresa/register`, {
      ...empresa,
      id: undefined,
    });
  }
  actualizar(empresa: EmpresaForm): Observable<EmpresaForm> {
    // TODO: sugerir que acepte el id
    return this.http.put<EmpresaForm>(`${this.baseUrl}/empresa/${empresa.id}`, {
      ...empresa,
      id: undefined,
    });
  }
}
