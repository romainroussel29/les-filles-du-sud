// Génère toutes les pages HTML et le sitemap de public/ à partir de src/donnees, src/pages et src/gabarits.
// Usage : node src/build/generer.mjs [dossier de sortie, public par défaut]
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { SITE, img, urlProduit, miseEnPage, carteProduit } from '../gabarits/commun.mjs';
import { ficheProduit } from '../gabarits/fiche-produit.mjs';
import { listeProduits } from '../gabarits/liste-produits.mjs';

const RACINE = path.resolve(import.meta.dirname, '../..');
const SORTIE = path.resolve(process.argv[2] || path.join(RACINE, 'public'));
const lireJson = (f) => JSON.parse(fs.readFileSync(path.join(RACINE, f), 'utf8'));

const produits = lireJson('src/donnees/produits.json');
const { listes, categories } = lireJson('src/donnees/categories.json');
const pagesUniques = lireJson('src/pages/pages.json');

// Contrôles de cohérence des données avant toute écriture
const ids = new Set();
for (const p of produits) {
  if (ids.has(p.id)) throw new Error(`Identifiant produit en double : ${p.id}`);
  ids.add(p.id);
  if (!categories.some((c) => c.slug === p.categorie)) throw new Error(`Catégorie inconnue pour ${p.slug} : ${p.categorie}`);
  if (!(p.prix > 0) || !p.tailles?.length) throw new Error(`Prix ou tailles manquants pour ${p.slug}`);
  if (!fs.existsSync(path.join(RACINE, 'public', img(p.slug, 896)))) throw new Error(`Image manquante : ${img(p.slug, 896)}`);
}

// Version des fichiers CSS et JS (empreinte du contenu) pour forcer la mise à jour du cache
const empreinte = (f) => crypto.createHash('md5').update(fs.readFileSync(path.join(RACINE, 'public/assets', f))).digest('hex').slice(0, 8);
const ctx = { produits, categories, versions: { css: empreinte('css/style.min.css'), js: empreinte('js/main.min.js') } };

// Balises utilisables dans src/pages/*.html :
//   {{cartes:h3:robe-calanque,blouse-mistral}} cartes produits ({{cartes:h2:*}} : tous les produits)
//   {{nombre:robes}} nombre de pièces d'une catégorie ({{nombre:nouveautes}}, {{nombre:tous}})
function balises(html, page) {
  return html
    .replace(/\{\{cartes:(h[2-4]):([^}]+)\}\}/g, (_, titre, liste) => {
      const choisis = liste === '*' ? produits : liste.split(',').map((slug) => produits.find((p) => p.slug === slug.trim()) ?? erreur(`Produit inconnu « ${slug} » dans src/pages/${page}.html`));
      return choisis.map((p) => carteProduit(p, ctx, titre)).join('\n');
    })
    .replace(/\{\{nombre:([a-z-]+)\}\}/g, (_, cle) => {
      const n = cle === 'tous' ? produits.length : cle === 'nouveautes' ? produits.filter((p) => p.nouveau).length : produits.filter((p) => p.categorie === cle).length;
      if (!n) erreur(`Catégorie inconnue « ${cle} » dans src/pages/${page}.html`);
      return String(n);
    });
}
function erreur(message) {
  throw new Error(message);
}

const pages = []; // [url, html, imageSitemap]
for (const [nom, meta] of Object.entries(pagesUniques)) {
  const url = meta.fichier === 'index.html' ? '/' : '/' + meta.fichier.replace(/index\.html$/, '');
  const contenu = balises(fs.readFileSync(path.join(RACINE, 'src/pages', nom + '.html'), 'utf8'), nom);
  pages.push({ nom, url, fichier: meta.fichier, html: miseEnPage({ ...meta, url }, contenu, ctx), image: meta.prechargerImage?.href, indexable: meta.robots.startsWith('index') });
}
const listesAGenerer = [
  { url: '/boutique/', nomFil: 'Boutique', ...listes.boutique, produits },
  { url: '/boutique/nouveautes/', nomFil: 'Nouveautés', ...listes.nouveautes, produits: produits.filter((p) => p.nouveau) },
  ...categories.map((c) => ({ url: `/boutique/${c.slug}/`, nomFil: c.nom, h1: c.nom, ...c, produits: produits.filter((p) => p.categorie === c.slug) })),
];
for (const l of listesAGenerer) pages.push({ url: l.url, html: listeProduits(l, ctx), indexable: true });
for (const p of produits) pages.push({ url: urlProduit(p), html: ficheProduit(p, ctx), image: img(p.slug, 896), indexable: true });

for (const p of pages) {
  const fichier = path.join(SORTIE, p.fichier || p.url.slice(1) + 'index.html');
  fs.mkdirSync(path.dirname(fichier), { recursive: true });
  fs.writeFileSync(fichier, p.html);
}

// Sitemap : accueil, listes, produits, puis pages institutionnelles
const ordre = (p) => (p.url === '/' ? 0 : p.url.startsWith('/boutique/') ? 1 : 2);
const aujourdhui = new Date().toISOString().slice(0, 10);
const urls = pages
  .filter((p) => p.indexable)
  .sort((a, b) => ordre(a) - ordre(b))
  .map(
    (p) => `  <url>
    <loc>${SITE}${p.url}</loc>
    <lastmod>${aujourdhui}</lastmod>
${p.image ? `    <image:image><image:loc>${SITE}${p.image}</image:loc></image:image>\n` : ''}  </url>`,
  );
fs.writeFileSync(
  path.join(SORTIE, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`,
);
// Index de la recherche de l'en-tête (chargé à la première ouverture) : seulement des données publiques des fiches
const index = {
  categories: categories.map((c) => ({ nom: c.nom, url: `/boutique/${c.slug}/` })),
  produits: produits.map((p) => {
    const cat = categories.find((c) => c.slug === p.categorie).nom;
    return { nom: p.nom, url: urlProduit(p), prix: p.prix, image: img(p.slug, 480), detail: `${cat} · ${p.coloris}`, texte: `${p.nom} ${cat} ${p.coloris} ${p.matiere}` };
  }),
};
fs.mkdirSync(path.join(SORTIE, 'assets'), { recursive: true });
fs.writeFileSync(path.join(SORTIE, 'assets/recherche.json'), JSON.stringify(index));

console.log(`${pages.length} pages et sitemap (${urls.length} adresses) générés dans ${path.relative(RACINE, SORTIE) || '.'} · css ${ctx.versions.css} · js ${ctx.versions.js}`);
