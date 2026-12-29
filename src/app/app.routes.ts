import { Routes } from '@angular/router';
import { BoiteList } from './components/boite-list/boite-list';
import { BoiteForm } from './components/boite-form/boite-form';
import { UtilisateurList } from './components/utilisateur-list/utilisateur-list';
import { UtilisateurForm } from './components/utilisateur-form/utilisateur-form';
import { ReservationList } from './components/reservation-list/reservation-list';
import { ReservationForm } from './components/reservation-form/reservation-form';

export const routes: Routes = [
  {
    path: 'boites',
    component: BoiteList,
  },
  {
    path: 'boites/nouveau',
    component: BoiteForm,
  },
  {
    path: 'boites/modifier/:id',
    component: BoiteForm,
  },
  {
    path: 'utilisateurs',
    component: UtilisateurList,
  },
  {
    path: 'utilisateurs/nouveau',
    component: UtilisateurForm,
  },
  {
    path: 'utilisateurs/modifier/:id',
    component: UtilisateurForm,
  },
  {
    path: 'reservations',
    component: ReservationList,
  },
  { path: 'reservations/nouveau', component: ReservationForm },
  { path: 'reservations/modifier/:id', component: ReservationForm },
  { path: '', redirectTo: 'boites', pathMatch: 'full' },
];
