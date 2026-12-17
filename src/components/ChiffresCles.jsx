import Donnee_des_activites from "../data/activites";
import { activites, place, place_restantes, activites_completes, taux_remplissage } from "../data/stats";

export default function ChiffresCles() {
  return (
    <section id="chiffres">
      <h2>Chiffres clés</h2>
      <div className="chiffres-grille">
        <div className="chiffre-carte">
          <span className="chiffre-nombre">{activites(Donnee_des_activites)}</span>
          <span>activités</span>
        </div>
        <div className="chiffre-carte">
          <span className="chiffre-nombre">{place(Donnee_des_activites)}</span>
          <span>places</span>
        </div>
        <div className="chiffre-carte">
          <span className="chiffre-nombre">{place_restantes(Donnee_des_activites)}</span>
          <span>places restantes</span>
        </div>
        <div className="chiffre-carte">
          <span className="chiffre-nombre">{activites_completes(Donnee_des_activites)}</span>
          <span>activités complètes</span>
        </div>
        <div className="chiffre-carte">
          <span className="chiffre-nombre">{taux_remplissage(Donnee_des_activites)}%</span>
          <span>de remplissage</span>
        </div>
      </div>
    </section>
  );
}
