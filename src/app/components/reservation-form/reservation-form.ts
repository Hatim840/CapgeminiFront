import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { ReservationService } from '../../services/reservation.service';
import { BoiteService } from '../../services/boite.service';
import { UtilisateurService } from '../../services/utilisateur.service';

import { Reservation } from '../../models/reservation.model';
import { Boite } from '../../models/boite.model';
import { Utilisateur } from '../../models/utilisateur.model';

@Component({
  selector: 'app-reservation-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './reservation-form.html',
})
export class ReservationForm implements OnInit {
  private reservationService = inject(ReservationService);
  private boiteService = inject(BoiteService);
  private utilisateurService = inject(UtilisateurService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  reservationId?: number;

  reservation: Reservation = {
    utilisateurId: 0,
    boiteId: 0,
    reservationVal: 1,
    dateDebut: '',
    dateFin: '',
  };

  boites: Boite[] = [];
  utilisateurs: Utilisateur[] = [];

  ngOnInit(): void {
    this.boiteService.getAll().subscribe((data) => (this.boites = data));
    this.utilisateurService.getAll().subscribe((data) => (this.utilisateurs = data));

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.reservationId = Number(id);

      this.reservationService.getById(this.reservationId).subscribe((data) => {
        this.reservation = {
          ...data,
          dateDebut: data.dateDebut.substring(0, 16),
          dateFin: data.dateFin.substring(0, 16),
        };
      });
    }
  }

  enregistrer(): void {
    const requete = this.reservationId
      ? this.reservationService.update(this.reservationId, this.reservation)
      : this.reservationService.create(this.reservation);

    requete.subscribe({
      next: () => this.router.navigate(['/reservations']),
      error: (erreur) => {
        console.error('Erreur réservation :', erreur);
        alert(erreur.error?.message || 'Une erreur est survenue.');
      },
    });
  }
}
