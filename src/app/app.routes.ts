import { Routes } from '@angular/router';
import { BoiteList } from './components/boite-list/boite-list';
import { BoiteForm } from './components/boite-form/boite-form';
import { UtilisateurList } from './components/utilisateur-list/utilisateur-list';
import { UtilisateurForm } from './components/utilisateur-form/utilisateur-form';
import { ReservationList } from './components/reservation-list/reservation-list';
import { ReservationForm } from './components/reservation-form/reservation-form';
import { Login } from './components/login/login';
import { Carte } from './components/carte/carte';

export const routes: Routes = [
  { path: '', redirectTo: 'boites', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'carte', component: Carte },
  { path: 'boites', component: BoiteList },
  { path: 'boites/nouveau', component: BoiteForm },
  { path: 'boites/modifier/:id', component: BoiteForm },
  { path: 'reservations', component: ReservationList },
  { path: 'reservations/nouveau', component: ReservationForm },
  { path: 'reservations/modifier/:id', component: ReservationForm }
];
