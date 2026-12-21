// Guide des tailles, adapté au type de produit. Mesures indicatives : données de démonstration.

const VETEMENTS = {
  titre: 'Vêtements',
  colonnes: ['Taille', 'Équivalent FR', 'Tour de poitrine', 'Tour de taille', 'Tour de hanches'],
  lignes: [
    ['XS', '34', '80 cm', '62 cm', '88 cm'],
    ['S', '36', '84 cm', '66 cm', '92 cm'],
    ['M', '38', '88 cm', '70 cm', '96 cm'],
    ['L', '40', '94 cm', '76 cm', '102 cm'],
    ['XL', '42', '100 cm', '82 cm', '108 cm'],
  ],
  conseil: 'Entre deux tailles, prenez la plus grande pour les coupes ajustées, la plus petite pour les coupes amples.',
};
const MAILLOTS = {
  titre: 'Maillots de bain',
  colonnes: ['Taille', 'Correspondance', 'Tour de poitrine', 'Tour de hanches'],
  lignes: [
    ['34', 'XS', '80 cm', '88 cm'],
    ['36', 'S', '84 cm', '92 cm'],
    ['38', 'M', '88 cm', '96 cm'],
    ['40', 'L', '94 cm', '102 cm'],
    ['42', 'XL', '100 cm', '108 cm'],
  ],
  conseil: 'Un maillot doit être ajusté sans comprimer : entre deux tailles, choisissez la plus grande.',
};
const POINTURES = {
  titre: 'Pointures',
  colonnes: ['Pointure FR', 'Longueur du pied'],
  lignes: [
    ['36', '22,8 cm'],
    ['37', '23,5 cm'],
    ['38', '24,1 cm'],
    ['39', '24,8 cm'],
    ['40', '25,5 cm'],
    ['41', '26,1 cm'],
  ],
  conseil: 'Mesurez votre pied en fin de journée, talon contre un mur. Pied large : prenez la pointure au-dessus.',
};
const MESURES = {
  'Tour de poitrine': 'à l’endroit le plus fort, mètre bien horizontal.',
  'Tour de taille': 'au creux de la taille, sans serrer.',
  'Tour de hanches': 'à l’endroit le plus large du bassin.',
  'Longueur du pied': 'du talon au bout du plus long orteil.',
};

export function tableauTailles(p) {
  if (p.tailles[0] === 'Taille unique') return null;
  return p.categorie === 'maillots-de-bain' ? MAILLOTS : p.categorie === 'accessoires' ? POINTURES : VETEMENTS;
}

/** Contenu de la fenêtre « Guide des tailles » d'une fiche (null pour les pièces en taille unique). */
export function guideTailles(p) {
  const t = tableauTailles(p);
  if (!t) return null;
  const mesures = t.colonnes.filter((c) => MESURES[c]);
  return `          <p class="guide__demo">Mesures indicatives, données de démonstration.</p>
          <div class="guide__tableau" tabindex="0" role="region" aria-label="Tableau des tailles, défilable">
            <table class="size-table">
              <caption>${t.titre} : correspondances et mesures du corps</caption>
              <thead><tr>${t.colonnes.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>
              <tbody>
${t.lignes.map(([premier, ...reste]) => `                <tr><th scope="row">${premier}</th>${reste.map((v) => `<td>${v}</td>`).join('')}</tr>`).join('\n')}
              </tbody>
            </table>
          </div>
          <h3 class="guide__sous-titre">Comment vous mesurer</h3>
          <ul class="guide__mesures">
${mesures.map((m) => `            <li><strong>${m}</strong> : ${MESURES[m]}</li>`).join('\n')}
          </ul>
          <p class="guide__conseil">${t.conseil}</p>`;
}
