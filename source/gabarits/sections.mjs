/* Composants partagés par les pages de Loza : boutons de réservation, galet, appel final, prix. */
import { html, brut } from '../../outils/gabarit.mjs';
import { BRANCHE } from './commun.mjs';

/* Réservation : la vraie plateforme du cabinet (SumUp), dans un nouvel onglet. */
export const reserver = (c, { texte, classe = 'bouton', attrs = '' } = {}) =>
  html`<a class="${classe}" href="${c.site.reservation}" target="_blank" rel="noopener"${brut(attrs ? ' ' + attrs : '')}>${texte ?? c.t('commun.reserverSeance')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>`;

export const appeler = (c, { classe = 'bouton bouton--contour', texte } = {}) =>
  html`<a class="${classe}" href="tel:${c.site.contact.telephoneLien}">${texte ?? html`${c.t('commun.appeler')} ${c.site.contact.telephone}`}</a>`;

export const euros = (n) => `${n} €`;

/* Petit galet dessiné en CSS (pastille de chaleur). */
export const galet = (classe = '') => html`<span class="galet ${classe}" aria-hidden="true"><span class="galet-chaleur"></span></span>`;

export const branche = (attrs = '', classe = '') => html`<svg class="branche ${classe}" viewBox="0 0 200 92" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${brut(attrs ? ' ' + attrs : '')}>${brut(BRANCHE)}</svg>`;

/* Appel final. Avec une image (accueil seulement) : pierres chaudes en fond et vapeur qui monte.
   Sans image : la branche du logo se trace et un galet s'échauffe (une photo ne sert jamais d'appel sur deux pages). */
export function appelFinal(c, { cle, image = null }) {
  return html`<section class="appel${image ? ' appel--image' : ''}" id="reserver">
  ${image ? html`<div class="appel-fond">${c.media({ nom: image, alt: '', classe: 'appel-media', sizes: '100vw', cadrage: '70% 55%', cadrageMobile: '50% 70%', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}<canvas class="appel-vapeur" data-effet="vapeur" aria-hidden="true"></canvas></div>`
    : html`<div class="appel-dessin" aria-hidden="true">${branche('data-fx="trace" data-effet="branche"')}${galet('galet--grand galet--anime')}</div>`}
  <div class="conteneur appel-contenu">
    <h2 class="appel-titre" data-anime="lignes">${c.tb(`${cle}.appel.titre`)}</h2>
    <p class="appel-texte" data-anime>${c.t(`${cle}.appel.texte`)}</p>
    <p class="appel-actions" data-anime>${reserver(c, { attrs: 'data-survol="magnetique"' })} ${appeler(c, { classe: 'bouton bouton--clair' })}</p>
    <p class="appel-adresse" data-anime>${c.site.contact.adresse}</p>
  </div>
</section>`;
}
