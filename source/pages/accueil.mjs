/* Accueil · « Entre pierre et peau ».
   Ouverture scindée (titre / photo du Kansa Wand, bande des cinq soins), le lieu et la fumée du Palo Santo,
   les cinq pierres (carte des soins), formules, Léa, une séance en trois temps, offrir, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { reserver, appeler, galet, branche, appelFinal, euros } from '../gabarits/sections.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'ouverture-kansa-1200.webp' };

/* Position des cinq pierres sur la photo pierres-dos (en % de l'image, 2:3). */
const PIERRES = [
  { x: 31.5, y: 41.6, l: 14.5, h: 7.6 },
  { x: 34.5, y: 48.6, l: 15, h: 7.4 },
  { x: 37.6, y: 55.6, l: 16.4, h: 8.2 },
  { x: 40.6, y: 64.1, l: 17.2, h: 8.2 },
  { x: 45, y: 73.1, l: 18, h: 8.6 },
];

export function formules(c, { id = 'formules', classe = '' } = {}) {
  const F = c.donnees.formules;
  const prix = (carte) => JSON.stringify(Object.fromEntries(F.modes.map((m) => [m.cle, String(carte.prix[m.cle])])));
  const unite = (carte) => JSON.stringify(Object.fromEntries(F.modes.map((m) => [m.cle, c.s('accueil.formules.seance', { prix: Math.round(carte.prix[m.cle] / carte.nombre) }) + ' · ' + c.s('accueil.formules.auLieu', { prix: m.unite * carte.nombre })])));
  const eco = (carte) => JSON.stringify(Object.fromEntries(F.modes.map((m) => [m.cle, c.s('accueil.formules.economie', { montant: m.unite * carte.nombre - carte.prix[m.cle] })])));
  const m0 = F.modes[0];
  return html`<div class="trf ${classe}" data-module="tarifs-a-rouleaux" id="${id}" data-conseillee-libelle="${c.s('accueil.formules.conseillee')}" data-choisie-libelle="${c.s('accueil.formules.choisie')}">
  <div class="trf__modes" role="radiogroup" aria-label="${c.s('accueil.formules.modes')}">
    ${F.modes.map((m, i) => html`<button type="button" class="trf__mode" role="radio" data-mode="${m.cle}" aria-checked="${i === 0 ? 'true' : 'false'}">${m.libelle}</button>`)}
  </div>
  <ul class="trf__grille" data-effet="formule">
    ${F.cartes.map((carte, i) => html`<li class="trf__formule" data-formule="${carte.nombre} massages">
      <h3 class="trf__nom">${carte.nombre} ${c.t('accueil.formules.carte')}</h3>
      <p class="trf__prix"><span class="trf__montant" data-prix='${brut(prix(carte))}' data-prix-total>${carte.prix[m0.cle]}</span><span class="trf__devise">€</span></p>
      <p class="trf__unite" data-unite='${brut(unite(carte))}'>${c.s('accueil.formules.seance', { prix: Math.round(carte.prix[m0.cle] / carte.nombre) })} · ${c.s('accueil.formules.auLieu', { prix: m0.unite * carte.nombre })}</p>
      <p class="trf__economie" data-economie='${brut(eco(carte))}'>${c.s('accueil.formules.economie', { montant: m0.unite * carte.nombre - carte.prix[m0.cle] })}</p>
      <a class="bouton bouton--contour trf__choisir" href="${c.url('contact', 'ecrire', 'sujet=rdv')}" data-libelle="${c.libelle('contact')}">${c.t('accueil.formules.choisir')}</a>
    </li>`)}
  </ul>
  <p class="trf__note">${c.t('accueil.formules.note')}</p>
</div>`;
}

