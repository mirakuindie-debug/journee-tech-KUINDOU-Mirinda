import Donnee_des_activites from "../data/activites"
import { activite_a_la_une } from "../data/stats"

export default function ActiviteUne() {
  const { titre, type, jour, creneau, salle, places, inscrits } = activite_a_la_une(Donnee_des_activites);

  return (
    <section id="une">
      <h2><strong>Activité à la une</strong></h2>
      <p>
        <strong>{titre}</strong><br />
        {type} , jour {jour} à {creneau} , {salle}<br />
        {inscrits} inscrits sur {places} places<br />
        {inscrits >= places && <strong>complet</strong>}
      </p>
    </section>
  );
}
