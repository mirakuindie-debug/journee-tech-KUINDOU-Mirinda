##  Nom: KUINDOU NDJATA LORIE Mirinda


**  Arbre des composants :**
      journee-tech-MIRANDA/   
         src/
            components/
                     ActiviteUne.jsx
                     ChiffresCles.jsx
                     Footer.jsx
                     Header.jsx
                     InfosPratiques.jsx
                     Inscription.jsx
                     Programme.jsx
                     Menu.jsx



## Correction du composant InfosPratiques

Voici la liste des 7 erreurs identifiées dans le composant d'origine et leurs corrections en JSX/React :

1. **Nom du composant en snake_case (infos_pratique) :**
   * *Erreur :* React exige que les composants commencent par une majuscule pour les distinguer des balises HTML classiques.
   * *Correction :* Renommage en PascalCase :InfosPratique.

2. **Absence d'exportation (export default) :**
   *Erreur :* La fonction n'était pas exportée, il était donc impossible de l'importer dans App.jsx.
   *Correction :* Ajout de export default devant function InfosPratiques().

3. **Éléments adjacents sans parent unique dans le return :**
   *Erreur :*un composant ne peut pas retourner plusieurs balises frères (<h2>, <p>, <img>, etc.) sans un conteneur parent unique.
   *Correction :*  <section id="infos">...</section>.

4. **Utilisation de l'attribut HTML class au lieu de className :**
   *Erreur :* class est un mot-clé réservé en JavaScript.
   *Correction :* Remplacement de class="lieu" par className="lieu".

5. **Balise <img ...> non fermée et sans  alt :**
   *Erreur :*  toutes les balises auto-fermantes doivent se terminer par /> (et alt est requis pour l'accessibilité).
   *Correction :*  <img src="/favicon.svg" alt="Logo ISTILE" />.

6. **Utilisation de l'attribut HTML for au lieu de htmlFor :**
   *Erreur :* for est un mot-clé réservé en JavaScript (boucle for).
   *Correction :* Remplacement de for="question" par htmlFor="question".

7. **Balise <input ...> non fermée :**
   *Erreur :*  la balise <input> doit être auto-fermée.
   *Correction :* Ajout du slash final : <input id="question" type="text" />.


git init
git branch -M main


git add index.html package.json src/main.jsx src/data/
git commit -m "feat: ajout des donnees d'activites et fonctions de calcul"


git add src/components/ src/App.jsx
git commit -m "feat: creation des composants React et correction de InfosPratiques"


git add src/App.css README.md
git commit -m "style: mise en page responsive mobile-first et documentation README"



git log --oneline



git remote add https://github.com/mirakuindie-debug/journee-tech-KUINDOU-Mirinda.git
git branch -M main
git push -u origin main
