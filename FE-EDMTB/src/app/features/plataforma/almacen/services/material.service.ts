import { Injectable } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../enviroments/enviroment';

@Injectable({
  providedIn: 'root',
})

export class MaterialService {
  private   URL_API = environment.apiBaseUrl;
  constructor(private http: HttpClient) {}

  obtenerRegistros(): Observable<any> {
    console.log(this.URL_API +'/material');
    return this.http.get<any>(this.URL_API + '/material');
  }

  registrarMaterial(registro: any): Observable<any> {
    return this.http.post<any>(this.URL_API + '/material', registro);
  }

  actualizarMaterial(id_material:number, registro: any): Observable<any> {
    return this.http.put<any>(this.URL_API + '/material/'+id_material, registro);
  }

  eliminarRegistro(registro: any): Observable<any> {
    return this.http.patch<any>(this.URL_API + '/material', registro);
  }

  // obtenerRegistrosStock(): Observable<any> {
  //   return this.http.get<any>(this.URL_API + '/almacen/material_stock');
  // }

  // obtenerProveedores(): Observable<any> {
  //   return this.http.get<any>(this.URL_API + '/almacen/proveedores');
  // }

  cantidadMaterial(id_codigo_clase: number): Observable<any> {
    return this.http.get<any>(this.URL_API + '/material/cantidad/'+ id_codigo_clase);
  }

  // generarReporte(reporte: any): Observable<Blob>{
  //   return this.http.post<any>(this.URL_API + '/material/reporte', reporte);
  // }

// generarReporte(reporte: any): Observable<Blob> {
//   return this.http.post(
//     this.URL_API + `/material/reporte`,
//     { reporte },
//     { responseType: 'blob' }  // 👈 importante
//   );
// }

tomaInventario(reporte: any): Observable<Blob> {
  return this.http.post(
    this.URL_API + `/material/toma_inventario`,
    { reporte },
    { responseType: 'blob' }  // 👈 importante
  );
}


existenciaActuales(reporte: any): Observable<Blob> {
  return this.http.post(
    this.URL_API + `/material/existencia_actuales`,
    { reporte },
    { responseType: 'blob' }  // 👈 importante
  );
}

kardex(reporte: any): Observable<Blob> {
  return this.http.post(
    this.URL_API + `/material/kardex`,
    { reporte },
    { responseType: 'blob' }  // 👈 importante
  );
}


  dashboardIngreso(gestion: number): Observable<any> {
    return this.http.get<any>(this.URL_API + '/material/dashboard_ingreso/'+ gestion);
  }

  dashboardSalida(gestion: number): Observable<any> {
    return this.http.get<any>(this.URL_API + '/material/dashboard_salida/'+ gestion);
  }

  dashboardTipoIngreso(gestion: number): Observable<any> {
    return this.http.get<any>(this.URL_API + '/material/dashboard_tipo_ingreso/'+ gestion);
  }

  dashboardMateriales(): Observable<any> {
    return this.http.get<any>(this.URL_API + '/material/dashboard_materiales/');
  }
}

export function notDefaultValidator(control: AbstractControl): ValidationErrors | null {
  return control.value === 'default' ? { defaultSelected: true } : null;
}