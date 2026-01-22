import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../enviroments/enviroment';

@Injectable({
  providedIn: 'root',
})

export class ProveedorService {
  URL_API = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  guardarRegistro(registro: any): Observable<any> {
    return this.http.post<any>(this.URL_API + '/proveedor', registro);
  }

  actualizarRegistro(id_proveedor:number, registro: any): Observable<any> {
    return this.http.put<any>(this.URL_API + '/proveedor/'+id_proveedor, registro);
  }

  obtenerProveedores(): Observable<any> {
    return this.http.get<any>(this.URL_API + '/proveedor');
  }

  eliminarRegistro(registro: any): Observable<any> {
    return this.http.patch<any>(this.URL_API + '/proveedor', registro);
  }
}
