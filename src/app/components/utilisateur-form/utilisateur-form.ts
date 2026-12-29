import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';

import { UtilisateurService } from '../../services/utilisateur.service';

@Component({
  selector: 'app-utilisateur-form',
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
  templateUrl: './utilisateur-form.html',
  styleUrl: './utilisateur-form.css',
})
export class UtilisateurForm implements OnInit {
  private fb = inject(FormBuilder);
  private utilisateurService = inject(UtilisateurService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  utilisateurId?: number;

  form = this.fb.group({
    nom: ['', Validators.required],
    prenom: ['', Validators.required],
    mail: ['', [Validators.required, Validators.email]],
    username: ['', Validators.required],
    password: [''],
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (!idParam) {
      this.form.get('password')?.setValidators(Validators.required);
      this.form.get('password')?.updateValueAndValidity();
      return;
    }

    this.utilisateurId = Number(idParam);

    this.utilisateurService.getById(this.utilisateurId).subscribe((utilisateur) => {
      this.form.patchValue({
        nom: utilisateur.nom,
        prenom: utilisateur.prenom,
        mail: utilisateur.mail,
        username: utilisateur.username,
      });
    });
  }

  enregistrer(): void {
    if (this.form.invalid) return;

    const val = this.form.getRawValue();

    if (this.utilisateurId !== undefined) {
      this.utilisateurService
        .update(this.utilisateurId, {
          nom: val.nom!,
          prenom: val.prenom!,
          mail: val.mail!,
          username: val.username!,
        })
        .subscribe(() => {
          this.router.navigate(['/utilisateurs']);
        });
    } else {
      this.utilisateurService
        .create({
          nom: val.nom!,
          prenom: val.prenom!,
          mail: val.mail!,
          username: val.username!,
          password: val.password!,
        })
        .subscribe(() => {
          this.router.navigate(['/utilisateurs']);
        });
    }
  }
}