export default (c) => html`
<section class="ouv-accueil" id="debut">
  <div class="ouv-accueil-texte">
    <p class="surtitre ouv-anime masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.ouv.surtitre')}</p>
    <h1 class="ouv-titre" data-anime="gsap"><span class="ligne-masque"><span class="ouv-ligne">${c.t('accueil.ouv.ligne1')}</span></span><span class="ligne-masque"><span class="ouv-ligne">${c.t('accueil.ouv.ligne2a')} <em>${c.t('accueil.ouv.ligne2b')}</em></span></span></h1>
    <p class="ouv-intro ouv-anime masque-ecran-bas" data-anime="gsap">${c.t('accueil.ouv.intro')}</p>
    <div class="ouv-actions ouv-anime" data-anime="gsap">
      ${reserver(c, { attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('soins', { classe: 'bouton bouton--contour', texte: c.t('accueil.ouv.carte') })}
    </div>
    <p class="ouv-info ouv-anime" data-info-cle data-anime="gsap">${galet('galet--mini')}${c.t('accueil.ouv.info')}</p>
  </div>
  ${c.media({ nom: 'ouverture-kansa', alt: c.donnees.images['ouverture-kansa'].alt, priorite: true, classe: 'ouv-accueil-photo', cadrage: '50% 45%', cadrageMobile: '50% 40%', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="parallaxe" data-fx-force="7" data-iris-centre' })}
  <span class="ouv-lueur" data-effet="lueur" aria-hidden="true"></span>
  <nav class="ouv-bande" aria-label="${c.s('accueil.ouv.bande')}">
    <ul class="ouv-bande-liste" data-fx="vitesse" data-fx-force="2">
      ${c.donnees.soins.map((s, i) => html`<li><a href="${c.url('soins', s.cle)}" data-libelle="${c.libelle('soins')}"><span class="ouv-bande-num">0${i + 1}</span>${s.court}</a></li>`)}
    </ul>
  </nav>
</section>

<section class="lieu fond-sable" id="cabinet">
  <div class="conteneur lieu-grille">
    <div class="lieu-visuel">
      ${c.media({ nom: 'palo-santo', alt: c.donnees.images['palo-santo'].alt, classe: 'lieu-photo', sizes: '(max-width: 760px) 72vw, 480px', attrs: 'data-anime="rideau"' })}
      <canvas class="fumee" data-effet="fumee" aria-hidden="true"></canvas>
    </div>
    <div class="lieu-texte">
      <p class="surtitre" data-anime>${c.t('accueil.lieu.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('accueil.lieu.titre')}</h2>
      <p data-anime>${c.t('accueil.lieu.texte')}</p>
      <p class="lieu-chiffre" data-anime><strong>${c.t('accueil.lieu.chiffre')}</strong> <span>${c.t('accueil.lieu.chiffreLegende')}</span></p>
      <p data-anime>${c.lien('lea-et-le-cabinet', { ancre: 'cabinet', classe: 'lien-fleche', texte: c.t('accueil.lieu.lien') })}</p>
    </div>
  </div>
</section>

<section class="pierres" id="soins">
  <div class="conteneur pierres-grille">
    <div class="pierres-colonne">
      <div class="pierres-visuel" data-effet="cinq-pierres" data-grille="manipuler">
        ${c.media({ nom: 'pierres-dos', alt: c.donnees.images['pierres-dos'].alt, classe: 'pierres-photo', ratio: '2 / 3', sizes: '(max-width: 760px) 92vw, 40vw' })}
        ${PIERRES.map((p, i) => html`<span class="pierre-lueur" data-pierre="${i}" style="--x:${p.x}%;--y:${p.y}%;--l:${p.l}%;--h:${p.h}%" aria-hidden="true"></span>`)}
        ${PIERRES.map((p, i) => html`<button type="button" class="pierre-bouton" data-pierre="${i}" style="--x:${p.x}%;--y:${p.y}%;--l:${p.l}%;--h:${p.h}%" aria-label="${c.s('accueil.pierres.pierreAria', { nom: c.donnees.soins[i].nom })}"></button>`)}
      </div>
      <p class="pierres-legende masque-ecran-bas">${c.t('accueil.pierres.legende')} <span class="pierres-geste">${c.t('accueil.pierres.geste')}</span></p>
    </div>
    <div class="pierres-liste">
      <p class="surtitre" data-anime>${c.t('accueil.pierres.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('accueil.pierres.titre')}</h2>
      <p class="pierres-intro" data-anime>${c.t('accueil.pierres.texte')}</p>
      <div class="choix-soin" role="group" aria-labelledby="choix-soin-titre" data-anime>
        <p class="choix-soin-titre" id="choix-soin-titre">${c.t('accueil.pierres.choixTitre')}</p>
        <div class="choix-soin-boutons">
          ${c.donnees.intentions.map((x) => html`<button type="button" class="choix-soin-bouton" aria-pressed="false" data-intention="${x.cle}" data-soins="${x.soins.join(' ')}" data-reponse="${x.reponse}">${x.libelle}</button>`)}
        </div>
        <p class="choix-soin-reponse" aria-live="polite" data-choix-reponse data-defaut="${c.s('accueil.pierres.choixAide')}" data-modele-pierre="${c.s('accueil.pierres.pierreReponse', { n: '{n}', nom: '{nom}' })}">${c.t('accueil.pierres.choixAide')}</p>
      </div>
      <ol class="soins-cartes">
        ${c.donnees.soins.map((s, i) => html`<li class="soin-carte" data-pierre="${i}" data-soin="${s.cle}">
          <div class="soin-carte-tete"><span class="soin-carte-num">0${i + 1}</span>${galet('galet--carte')}</div>
          <div class="soin-carte-corps">
            <h3 class="soin-carte-nom">${s.nom}</h3>
            <p class="soin-carte-accroche">${s.accroche}</p>
            <ul class="soin-carte-durees">${s.durees.map((d) => html`<li><span>${d.d}</span> <strong data-prix>${euros(d.prix)}</strong></li>`)}</ul>
            <p class="soin-carte-actions">${reserver(c, { classe: 'lien-fleche lien-fleche--reserver', texte: c.t('accueil.pierres.reserver') })}${c.lien('soins', { ancre: s.cle, classe: 'lien-fleche lien-fleche--doux', texte: c.t('accueil.pierres.detail') })}</p>
          </div>
        </li>`)}
      </ol>
      <p>${c.lien('soins', { classe: 'bouton bouton--contour', texte: c.t('accueil.pierres.toutVoir') })}</p>
    </div>
  </div>
</section>

<section class="formules fond-sable" id="formules-section">
  <div class="conteneur formules-grille">
    <div class="formules-tete">
      <p class="surtitre" data-anime>${c.t('accueil.formules.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('accueil.formules.titre')}</h2>
      <p data-anime>${c.t('accueil.formules.texte')}</p>
      ${c.media({ nom: 'grok/pierres-formules', alt: '', classe: 'formules-image', ratio: '4 / 5', sizes: '(max-width: 760px) 60vw, 300px', attrs: 'data-fx="parallaxe" data-fx-force="10"' })}
    </div>
    ${formules(c)}
  </div>
</section>

<section class="plein" id="toucher" data-fx="plein-ecran" data-fx-depart="inset(16% 18% 16% 18% round 28px)">
  <div class="plein-cadre" data-collant>
    ${c.media({ nom: 'plein-pierres', alt: c.donnees.images['plein-pierres'].alt, classe: 'plein-media', sizes: '100vw', cadrage: '40% 50%', cadrageMobile: '50% 45%' })}
    <h2 class="visuellement-cache">${c.t('accueil.plein.titre')}</h2>
    <p class="plein-mots" aria-hidden="true" data-audit-ignorer><span data-fx-ecarte="g">${c.t('accueil.plein.mot1')}</span> <span data-fx-ecarte="d">${c.t('accueil.plein.mot2')}</span></p>
    <p class="plein-legende" data-fx-apres>${c.t('accueil.plein.legende')}</p>
  </div>
</section>

<section class="lea-bloc" id="lea">
  <div class="conteneur lea-grille">
    <div class="lea-photos">
      ${c.media({ nom: 'lea-portrait', alt: c.donnees.images['lea-portrait'].alt, classe: 'lea-photo-1', ratio: '2 / 3', sizes: '(max-width: 760px) 70vw, 32vw', attrs: 'data-anime="rideau"' })}
      ${c.media({ nom: 'lea-etirement', alt: c.donnees.images['lea-etirement'].alt, classe: 'lea-photo-2', ratio: '2 / 3', sizes: '(max-width: 760px) 44vw, 20vw', attrs: 'data-fx="vitesse" data-fx-force="3"' })}
    </div>
    <div class="lea-texte">
      <p class="surtitre" data-anime>${c.t('accueil.lea.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('accueil.lea.titre')}</h2>
      <p data-anime>${c.t('accueil.lea.texte')}</p>
      <blockquote class="citation"><p data-anime="mots">« ${c.t('accueil.lea.citation')} »</p><footer data-anime>${c.t('accueil.lea.auteur')}</footer></blockquote>
      <p data-anime>${c.lien('lea-et-le-cabinet', { classe: 'lien-fleche', texte: c.t('accueil.lea.lien') })}</p>
    </div>
  </div>
</section>

<section class="seance" id="seance">
  <div class="conteneur">
    <div class="seance-tete">
      <div>
        <p class="surtitre" data-anime>${c.t('accueil.seance.surtitre')}</p>
        <h2 class="titre-section" data-anime="lignes">${c.tb('accueil.seance.titre')}</h2>
      </div>
      ${branche('data-fx="trace" data-effet="branche"', 'seance-branche')}
    </div>
    <ol class="seance-temps">
      <li class="seance-temps-item">
        ${c.media({ nom: 'seance-accueil', alt: c.donnees.images['seance-accueil'].alt, classe: 'seance-photo', ratio: '4 / 5', cadrage: '60% 50%', sizes: '(max-width: 760px) 92vw, 30vw', attrs: 'data-anime="rideau"' })}
        <h3><span class="seance-num">1</span> ${c.t('accueil.seance.t1')}</h3>
        <p>${c.t('accueil.seance.t1texte')}</p>
      </li>
      <li class="seance-temps-item">
        ${c.media({ nom: 'seance-soin', alt: c.donnees.images['seance-soin'].alt, classe: 'seance-photo', ratio: '4 / 5', sizes: '(max-width: 760px) 92vw, 30vw', attrs: 'data-anime="rideau" data-delai="1"' })}
        <h3><span class="seance-num">2</span> ${c.t('accueil.seance.t2')}</h3>
        <p>${c.t('accueil.seance.t2texte')}</p>
      </li>
      <li class="seance-temps-item">
        ${c.media({ nom: 'theiere', alt: c.donnees.images['theiere'].alt, classe: 'seance-photo', ratio: '4 / 5', cadrage: '50% 60%', sizes: '(max-width: 760px) 92vw, 30vw', attrs: 'data-anime="rideau" data-delai="2"' })}
        <h3><span class="seance-num">3</span> ${c.t('accueil.seance.t3')}</h3>
        <p>${c.t('accueil.seance.t3texte')}</p>
      </li>
    </ol>
    <p class="seance-conseil" data-anime>${c.t('accueil.seance.conseil')} ${c.lien('soins', { ancre: 'precautions', classe: 'lien-fleche', texte: c.t('accueil.seance.lien') })}</p>
  </div>
</section>

<section class="offrir-bloc fond-sable" id="offrir">
  <div class="conteneur offrir-grille">
    ${c.media({ nom: 'bon-cadeau', alt: c.donnees.images['bon-cadeau'].alt, classe: 'offrir-photo', ratio: '3 / 2', sizes: '(max-width: 760px) 92vw, 50vw', attrs: 'data-fx="zoom" data-fx-force="12"' })}
    <div class="offrir-texte">
      <p class="surtitre" data-anime>${c.t('accueil.offrir.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('accueil.offrir.titre')}</h2>
      <p data-anime>${c.t('accueil.offrir.texte')}</p>
      <ul class="liste-points" data-anime="cascade"><li>${c.t('accueil.offrir.point1')}</li><li>${c.t('accueil.offrir.point2')}</li><li>${c.t('accueil.offrir.point3')}</li></ul>
      <p data-anime>${c.lien('offrir', { classe: 'bouton', texte: c.t('accueil.offrir.action'), attrs: 'data-survol="magnetique"' })}</p>
    </div>
  </div>
</section>

${appelFinal(c, { cle: 'accueil', image: 'grok/pierres-appel' })}
`;
