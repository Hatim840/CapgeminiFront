import { AfterViewInit, Component, inject } from '@angular/core';
import * as L from 'leaflet';
import { forkJoin } from 'rxjs';
import { Boite } from '../../models/boite.model';
import { Coordonnees } from '../../models/coordonnees.model';
import { BoiteService } from '../../services/boite.service';
import { CoordonneesService } from '../../services/coordonnees.service';

const CENTRE_INITIAL: L.LatLngTuple = [47.3941, 0.6848];
const ZOOM_INITIAL = 13

@Component({
  selector: 'app-carte',
  imports: [],
  templateUrl: './carte.html',
  styleUrl: './carte.css',
})
export class Carte implements AfterViewInit {
  private readonly boiteService = inject(BoiteService);
  private readonly coordonneesService = inject(CoordonneesService);
  private map!: L.Map;

  ngAfterViewInit(): void {
    this.initialiserCarte();
    this.chargerMarqueurs();
  }

  private initialiserCarte(): void {
    this.map = L.map('map').setView(CENTRE_INITIAL, ZOOM_INITIAL);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(this.map);
  }

  private chargerMarqueurs(): void {
    forkJoin({
      boites: this.boiteService.getAll(),
      coordonnees: this.coordonneesService.getAll(),
    }).subscribe(({ boites, coordonnees }) => {
      boites.forEach((boite) => this.ajouterMarqueur(boite, coordonnees));
    });
  }

  private ajouterMarqueur(boite: Boite, coordonnees: Coordonnees[]): void {
    const point = coordonnees.find((c) => c.boiteId === boite.id);
    if (!point) {
      return;
    }

    const latitude = parseFloat(point.latitude);
    const longitude = parseFloat(point.longitude);
    if (isNaN(latitude) || isNaN(longitude)) {return;}

    L.marker([latitude, longitude])
      .addTo(this.map)
      .bindPopup(this.creerPopup(boite));
  }

  private creerPopup(boite: Boite): string {
    return `<b>${boite.nom}</b><br>${boite.description || ''}<br>Quantité : ${boite.quantite}`;
  }
}
