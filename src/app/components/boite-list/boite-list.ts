import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { forkJoin } from 'rxjs';

import { BoiteService } from '../../services/boite.service';
import { CoordonneesService } from '../../services/coordonnees.service';

@Component({
  selector: 'app-boite-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './boite-list.html',
  styleUrl: './boite-list.css',
})
export class BoiteList implements OnInit {
  private boiteService = inject(BoiteService);
  private coordService = inject(CoordonneesService);

  displayedColumns: string[] = ['nom', 'description', 'quantite', 'pointGeo', 'actions'];

  dataSource = new MatTableDataSource<any>([]);

  // Statistiques du tableau
  totalBoites = 0;
  stockDisponible = 0;
  boitesGeolocalisees = 0;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    this.chargerDonnees();
  }

  private chargerDonnees(): void {
    forkJoin({
      boites: this.boiteService.getAll(),
      coordonnees: this.coordService.getAll(),
    }).subscribe(({ boites, coordonnees }) => {
      this.dataSource.data = boites.map((boite) => ({
        ...boite,
        pointGeo: this.formaterPointGeo(coordonnees, boite.id ?? 0),
      }));

      // Calcul des statistiques
      this.totalBoites = boites.length;

      this.stockDisponible = boites.reduce(
        (total, boite) => total + (Number(boite.quantite) || 0),
        0,
      );

      this.boitesGeolocalisees = coordonnees.filter((coord) =>
        boites.some((boite) => boite.id === coord.boiteId),
      ).length;

      if (this.paginator) {
        this.dataSource.paginator = this.paginator;
      }
    });
  }

  private formaterPointGeo(coordonnees: any[], boiteId: number): string {
    const coord = coordonnees.find((c) => c.boiteId === boiteId);

    if (!coord) {
      return 'Non renseigné';
    }

    return `${coord.latitude}, ${coord.longitude}`;
  }

  supprimer(id: number): void {
    if (confirm('Supprimer cette boîte à lire ?')) {
      this.boiteService.delete(id).subscribe({
        next: () => {
          alert('Boîte supprimée avec succès !');
          this.chargerDonnees();
        },
        error: (erreur) => {
          console.error('Erreur lors de la suppression :', erreur);
          alert('Erreur lors de la suppression. Vérifie le terminal.');
        },
      });
    }
  }
}
