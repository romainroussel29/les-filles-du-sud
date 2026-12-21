// Vérifie les pages générées dans public/ : adresses conservées, liens, images, produits, SEO et points d'accroche JS.
// Usage : node src/build/verifier.mjs   (code de sortie 1 en cas d'erreur)
import fs from 'node:fs';
import path from 'node:path';

const RACINE = path.resolve(import.meta.dirname, '../..');
const PUB = path.join(RACINE, 'public');
const produits = JSON.parse(fs.readFileSync(path.join(RACINE, 'src/donnees/produits.json'), 'utf8'));
const aConserver = fs.readFileSync(path.join(import.meta.dirname, 'adresses-a-conserver.txt'), 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));

const erreurs = [];
const avert = [];
const fichierDe = (url) => path.join(PUB, url.endsWith('/') ? url + 'index.html' : url);
const existe = (url) => fs.existsSync(fichierDe(decodeURI(url.split(/[?#]/)[0])));

// 1. Toutes les adresses historiques existent toujours
for (const url of aConserver) if (!existe(url)) erreurs.push(`Adresse disparue : ${url}`);

const pages = fs.readdirSync(PUB, { recursive: true }).map((f) => f.replace(/\\/g, '/')).filter((f) => f.endsWith('.html'));
const titres = new Map();
const descriptions = new Map();
let liens = 0;
for (const f of pages) {
  const t = fs.readFileSync(path.join(PUB, f), 'utf8').replace(/<!--[\s\S]*?-->/g, ''); // les commentaires ne sont pas des liens
  const url = '/' + f.replace(/index\.html$/, '');
  const noindex = /<meta name="robots" content="noindex/.test(t);

  // 2. Liens internes et ressources (href, src, srcset)
  for (const [, cible] of t.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    liens++;
    if (!existe(cible)) erreurs.push(`${url} : lien ou ressource introuvable ${cible}`);
  }
  for (const [, ens] of t.matchAll(/srcset="([^"]*)"/g))
    for (const c of ens.split(',').map((s) => s.trim().split(' ')[0])) if (c.startsWith('/') && !existe(c)) erreurs.push(`${url} : image introuvable ${c}`);

  // 3. SEO : un seul h1, titre et description uniques, données structurées valides
  const h1 = (t.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) erreurs.push(`${url} : ${h1} balises h1`);
  const titre = (t.match(/<title>(.*?)<\/title>/) || [])[1];
  const desc = (t.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!titre || !desc) erreurs.push(`${url} : titre ou description absent`);
  if (!noindex) {
    if (titres.has(titre)) erreurs.push(`${url} : titre identique à ${titres.get(titre)}`);
    if (descriptions.has(desc)) erreurs.push(`${url} : description identique à ${descriptions.get(desc)}`);
    titres.set(titre, url);
    descriptions.set(desc, url);
    if (desc && (desc.length < 70 || desc.length > 170)) avert.push(`${url} : description de ${desc.length} caractères`);
    if (!t.includes(`<link rel="canonical" href="https://vibe-du-sud.fr${url}">`)) erreurs.push(`${url} : URL canonique absente ou incorrecte`);
  }
  for (const [, bloc] of t.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(bloc);
    } catch {
      erreurs.push(`${url} : données structurées invalides`);
    }
  }

  // 4. Points d'accroche indispensables au JavaScript
  for (const accroche of ['id="contenu"', 'data-cart-open', 'data-cart-count', 'id="panier"', 'data-newsletter'])
    if (!t.includes(accroche)) erreurs.push(`${url} : élément « ${accroche} » absent`);
  if (url.startsWith('/boutique/') && url.split('/').length === 4 && !t.includes('data-shop-grid')) erreurs.push(`${url} : grille de la boutique absente`);
}

// 5. Chaque produit : page, prix, tailles et données structurées conformes à la source
for (const p of produits) {
  const url = `/boutique/${p.categorie}/${p.slug}/`;
  if (!existe(url)) {
    erreurs.push(`Fiche absente : ${url}`);
    continue;
  }
  const t = fs.readFileSync(fichierDe(url), 'utf8');
  const form = (t.match(/<form[^>]*data-product-form[^>]*>/) || [''])[0];
  if (!form.includes(`data-price="${p.prix}"`)) erreurs.push(`${url} : prix du formulaire différent de la source`);
  if (!form.includes(`data-sizes="${p.tailles.join('|')}"`)) erreurs.push(`${url} : tailles du formulaire différentes de la source`);
  if (!t.includes(`"price": "${p.prix.toFixed(2)}"`)) erreurs.push(`${url} : prix des données structurées différent`);
  if (p.tailles[0] !== 'Taille unique')
    for (const taille of p.tailles) if (!t.includes(`value="${taille}"`)) erreurs.push(`${url} : taille ${taille} non proposée`);
}

// 6. Sitemap : toutes les pages indexables, rien d'autre
const sitemap = fs.readFileSync(path.join(PUB, 'sitemap.xml'), 'utf8');
const dansSitemap = [...sitemap.matchAll(/<loc>https:\/\/vibe-du-sud\.fr([^<]*)<\/loc>/g)].map((x) => x[1]);
for (const u of dansSitemap) if (!existe(u)) erreurs.push(`Sitemap : adresse introuvable ${u}`);
for (const u of titres.values()) if (!dansSitemap.includes(u)) erreurs.push(`Sitemap : page indexable absente ${u}`);

console.log(`${pages.length} pages · ${produits.length} produits · ${liens} liens et ressources vérifiés · ${dansSitemap.length} adresses dans le sitemap`);
for (const a of avert) console.log('  avertissement : ' + a);
if (erreurs.length) {
  console.error(`\n${erreurs.length} erreur(s) :\n  ` + erreurs.slice(0, 40).join('\n  '));
  process.exit(1);
}
console.log('Aucune erreur.');
