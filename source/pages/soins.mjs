/* Les soins · ouverture « grand titre puis éventail des cinq photos », un bloc par soin (prix, durées, déroulé),
   formules et cure de drainage, précautions, appel final. */
import { html } from '../../outils/gabarit.mjs';
import { reserver, appelFinal, euros, galet } from '../gabarits/sections.mjs';
import { formules } from './accueil.mjs';

export const page = { cle: 'soins', fichier: 'soins', imagePartage: 'pierres-dos-1200.webp' };

export default (c) => html`
<section class="ouv-soins" id="debut">
  <div class="conteneur ouv-soins-tete">
    <p class="surtitre ouv-anime masque-ecran-tres-bas" data-anime="gsap">${c.t('soins.ouv.surtitre')}</p>
    <h1 class="ouv-titre ouv-titre--centre" data-anime="gsap"><span class="ligne-masque"><span class="ouv-ligne">${c.tb('soins.ouv.titre')}</span></span></h1>
    <p class="ouv-intro ouv-anime masque-ecran-bas" data-anime="gsap">${c.t('soins.ouv.intro')}</p>
    <div class="ouv-actions ouv-anime" data-anime="gsap">
      ${reserver(c, { attrs: 'data-action-principale data-survol="magnetique"' })}
      <p class="ouv-info" data-info-cle>${galet('galet--mini')}${c.t('soins.ouv.info')}</p>
    </div>
  </div>
  <ul class="eventail" data-effet="eventail" aria-label="${c.s('soins.ouv.regionEventail')}">
    ${c.donnees.soins.map((s, i) => html`<li class="eventail-carte" style="--i:${i}">
      <a href="#${s.cle}" data-sans-transition>
        ${c.media({ nom: s.image, alt: '', classe: 'eventail-photo', ratio: '2 / 3', cadrage: s.cadrage, sizes: '(max-width: 760px) 30vw, 17vw', priorite: true, attrs: i === 2 ? 'data-iris-centre' : '' })}
        <span class="eventail-nom">${s.court}</span>
        <span class="eventail-prix">${c.t('commun.des')} ${euros(Math.min(...s.durees.map((d) => d.prix)))}</span>
      </a>
    </li>`)}
  </ul>
  <p class="eventail-aide" data-anime>${c.t('soins.ouv.aide')} <span aria-hidden="true">↓</span></p>
</section>

<nav class="soins-sommaire" data-sommaire aria-label="${c.s('soins.sommaire.titre')}">
  <ul>
    ${c.donnees.soins.map((s) => html`<li><a href="#${s.cle}">${s.court}</a></li>`)}
    <li><a href="#formules">${c.t('soins.sommaire.formules')}</a></li>
    <li><a href="#precautions">${c.t('soins.sommaire.precautions')}</a></li>
  </ul>
</nav>

${c.donnees.soins.map((s, i) => html`<section class="soin ${i % 2 ? 'soin--inverse' : ''} ${i === 2 ? 'fond-sable' : ''}" id="${s.cle}">
  <div class="conteneur soin-grille">
    <div class="soin-visuel">
      ${c.media({ nom: s.image, alt: c.donnees.images[s.image].alt, classe: 'soin-photo', ratio: '2 / 3', cadrage: s.cadrage, sizes: '(max-width: 760px) 92vw, 38vw', attrs: i % 2 ? 'data-fx="parallaxe" data-fx-force="8"' : 'data-anime="rideau"' })}
      <span class="soin-galet-num" aria-hidden="true">0${i + 1}</span>
    </div>
    <div class="soin-texte">
      <p class="surtitre" data-anime>0${i + 1} · ${s.court}</p>
      <h2 class="titre-section" data-anime="lignes">${s.nom}</h2>
      <p class="soin-accroche" data-anime>${s.accroche}</p>
      <p data-anime>${s.texte}</p>
      <dl class="soin-infos" data-anime>
        <div><dt>${c.t('soins.soin.zones')}</dt><dd>${s.zones}</dd></div>
        <div><dt>${c.t('soins.soin.pourQui')}</dt><dd>${s.pourQui}</dd></div>
        <div><dt>${c.t('soins.soin.ressenti')}</dt><dd>${s.ressenti.join(' · ')}</dd></div>
      </dl>
      <p class="visuellement-cache">${c.t('soins.soin.tarifs')}</p>
      <ul class="soin-tarifs" data-anime="cascade">
        ${s.durees.map((d) => html`<li><span class="soin-tarif-duree">${d.d}</span><strong class="soin-tarif-prix" data-prix>${euros(d.prix)}</strong></li>`)}
      </ul>
      <p class="soin-actions" data-anime>
        ${reserver(c, { texte: c.t('soins.soin.reserver') })}
        ${c.lien('offrir', { ancre: 'composer', params: `soin=${s.cle}`, classe: 'lien-fleche', texte: c.t('commun.offrirSoin') })}
      </p>
    </div>
  </div>
</section>`)}

<section class="formules formules--soins" id="formules">
  <div class="conteneur formules-grille">
    <div class="formules-tete">
      <p class="surtitre" data-anime>${c.t('soins.formules.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('soins.formules.titre')}</h2>
      <p data-anime>${c.t('soins.formules.texte')}</p>
      ${c.media({ nom: 'grok/pierres-formules', alt: '', classe: 'formules-image formules-image--soins', ratio: '4 / 5', sizes: '(max-width: 760px) 50vw, 240px', attrs: 'data-fx="parallaxe" data-fx-force="10"' })}
      <div class="cure" data-anime>
        ${galet('galet--carte galet--chaud')}
        <p class="cure-nom">${c.t('soins.formules.cure')}</p>
        <p class="cure-prix" data-prix>${euros(390)}</p>
        <p class="cure-nombre">${c.t('soins.formules.cureNombre')}</p>
        <p class="cure-texte">${c.t('soins.formules.cureTexte')}</p>
      </div>
    </div>
    ${formules(c, { id: 'formules-cartes' })}
  </div>
</section>

<section class="precautions fond-sable" id="precautions">
  <div class="conteneur">
    <p class="surtitre" data-anime>${c.t('soins.precautions.surtitre')}</p>
    <h2 class="titre-section" data-anime="lignes">${c.tb('soins.precautions.titre')}</h2>
    <div class="precautions-grille">
      ${c.media({ nom: 'brosse', alt: c.donnees.images['brosse'].alt, classe: 'precautions-photo', ratio: '2 / 3', sizes: '(max-width: 760px) 60vw, 22vw', attrs: 'data-fx="parallaxe"' })}
      <div class="precautions-liste">
        <details class="pli" open><summary>${c.t('soins.precautions.avant')}</summary><div class="pli-corps"><p>${c.t('soins.precautions.avantTexte')}</p></div></details>
        <details class="pli"><summary>${c.t('soins.precautions.apres')}</summary><div class="pli-corps"><p>${c.t('soins.precautions.apresTexte')}</p></div></details>
        <details class="pli"><summary>${c.t('soins.precautions.contre')}</summary><div class="pli-corps"><p>${c.t('soins.precautions.contreTexte')}</p></div></details>
        <p class="mention-bien-etre" data-anime>${c.t('soins.precautions.mention')}</p>
      </div>
    </div>
  </div>
</section>

${appelFinal(c, { cle: 'soins' })}
`;
