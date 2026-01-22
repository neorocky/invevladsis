import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Persona, PersonaForm } from '../model/persona';
import { environment } from '../../../../../enviroments/enviroment';

@Injectable()
export class PersonaService {
  private baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  getPersonas(
    page: number,
    take: number,
    filtro?: string
  ): Observable<Persona[]> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('take', take.toString());

    if (filtro && filtro.trim()) {
      params = params.set('search', filtro.trim());
    }

    return this.http.get<Persona[]>(`${this.baseUrl}/persona`, { params });
  }
  crear(persona: PersonaForm): Observable<PersonaForm> {
    return this.http.post<PersonaForm>(`${this.baseUrl}/persona/register`, {
      ...persona,
      id: undefined,
    });
  }
  actualizar(persona: PersonaForm): Observable<PersonaForm> {
    // TODO: sugerir que acepte el id
    return this.http.put<PersonaForm>(`${this.baseUrl}/persona/${persona.id}`, {
      ...persona,
      id: undefined,
    });
  }
}
