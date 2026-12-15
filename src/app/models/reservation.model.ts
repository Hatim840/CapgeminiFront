export interface Reservation {
  id?: number;
  utilisateurId: number;
  boiteId: number;
  reservationVal: number;
  dateDebut: string;
  dateFin: string;
}
