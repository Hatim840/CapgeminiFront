import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Coordonnees } from '../models/coordonnees.model';

export type NouvellesCoordonnees = Omit<Coordonnees, 'id'>;

@Injectable({ providedIn: 'root' })
export class CoordonneesService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/coordonnees';

  getAll(): Observable<Coordonnees[]> {
    return this.http.get<Coordonnees[]>(this.apiUrl);
  }

  getByBoiteId(boiteId: number): Observable<Coordonnees[]> {
    return this.http.get<Coordonnees[]>(`${this.apiUrl}/boite/${boiteId}`);
  }

  create(coordonnees: NouvellesCoordonnees): Observable<Coordonnees> {
    return this.http.post<Coordonnees>(this.apiUrl, coordonnees);
  }

  update(id: number, coordonnees: NouvellesCoordonnees): Observable<Coordonnees> {
    return this.http.put<Coordonnees>(this.urlDe(id), coordonnees);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(this.urlDe(id));
  }

  private urlDe(id: number): string {
    return `${this.apiUrl}/${id}`;
  }
}
