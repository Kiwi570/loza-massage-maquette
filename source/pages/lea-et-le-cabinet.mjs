/* Léa et le cabinet · ouverture « portrait dans un galet au centre, titre et citation de part et d'autre »,
   parcours, façon de faire, le cabinet en mosaïque, appel final. */
import { html } from '../../outils/gabarit.mjs';
import { reserver, appelFinal, galet } from '../gabarits/sections.mjs';

export const page = { cle: 'lea-et-le-cabinet', fichier: 'lea-et-le-cabinet', imagePartage: 'lea-portrait-1200.webp' };

export default (c) => html`
<section class="ouv-lea" id="debut">
  <div class="ouv-lea-grille">
    <div class="ouv-lea-gauche">
      <p class="surtitre ouv-anime masque-ecran-tres-bas" data-anime="gsap">${c.t('lea.ouv.surtitre')}</p>
      <h1 class="ouv-titre" data-anime="gsap"><span class="ligne-masque"><span class="ouv-ligne">${c.tb('lea.ouv.titre')}</span></span></h1>
    </div>
    <div class="ouv-lea-galet">
      ${c.media({ nom: 'lea-portrait', alt: c.s('lea.ouv.alt'), priorite: true, classe: 'ouv-lea-photo', cadrage: '50% 30%', sizes: '(max-width: 760px) 70vw, 30vw', attrs: 'data-iris-centre data-effet="galet-portrait"' })}
    </div>
    <div class="ouv-lea-droite">
      <p class="ouv-intro ouv-anime masque-ecran-bas" data-anime="gsap">${c.t('lea.ouv.texte')}</p>
      <div class="ouv-actions ouv-anime" data-anime="gsap">${reserver(c, { attrs: 'data-action-principale data-survol="magnetique"' })}</div>
      <p class="ouv-info ouv-anime" data-info-cle data-anime="gsap">${galet('galet--mini')}${c.t('lea.ouv.info')}</p>
    </div>
  </div>
</section>

<section class="parcours fond-sable" id="parcours">
  <div class="conteneur parcours-grille">
    <div class="parcours-texte">
      <p class="surtitre" data-anime>${c.t('lea.parcours.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('lea.parcours.titre')}</h2>
      <ol class="frise" data-anime="cascade">
        <li><span class="frise-cle">${c.t('lea.parcours.e1')}</span><p>${c.t('lea.parcours.e1texte')}</p></li>
        <li><span class="frise-cle">${c.t('lea.parcours.e2')}</span><p>${c.t('lea.parcours.e2texte')}</p></li>
        <li><span class="frise-cle">${c.t('lea.parcours.e3')}</span><p>${c.t('lea.parcours.e3texte')}</p></li>
      </ol>
    </div>
    <div class="parcours-visuel">
      ${c.media({ nom: 'lea-echange', alt: c.donnees.images['lea-echange'].alt, classe: 'parcours-photo', ratio: '2 / 3', sizes: '(max-width: 760px) 80vw, 34vw', attrs: 'data-fx="parallaxe"' })}
      <blockquote class="citation citation--carte"><p data-anime="mots">« ${c.t('lea.parcours.citation')} »</p></blockquote>
    </div>
  </div>
</section>

<section class="facon" id="facon">
  <div class="conteneur facon-grille">
    ${c.media({ nom: 'lea-mains', alt: c.donnees.images['lea-mains'].alt, classe: 'facon-photo', ratio: '2 / 3', sizes: '(max-width: 760px) 80vw, 30vw', attrs: 'data-anime="rideau"' })}
    <div>
      <p class="surtitre" data-anime>${c.t('lea.facon.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('lea.facon.titre')}</h2>
      <ol class="principes" data-anime="cascade">
        <li>${galet('galet--carte galet--chaud')}<h3>${c.t('lea.facon.p1')}</h3><p>${c.t('lea.facon.p1texte')}</p></li>
        <li>${galet('galet--carte galet--chaud')}<h3>${c.t('lea.facon.p2')}</h3><p>${c.t('lea.facon.p2texte')}</p></li>
        <li>${galet('galet--carte galet--chaud')}<h3>${c.t('lea.facon.p3')}</h3><p>${c.t('lea.facon.p3texte')}</p></li>
      </ol>
    </div>
  </div>
</section>

<section class="cabinet fond-sable" id="cabinet">
  <div class="conteneur">
    <div class="cabinet-tete">
      <p class="surtitre" data-anime>${c.t('lea.cabinet.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('lea.cabinet.titre')}</h2>
      <p data-anime>${c.t('lea.cabinet.texte')}</p>
    </div>
    <div class="mosaique">
      ${c.media({ nom: 'lampe', alt: c.donnees.images['lampe'].alt, classe: 'mosaique-a', ratio: '2 / 3', sizes: '(max-width: 760px) 46vw, 24vw', attrs: 'data-fx="parallaxe" data-fx-force="12"' })}
      <div class="mosaique-b lieu-visuel">
        ${c.media({ nom: 'palo-santo', alt: c.donnees.images['palo-santo'].alt, classe: 'lieu-photo', ratio: '1 / 1', sizes: '(max-width: 760px) 46vw, 22vw', attrs: 'data-anime="rideau"' })}
        <canvas class="fumee" data-effet="fumee" aria-hidden="true"></canvas>
      </div>
      ${c.media({ nom: 'lea-etirement', alt: c.donnees.images['lea-etirement'].alt, classe: 'mosaique-c', ratio: '2 / 3', sizes: '(max-width: 760px) 46vw, 24vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
      ${c.media({ nom: 'theiere', alt: c.donnees.images['theiere'].alt, classe: 'mosaique-d', ratio: '2 / 3', sizes: '(max-width: 760px) 46vw, 20vw', attrs: 'data-fx="vitesse" data-fx-force="3"' })}
    </div>
  </div>
</section>

${appelFinal(c, { cle: 'lea' })}
`;
