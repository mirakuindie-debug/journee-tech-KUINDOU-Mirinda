import Donnee_des_activites from "./activites";

export const afficherActivite = ({ id, titre, type, jour, creneau, salle, places, inscrits }) => 
  `[${id}] ${titre}
    type: ${type}
    jour: ${jour}
    creneau: ${creneau}
    salle: ${salle}
    places: ${places}
    Inscrits: ${inscrits}`;

//Nombre d'activités
export function activites(liste = Donnee_des_activites) {
  return liste.reduce((acc) => acc + 1, 0);
}

//Total des places
export function place(liste = Donnee_des_activites) {
  return liste.reduce((acc, { places }) => acc + places, 0);
}

//Places restantes
export function place_restantes(liste = Donnee_des_activites) {
  return liste.reduce((acc, { places, inscrits }) => acc + (places - inscrits), 0);
}

//Activités complètes
export function activites_completes(liste = Donnee_des_activites) {
  return liste.filter(({ places, inscrits }) => inscrits >= places).length;
}

//Taux de remplissage avec reduce
export function taux_remplissage(liste = Donnee_des_activites) {
  const totalInscrits = liste.reduce((acc, { inscrits }) => acc + inscrits, 0);
  const totalPlaces = place(liste);
  return Math.round((totalInscrits / totalPlaces) * 100);
}

//Activité à la une
export function activite_a_la_une(liste = Donnee_des_activites) {
  return liste.reduce((une, actuelle) => 
    actuelle.inscrits > une.inscrits ? actuelle : une
  );
}
