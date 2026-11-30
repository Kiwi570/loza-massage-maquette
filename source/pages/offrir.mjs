/* Offrir · ouverture « objet en grand » (le vrai bon cadeau du cabinet), bon qui se compose en direct
   (module carte-cadeau-qui-se-compose, commande simulée), étapes, questions, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { appelFinal, galet } from '../gabarits/sections.mjs';

export const page = { cle: 'offrir', fichier: 'offrir', imagePartage: 'bon-cadeau-1600.webp' };

const MONTANTS = [
  { v: 65, d: '1 h', soins: 'relaxant sportif drainage kansa' },
  { v: 95, d: '1 h 30', soins: '' },
  { v: 125, d: '2 h', soins: '' },
  { v: 135, d: 'Pierres chaudes, 2 h', soins: 'pierres' },
];

const TEXTES = (c) => {
  const k = (n) => c.s(`offrir.composer.${n}`).replace(/'/g, '’');
  return { pour: k('jsPour'), de: k('jsDe'), ticketUn: k('jsTicketUn'), ticket: k('jsTicket'), annonce: k('jsAnnonce'), uneCarte: k('jsUn'),
    plusieurs: k('jsPlusieurs'), pourQui: k('jsPourQui'), statut: k('jsStatut'), simule: k('simule'), preparation: k('jsPreparation'), erreurMontant: k('jsErreur'), echec: k('jsEchec') };
};

export default (c) => html`
<section class="ouv-offrir" id="debut">
  ${c.media({ nom: 'bon-cadeau', alt: c.donnees.images['bon-cadeau'].alt, priorite: true, classe: 'ouv-offrir-photo', cadrage: '62% 55%', cadrageMobile: '60% 50%', sizes: '(max-width: 760px) 100vw, 64vw', attrs: 'data-fx="vitesse" data-fx-force="1.5" data-iris-centre' })}
  <div class="ouv-offrir-carte">
    <p class="surtitre ouv-anime masque-ecran-tres-bas" data-anime="gsap">${c.t('offrir.ouv.surtitre')}</p>
    <h1 class="ouv-titre" data-anime="gsap"><span class="ligne-masque"><span class="ouv-ligne">${c.tb('offrir.ouv.titre')}</span></span></h1>
    <p class="ouv-intro ouv-anime masque-ecran-bas" data-anime="gsap">${c.t('offrir.ouv.texte')}</p>
    <div class="ouv-actions ouv-anime" data-anime="gsap"><a class="bouton" href="#composer" data-action-principale data-sans-transition data-survol="magnetique">${c.t('offrir.ouv.action')}</a></div>
    <p class="ouv-info ouv-anime" data-info-cle data-anime="gsap">${galet('galet--mini')}${c.t('offrir.ouv.info')}</p>
  </div>
</section>

<section class="ccq composer" data-module="carte-cadeau-qui-se-compose" data-cachet="L" aria-labelledby="ccq-titre" id="composer" data-textes='${brut(JSON.stringify(TEXTES(c)))}' data-simule="${c.s('offrir.composer.simule')}">
  <div class="ccq__grille conteneur">
    <div class="ccq__tete">
      <p class="surtitre" data-anime>${c.t('offrir.composer.surtitre')}</p>
      <h2 class="titre-section" id="ccq-titre" data-anime="lignes">${c.tb('offrir.composer.titre')}</h2>
      <p data-anime>${c.t('offrir.composer.texte')}</p>
    </div>
    <div class="ccq__scene" aria-hidden="true" data-effet="carte-cadeau">
      <div class="ccq__plateau"><div class="ccq__paquet"><div class="ccq__carte">
        <svg class="ccq__cadre" viewBox="0 0 160 100" preserveAspectRatio="none"><rect x="3.2" y="3.2" width="153.6" height="93.6" rx="5" ry="5" pathLength="1"/></svg>
        <div class="ccq__carte-haut">
          <span class="ccq__logo"><img src="/assets/images/logo-loza-clair.png" alt="" width="357" height="303"></span>
          <span class="ccq__noms"><span class="ccq__type">${c.t('offrir.composer.type')}</span><span class="ccq__maison">${c.t('offrir.composer.maison')}</span></span>
          <span class="ccq__quantite" data-ccq-quantite hidden>× 1</span>
        </div>
        <div class="ccq__carte-bas">
          <p class="ccq__montant"><span data-ccq-montant>65</span><span class="ccq__devise">€</span></p>
          <div class="ccq__dedicace"><p class="ccq__pour" data-ccq-pour></p><p class="ccq__mot" data-ccq-mot></p><p class="ccq__de" data-ccq-de></p></div>
        </div>
        <span class="ccq__reflet"></span>
      </div></div></div>
      <p class="ccq__ticket" data-ccq-ticket>${c.t('offrir.composer.ticket')}</p>
    </div>
    <form class="ccq__form" action="#composer" method="post" novalidate>
      <fieldset class="ccq__champ"><legend class="ccq__libelle">${c.t('offrir.composer.montant')}</legend>
        <div class="ccq__puces">
          ${MONTANTS.map((m, i) => html`<label class="ccq__puce"><input type="radio" name="montant" value="${m.v}" data-soins="${m.soins}"${i === 0 ? html` checked` : ''}><span>${m.d} · ${m.v} €</span></label>`)}
          <label class="ccq__puce"><input type="radio" name="montant" value="libre"><span>${c.t('offrir.composer.libre')}</span></label>
          <span class="ccq__libre"><input type="number" name="montant_libre" min="20" max="500" aria-label="${c.s('offrir.composer.libreAide')}" aria-describedby="ccq-erreur-montant"><span aria-hidden="true">€</span></span>
        </div>
        <p class="ccq__erreur" id="ccq-erreur-montant" data-ccq-erreur="montant" aria-live="polite"></p>
      </fieldset>
      <div class="ccq__champ"><label class="ccq__libelle" for="ccq-qte">${c.t('offrir.composer.quantite')}</label>
        <div class="ccq__qte"><button type="button" data-ccq-moins aria-label="${c.s('offrir.composer.moins')}">−</button><input type="number" id="ccq-qte" name="quantite" value="1" min="1" max="10"><button type="button" data-ccq-plus aria-label="${c.s('offrir.composer.plus')}">+</button></div></div>
      <div class="ccq__deux">
        <div class="ccq__champ"><label class="ccq__libelle" for="ccq-pour">${c.t('offrir.composer.pour')}</label><input id="ccq-pour" name="pour" maxlength="40" autocomplete="off"></div>
        <div class="ccq__champ"><label class="ccq__libelle" for="ccq-de">${c.t('offrir.composer.de')}</label><input id="ccq-de" name="de" maxlength="40" autocomplete="name"></div>
      </div>
      <div class="ccq__champ"><label class="ccq__libelle" for="ccq-mot">${c.t('offrir.composer.mot')}</label><textarea id="ccq-mot" name="mot" rows="3" maxlength="120"></textarea><p class="ccq__aide"><span data-ccq-reste>120</span> ${c.t('offrir.composer.reste')}</p></div>
      <p class="ccq__total"><span>${c.t('offrir.composer.total')}</span><output data-ccq-total>65 €</output></p>
      <p class="visuellement-cache" aria-live="polite" data-ccq-annonce></p>
      <div class="ccq__actions"><button type="submit" class="bouton ccq__offrir">${c.t('offrir.composer.offrir')}</button>
        <button type="button" class="bouton bouton--contour" data-ccq-reprendre hidden>${c.t('offrir.composer.autre')}</button></div>
      <p class="ccq__statut" role="status" data-ccq-statut hidden></p>
    </form>
  </div>
</section>

<section class="etapes fond-sable" id="etapes">
  <div class="conteneur etapes-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('offrir.etapes.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('offrir.etapes.titre')}</h2>
      <ol class="principes principes--numeros" data-anime="cascade">
        <li><span class="principe-num">1</span><h3>${c.t('offrir.etapes.e1')}</h3><p>${c.t('offrir.etapes.e1texte')}</p></li>
        <li><span class="principe-num">2</span><h3>${c.t('offrir.etapes.e2')}</h3><p>${c.t('offrir.etapes.e2texte')}</p></li>
        <li><span class="principe-num">3</span><h3>${c.t('offrir.etapes.e3')}</h3><p>${c.t('offrir.etapes.e3texte')}</p></li>
      </ol>
    </div>
    ${c.media({ nom: 'lea-coffret', alt: c.donnees.images['lea-coffret'].alt, classe: 'etapes-photo', ratio: '2 / 3', cadrage: '60% 40%', sizes: '(max-width: 760px) 70vw, 30vw', attrs: 'data-fx="parallaxe"' })}
  </div>
</section>

<section class="questions" id="questions">
  <div class="conteneur questions-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('offrir.questions.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.tb('offrir.questions.titre')}</h2>
    </div>
    <div class="questions-liste" data-anime="cascade">
      ${[1, 2, 3, 4].map((n) => html`<details class="pli"><summary>${c.t(`offrir.questions.q${n}`)}</summary><div class="pli-corps"><p>${c.t(`offrir.questions.r${n}`)}</p></div></details>`)}
    </div>
  </div>
</section>

${appelFinal(c, { cle: 'offrir' })}
`;
