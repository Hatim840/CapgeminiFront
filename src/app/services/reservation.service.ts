import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Reservation } from '../models/reservation.model';

export type NouvelleReservation = Omit<Reservation, 'id'>;

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/reservations';

  getAll(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(this.apiUrl);
  }

  getById(id: number): Observable<Reservation> {
    return this.http.get<Reservation>(this.urlDe(id));
  }

  getByUtilisateurId(utilisateurId: number): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.apiUrl}/utilisateur/${utilisateurId}`);
  }

  create(reservation: NouvelleReservation): Observable<Reservation> {
    return this.http.post<Reservation>(this.apiUrl, reservation);
  }

  update(id: number, reservation: NouvelleReservation): Observable<Reservation> {
    return this.http.put<Reservation>(this.urlDe(id), reservation);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(this.urlDe(id));
  }

  private urlDe(id: number): string {
    return `${this.apiUrl}/${id}`;
  }
}
