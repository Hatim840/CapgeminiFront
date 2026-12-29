import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';

import { BoiteService } from '../../services/boite.service';
import { CoordonneesService } from '../../services/coordonnees.service';

@Component({
  selector: 'app-boite-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
  ],
  templateUrl: './boite-form.html',
  styleUrl: './boite-form.css',
})
export class BoiteForm implements OnInit {
  private fb = inject(FormBuilder);
  private boiteService = inject(BoiteService);
  private coordService = inject(CoordonneesService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  boiteId?: number;
  coordId?: number;

  form = this.fb.group({
    nom: ['', Validators.required],
    description: [''],
    quantite: [1, [Validators.required, Validators.min(0)]],
    latitude: ['', Validators.required],
    longitude: ['', Validators.required],
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (!idParam) {
      return;
    }

    this.boiteId = Number(idParam);
    this.chargerBoite(this.boiteId);
  }

  chargerBoite(id: number): void {
    this.boiteService.getById(id).subscribe((boite) => {
      this.form.patchValue({
        nom: boite.nom,
        description: boite.description ?? '',
        quantite: boite.quantite,
      });
    });

    this.coordService.getByBoiteId(id).subscribe((coordonnees) => {
      if (coordonnees.length > 0) {
        const coord = coordonnees[0];

        this.coordId = coord.id;

        this.form.patchValue({
          latitude: String(coord.latitude),
          longitude: String(coord.longitude),
        });
      }
    });
  }

  enregistrer(): void {
    if (this.form.invalid) {
      return;
    }

    const val = this.form.getRawValue();

    const boiteCharge = {
      nom: val.nom!,
      description: val.description || '',
      quantite: Number(val.quantite),
    };

    if (this.boiteId !== undefined) {
      const id = this.boiteId;

      this.boiteService.update(id, boiteCharge).subscribe(() => {
        if (this.coordId === undefined) {
          this.router.navigate(['/boites']);
          return;
        }

        const coordPayload = {
          latitude: String(val.latitude),
          longitude: String(val.longitude),
          boiteId: id,
        };

        this.coordService
          .update(this.coordId, coordPayload)
          .subscribe(() => this.router.navigate(['/boites']));
      });
    } else {
      this.boiteService.create(boiteCharge).subscribe((created) => {
        if (created.id === undefined) {
          return;
        }

        const coordPayload = {
          latitude: String(val.latitude),
          longitude: String(val.longitude),
          boiteId: created.id,
        };

        this.coordService.create(coordPayload).subscribe(() => this.router.navigate(['/boites']));
      });
    }
  }
}
