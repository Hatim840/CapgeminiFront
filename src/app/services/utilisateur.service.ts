import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Utilisateur } from '../models/utilisateur.model';

export type NouvelUtilisateur = Omit<Utilisateur, 'id'> & {
  password: string;
};

@Injectable({ providedIn: 'root' })
export class UtilisateurService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/utilisateurs';

  getAll(): Observable<Utilisateur[]> {
    return this.http.get<Utilisateur[]>(this.apiUrl);
  }

  getById(id: number): Observable<Utilisateur> {
    return this.http.get<Utilisateur>(this.urlDe(id));
  }

  create(utilisateur: NouvelUtilisateur): Observable<Utilisateur> {
    return this.http.post<Utilisateur>(this.apiUrl, utilisateur);
  }

  update(
    id: number,
    utilisateur: Omit<Utilisateur, 'id'>
  ): Observable<Utilisateur> {
    return this.http.put<Utilisateur>(this.urlDe(id), utilisateur);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(this.urlDe(id));
  }

  private urlDe(id: number): string {
    return `${this.apiUrl}/${id}`;
  }
}
