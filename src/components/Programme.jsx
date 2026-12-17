import Donnee_des_activites from "../data/activites";

export default function Programme() {
  const creneaux = ["08h30", "10h30", "14h00"];

  const trouverActivite = (jourCible, creneauCible) => {
    const act = Donnee_des_activites.find(
      ({ jour, creneau }) => jour === jourCible && creneau === creneauCible
    );
    return act ? `${act.titre} (${act.salle})` : "";
  };

  return (
    <section id="programme">
      <h2>Programme</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Créneau</th>
            <th>Jour 1 : 18 mars</th>
            <th>Jour 2 : 19 mars</th>
          </tr>
        </thead>
        <tbody>
          {creneaux.map((creneau) => (
            <tr key={creneau}>
              <td>{creneau}</td>
              <td>{trouverActivite(1, creneau)}</td>
              <td>{trouverActivite(2, creneau)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
