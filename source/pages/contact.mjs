/* Contact · ouverture « deux grands choix côte à côte » (réserver en ligne, appeler) avec la lampe du cabinet,
   formulaire simulé prérempli par l'adresse (?sujet=, ?soin=, ?formule=), venir au cabinet (Margeride). */
import { html } from '../../outils/gabarit.mjs';
import { galet } from '../gabarits/sections.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'lampe-1200.webp' };

export default (c) => html`
<section class="ouv-contact" id="debut">
  <div class="ouv-contact-texte">
    <p class="surtitre ouv-anime masque-ecran-tres-bas" data-anime="gsap">${c.t('contact.ouv.surtitre')}</p>
    <h1 class="ouv-titre" data-anime="gsap"><span class="ligne-masque"><span class="ouv-ligne">${c.tb('contact.ouv.titre')}</span></span></h1>
    <p class="ouv-intro ouv-anime masque-ecran-bas" data-anime="gsap">${c.t('contact.ouv.texte')}</p>
    <div class="choix ouv-anime" data-anime="gsap">
      <a class="choix-carte choix-carte--plein" href="${c.site.reservation}" target="_blank" rel="noopener" data-action-principale>
        <span class="choix-titre">${c.t('contact.ouv.enLigne')} <span aria-hidden="true">↗</span></span>
        <span class="choix-texte">${c.t('contact.ouv.enLigneTexte')}</span>
        <span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span>
      </a>
      <a class="choix-carte" href="tel:${c.site.contact.telephoneLien}">
        <span class="choix-titre">${c.t('contact.ouv.telephone')}</span>
        <span class="choix-numero">${c.site.contact.telephone}</span>
        <span class="choix-texte">${c.t('contact.ouv.telephoneTexte')}</span>
      </a>
    </div>
    <p class="ouv-info ouv-anime" data-info-cle data-anime="gsap">${galet('galet--mini')}${c.t('contact.ouv.info')}</p>
  </div>
  <div class="ouv-contact-visuel">
    ${c.media({ nom: 'lampe', alt: c.s('contact.ouv.alt'), priorite: true, classe: 'ouv-contact-photo', cadrage: '45% 45%', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-iris-centre' })}
    <span class="lampe-halo" data-effet="lampe" aria-hidden="true"></span>
  </div>
</section>

<section class="ecrire fond-sable" id="ecrire">
  <div class="conteneur ecrire-grille">
    <div class="ecrire-tete">
      <p class="surtitre" data-anime>${c.t('contact.ecrire.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('contact.ecrire.titre')}</h2>
      <p data-anime>${c.t('contact.ecrire.texte')}</p>
      <p class="ecrire-direct" data-anime>${c.t('contact.ecrire.email2')}<br><span class="selectionnable">${c.site.contact.email}</span><br><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
    </div>
    <form data-formulaire class="formulaire" action="#ecrire" novalidate data-anime>
      <div class="champs-deux">
        <div class="champ"><label for="f-prenom">${c.t('contact.ecrire.prenom')}</label><input id="f-prenom" name="prenom" autocomplete="given-name" required></div>
        <div class="champ"><label for="f-nom">${c.t('contact.ecrire.nom')}</label><input id="f-nom" name="nom" autocomplete="family-name" required></div>
      </div>
      <div class="champs-deux">
        <div class="champ"><label for="f-email">${c.t('contact.ecrire.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        <div class="champ"><label for="f-tel">${c.t('contact.ecrire.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
      </div>
      <div class="champs-deux">
        <div class="champ"><label for="f-sujet">${c.t('contact.ecrire.sujet')}</label>
          <select id="f-sujet" name="sujet">
            <option value="rdv">${c.t('contact.ecrire.sujetRdv')}</option>
            <option value="cadeau">${c.t('contact.ecrire.sujetCadeau')}</option>
            <option value="question" selected>${c.t('contact.ecrire.sujetQuestion')}</option>
          </select></div>
        <div class="champ"><label for="f-soin">${c.t('contact.ecrire.soin')}</label>
          <select id="f-soin" name="soin">
            <option value="" selected>${c.t('contact.ecrire.soinAucun')}</option>
            ${c.donnees.soins.map((s) => html`<option value="${s.cle}">${s.nom}</option>`)}
            ${c.donnees.formules.cartes.map((f) => html`<option value="${f.nombre} massages">Formule ${f.nombre} massages</option>`)}
          </select></div>
      </div>
      <div class="champ"><label for="f-message">${c.t('contact.ecrire.message')}</label><textarea id="f-message" name="message" rows="5" required></textarea></div>
      <p class="mention-donnees">${c.t('contact.ecrire.donnees')}</p>
      <button type="submit" class="bouton">${c.t('contact.ecrire.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

<section class="venir" id="venir">
  ${c.media({ nom: 'grok/margeride', alt: '', classe: 'venir-photo', sizes: '100vw', cadrage: '50% 60%', attrs: 'data-fx="parallaxe" data-fx-force="12"' })}
  <div class="conteneur venir-grille">
    <div class="venir-carte">
      <p class="surtitre" data-anime>${c.t('contact.venir.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('contact.venir.titre')}</h2>
      <p data-anime>${c.t('contact.venir.texte')}</p>
      <p class="venir-adresse" data-anime><strong>${c.site.contact.rue}</strong><br>${c.site.contact.ville}</p>
      <p data-anime><a class="bouton bouton--contour" href="${c.site.contact.plans}" target="_blank" rel="noopener">${c.t('contact.venir.plans')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></p>
    </div>
    <aside class="eline" data-anime>
      <p class="surtitre">${c.t('contact.venir.eline')}</p>
      <p>${c.t('contact.venir.elineTexte')}</p>
      <p><a href="tel:+33663937100">${c.t('contact.venir.elineTel')}</a></p>
    </aside>
  </div>
</section>
`;
