// Contrôles de la recherche tolérante (src/js/modules/texte.js) sur les vrais produits : npm test
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { correspond, normaliser } from '../js/modules/texte.js';

const produits = JSON.parse(fs.readFileSync(new URL('../donnees/produits.json', import.meta.url), 'utf8'));
const index = produits.map((p) => ({ nom: p.nom, texte: normaliser(`${p.nom} ${p.coloris} ${p.matiere}`) }));
const chercher = (requete) => index.filter((p) => correspond(requete, p.texte)).map((p) => p.nom);

test('début de mot, sans accents ni majuscules', () => {
  assert.equal(chercher('robe').length, 9);
  assert.ok(chercher('robe').every((n) => n.startsWith('Robe')), '« robe » ne doit pas trouver « rose »');
  assert.deepEqual(chercher('ÉCRU'), chercher('ecru'));
  assert.equal(chercher('').length, produits.length);
});

test('une faute tolérée à partir de 5 lettres', () => {
  assert.equal(chercher('robbe').length, 9);
  assert.deepEqual(chercher('marinere'), ['Marinière Cigale']);
  assert.deepEqual(chercher('calanqe'), ['Robe Calanque']);
  assert.equal(chercher('zzzz').length, 0);
});
