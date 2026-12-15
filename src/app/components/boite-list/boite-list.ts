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
  imports: [CommonModule, RouterModule, MatTableModule, MatPaginatorModule, MatButtonModule, MatIconModule],
  templateUrl: './boite-list.html',
  styleUrl: './boite-list.css'
})
export class BoiteList implements OnInit {
  private boiteService = inject(BoiteService);
  private coordService = inject(CoordonneesService);

  displayedColumns: string[] = ['nom', 'description', 'quantite', 'pointGeo', 'actions'];
  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {this.chargerDonnees();}

  private chargerDonnees(): void {
    forkJoin({
      boites: this.boiteService.getAll(),
      coordonnees: this.coordonneesService.getAll(),
    }).subscribe(({ boites, coordonnees }) => {
      this.dataSource.data = boites.map((boite) => ({ ...boite, pointGeo: this.formaterPointGeo(coordonnees, boite.id), }));
    });
  }
  supprimer(id: number): void {
    if (confirm('supprimer cette boite à livre ?')) {this.boiteService.delete(id).subscribe(() => this.chargerDonnees());}
  }
}
