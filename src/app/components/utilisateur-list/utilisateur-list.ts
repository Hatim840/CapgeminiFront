import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { UtilisateurService } from '../../services/utilisateur.service';

@Component({
  selector: 'app-utilisateur-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './utilisateur-list.html',
  styleUrl: './utilisateur-list.css',
})
export class UtilisateurList implements OnInit {
  private utilisateurService = inject(UtilisateurService);

  displayedColumns: string[] = ['nom', 'prenom', 'mail', 'username', 'actions'];

  dataSource = new MatTableDataSource<any>([]);

  // Statistiques
  totalUtilisateurs = 0;
  comptesConfigures = 0;
  emailsRenseignes = 0;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    this.chargerUtilisateurs();
  }

  private chargerUtilisateurs(): void {
    this.utilisateurService.getAll().subscribe((utilisateurs) => {
      this.dataSource.data = utilisateurs;

      this.totalUtilisateurs = utilisateurs.length;

      this.comptesConfigures = utilisateurs.filter(
        (utilisateur) => !!utilisateur.username?.trim(),
      ).length;

      this.emailsRenseignes = utilisateurs.filter(
        (utilisateur) => !!utilisateur.mail?.trim(),
      ).length;

      if (this.paginator) {
        this.dataSource.paginator = this.paginator;
      }
    });
  }

  supprimer(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) {
      this.utilisateurService.delete(id).subscribe({
        next: () => this.chargerUtilisateurs(),
        error: (erreur) => {
          console.error('Erreur lors de la suppression :', erreur);
          alert('La suppression a échoué.');
        },
      });
    }
  }
}
