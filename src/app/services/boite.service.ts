import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Boite } from '../models/boite.model';

export type NouvelleBoite = Omit<Boite, 'id'>;

@Injectable({ providedIn: 'root' })
export class BoiteService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/boites';

  getAll(): Observable<Boite[]> {
    return this.http.get<Boite[]>(this.apiUrl);
  }

  getById(id: number): Observable<Boite> {
    return this.http.get<Boite>(this.urlDe(id));
  }

  create(boite: NouvelleBoite): Observable<Boite> {
    return this.http.post<Boite>(this.apiUrl, boite);
  }

  update(id: number, boite: NouvelleBoite): Observable<Boite> {
    return this.http.put<Boite>(this.urlDe(id), boite);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(this.urlDe(id));
  }

  private urlDe(id: number): string {
    return `${this.apiUrl}/${id}`;
  }
}
