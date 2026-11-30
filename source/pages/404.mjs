/* Page 404 aux couleurs de Loza : un galet seul, retour à l'accueil. */
import { html } from '../../outils/gabarit.mjs';
import { branche } from '../gabarits/sections.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  <div class="introuvable-texte">
    ${branche('data-fx="trace" data-effet="branche"', 'introuvable-branche')}
    <h1 class="ouv-titre" data-anime="gsap"><span class="ligne-masque"><span class="ouv-ligne">${c.tb('introuvable.titre')}</span></span></h1>
    <p class="ouv-intro ouv-anime" data-anime="gsap">${c.t('introuvable.texte')}</p>
    <p class="ouv-actions ouv-anime" data-anime="gsap">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} ${c.lien('soins', { classe: 'bouton bouton--contour', texte: c.t('introuvable.soins') })}</p>
    <p class="ouv-info" data-info-cle>${c.site.contact.telephone} · ${c.site.contact.ville}</p>
  </div>
  ${c.media({ nom: 'grok/galet-404', alt: '', priorite: true, classe: 'introuvable-photo', ratio: '4 / 5', sizes: '(max-width: 760px) 80vw, 40vw', attrs: 'data-iris-centre' })}
</section>
`;
