import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../enviroments/enviroment';

@Injectable({
  providedIn: 'root'
})
export class SalidasService {

  URL_API = environment.apiBaseUrl;
  constructor(private http: HttpClient) {}

  registrarSalida(registro: any): Observable<any> {
    return this.http.post<any>(this.URL_API + '/salida', registro);
  }

  obtenerRegistros(): Observable<any> {
    return this.http.get<any>(this.URL_API + '/salida');
  }

  documento(id: number): Observable<Blob> {
  return this.http.post(
    this.URL_API + `/salida/documento`,
    { id},
    { responseType: 'blob' }  // 👈 importante
  );
}
  obtenerDetallesSalida(id_material_salida: any): Observable<any> {
    return this.http.get<any>(this.URL_API + `/salida/detalle/${id_material_salida}`);
  }

  totalSolicitudesSalidaGestion(gestion: any): Observable<any> {
    return this.http.get<any>(this.URL_API + `/salida/total_solicitud_salida_gestion/${gestion}`);
  }

  totalSolicitudesSalidaUnidad(registro: any): Observable<any> {
    return this.http.post<any>(this.URL_API + '/salida/total_solicitud_salida_unidad', registro);
  }

    documentoPreliminar(formValues: any, items: number[]): Observable<Blob> {
    return this.http.post(
      this.URL_API + `/salida/documento_preliminar`,
      { ...formValues, items }, // combinamos los valores del formulario con los items
      { responseType: 'blob' }
    );
  }
}
