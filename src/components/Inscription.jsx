import Donnee_des_activites from "../data/activites";

export default function Inscription() {
  return (
    <section id="inscription">
      <h2>Inscription</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <div style={{ marginBottom: "8px" }}>
          <input type="text" placeholder="Nom complet" required />
        </div>
        <div style={{ marginBottom: "8px" }}>
          <input type="email" placeholder="Email" required />
        </div>
        <div style={{ marginBottom: "8px" }}>
          <select>
            {Donnee_des_activites.map(({ id, titre }) => (
              <option key={id} value={id}>{titre}</option>
            ))}
          </select>
        </div>
        <button type="submit">S'inscrire</button>
      </form>
    </section>
  );
}
