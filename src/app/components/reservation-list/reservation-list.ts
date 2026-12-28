import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { ReservationService } from '../../services/reservation.service';

@Component({
  selector: 'app-reservation-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './reservation-list.html',
})
export class ReservationList implements OnInit {
  private reservationService = inject(ReservationService);

  displayedColumns: string[] = [
    'utilisateurId',
    'boiteId',
    'reservationVal',
    'dateDebut',
    'dateFin',
    'actions',
  ];

  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    this.chargerReservations();
  }

  private chargerReservations(): void {
    this.reservationService.getAll().subscribe((reservations) => {
      this.dataSource.data = reservations;

      if (this.paginator) {
        this.dataSource.paginator = this.paginator;
      }
    });
  }

  supprimer(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cette réservation ?')) {
      this.reservationService.delete(id).subscribe({
        next: () => this.chargerReservations(),
        error: (erreur) => {
          console.error('Erreur lors de la suppression :', erreur);
          alert('La suppression a échoué.');
        },
      });
    }
  }
}
