import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { BoiteService } from '../../services/boite.service';
import { CoordonneesService } from '../../services/coordonnees.service';

@Component({
  selector: 'app-boite-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './boite-form.html'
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
    longitude: ['', Validators.required]
  });

  ngOnInit(): void{
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) {return;}
    this.boiteId = Number(idParam);
    this.chargerBoite(this.boiteId);
  }
  enregistrer(): void{
    if (this.form.invalid) return;
    const val = this.form.value;
    const boiteCharge = { nom:val.nom!, description: val.description || '', quantite: Number(val.quantite) };

    if (this.boiteId){
      this.boiteService.update(this.boiteId, boiteCharge).subscribe(() => {
        const boiteCharge = { latitude: String(val.latitude), longitude: String(val.longitude), boiteId: this.boiteId };
        const req = this.coordId
          ? this.coordService.update(this.coordId, boiteCharge)
          : this.coordService.create(coordPayload);
        req.subscribe(()=> this.router.navigate(['/boites']));});
    }else{
      this.boiteService.create(boiteCharge).subscribe(created => {
        this.coordService.create({
          latitude: String(val.latitude),
          longitude: String(val.longitude),
          boiteId: created.id
        }).subscribe(() =>this.router.navigate(['/boites']));
      });
    }
  }
}
