import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { UtilisateurService } from '../../services/utilisateur.service';
import { Utilisateur } from '../../models/utilisateur.model';
const CLE_UTILISATEUR = 'user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
  ],
  templateUrl: './login.html',
})
export class Login {
  private fb = inject(FormBuilder);
  private utilisateurService = inject(UtilisateurService);
  private router = inject(Router);

  erreur = '';

  form = this.fb.nonNullable.group({
    mail: ['', [Validators.required, Validators.email]],
  });

  seConnecter(): void {
    if (this.form.invalid) {return;}

    const { mail } = this.form.getRawValue();

    this.utilisateurService.getAll().subscribe((utilisateurs) => {
      const utilisateur = this.trouverUtilisateur(utilisateurs, mail);

      if (!utilisateur) {
        this.erreur = 'Email ou mot de passe incorrect.';
        return;
      }

      localStorage.setItem(CLE_UTILISATEUR, JSON.stringify(utilisateur));
      this.router.navigate(['/carte']);
    });
  }

  private trouverUtilisateur(
    utilisateurs: Utilisateur[],
    mail: string,
  ): Utilisateur | undefined {
    return utilisateurs.find((u) => u.mail === mail);
  }
}
