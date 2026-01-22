import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../enviroments/enviroment';

@Injectable({
  providedIn: 'root'
})
export class IngresosService {
  URL_API = environment.apiBaseUrl;
  constructor(private http: HttpClient) {}

  registrarIngreso(registro: any): Observable<any> {
    return this.http.post<any>(this.URL_API + '/ingreso', registro);
  }

  finalizarSolicitud(registro: any): Observable<any> {
    return this.http.post<any>(this.URL_API + '/ingreso/finalizar', registro);
  }

  actualizarIngreso(id_material_ingreso:number, registro: any): Observable<any> {
    return this.http.put<any>(this.URL_API + '/ingreso/'+id_material_ingreso , registro);
  }

  obtenerRegistroIngresos(): Observable<any> {
    return this.http.get<any>(this.URL_API + '/ingreso');
  }

  obtenerOpcionesIngreso(): Observable<any> {
    return this.http.get<any>(this.URL_API + '/ingreso/opcion');
  }

  obtenerSubOpcionesIngreso(id_opcion: any): Observable<any> {
    return this.http.get<any>(this.URL_API + `/ingreso/subopcion/${id_opcion}`);
  }

  obtenerDetallesIngreso(id_material_ingreso: any): Observable<any> {
    return this.http.get<any>(this.URL_API + `/ingreso/detalle/${id_material_ingreso}`);
  }

  obtenerUnidadesAdministrativas(): Observable<any> {
    return this.http.get<any>(this.URL_API + `/ingreso/unidad_administrativa`);
  }

  solicitudSalida(registro: any): Observable<any> {
    return this.http.post<any>(this.URL_API + '/ingresos/finalizar_solicitud_ingreso', registro);
  }

  totalSolicitudesIngreso(registro: any): Observable<any> {
    return this.http.post<any>(this.URL_API + '/ingreso/total_solicitud_ingreso_unidad', registro);
  }

  obtenerNumeroSolicitudGestion(gestion: any): Observable<any> {
    return this.http.get<any>(this.URL_API + `/ingreso/total_solicitud_ingreso_gestion/${gestion}`);
  }

documentoPreliminar(id: number, items: number[]): Observable<Blob> {
  return this.http.post(
    this.URL_API + `/ingreso/documento_preliminar`,
    { id, items },
    { responseType: 'blob' }  // 👈 importante
  );
}

documento(id: number): Observable<Blob> {
  return this.http.post(
    this.URL_API + `/ingreso/documento`,
    { id},
    { responseType: 'blob' }  // 👈 importante
  );
}

}
