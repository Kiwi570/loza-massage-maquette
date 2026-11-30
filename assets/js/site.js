/* Effets propres à Loza Massage (« Entre pierre et peau »). Le socle gère l'ouverture, le voile, l'en-tête,
   les boucles et la bibliothèque d'effets ; ce fichier ne contient que ce qui est propre au client.
   Effets du plan (data-effet) : cinq-pierres, fumee, vapeur, formule, branche (trace du socle), eventail,
   galet-portrait, carte-cadeau, lampe. */
import { demarrer, boucle, versObjet, quand, rafraichir, aller } from './socle/index.js?v=2';
import { init as initTarifs } from './modules/tarifs-a-rouleaux.js?v=2';
import { init as initCarteCadeau } from './modules/carte-cadeau-qui-se-compose.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const params = new URLSearchParams(location.search);

/* ---------- Fumée et vapeur : volutes douces dessinées en canvas, pilotées par le temps écoulé ---------- */
function volutes(canvas, { nombre = 46, couleur = '255,250,240', montee = 70, ecart = 22, taille = 18, vie = 4.2, opacite = 0.08, sources = () => [[0.5, 0.8]] } = {}) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, srcs = [[0.5, 0.8]];
  const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
  const mesurer = () => {
    const r = canvas.getBoundingClientRect();
    w = Math.max(1, Math.round(r.width)); h = Math.max(1, Math.round(r.height));
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    try { srcs = sources(); } catch {}
  };
  mesurer();
  new ResizeObserver(mesurer).observe(canvas);
  window.addEventListener('load', mesurer, { once: true });
  const pts = Array.from({ length: nombre }, (_, i) => ({ age: (i / nombre) * vie, graine: Math.random() * 10, src: i }));
  boucle(canvas, (dt) => {
    ctx.clearRect(0, 0, w, h);
    const echelle = Math.min(1.5, Math.max(0.7, w / 520));
    for (const p of pts) {
      p.age += dt;
      if (p.age > vie) { p.age -= vie; p.graine = Math.random() * 10; }
      const k = p.age / vie;
      const o = srcs[p.src % srcs.length];
      /* Volute : la particule monte en ralentissant, ondule de plus en plus et s'élargit en pâlissant. */
      const x = o[0] * w + (Math.sin(p.graine + k * 4.2) * ecart * k + Math.sin(p.graine * 3 + k * 9) * 3) * echelle;
      const y = o[1] * h - (1 - (1 - k) * (1 - k)) * montee * echelle;
      const r = (taille * 0.5 + taille * 1.7 * k) * echelle;
      const a = opacite * Math.sin(Math.PI * Math.min(1, k * 1.05));
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${couleur},${a})`);
      g.addColorStop(0.6, `rgba(${couleur},${a * 0.45})`);
      g.addColorStop(1, `rgba(${couleur},0)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
  });
}

function fumees() {
  /* Palo Santo : le bâton fume à 42 % de la largeur et 70 % de la hauteur de la photo carrée ;
     le canvas déborde de 10 % de chaque côté et de 50 % au-dessus de la photo. */
  $$('canvas.fumee').forEach((c) => volutes(c, { sources: () => [[(0.1 + 0.42) / 1.2, (0.5 + 0.7) / 1.5]], nombre: 40, couleur: '255,252,246', montee: 230, ecart: 26, taille: 14, vie: 5.4, opacite: 0.12 }));
  /* Vapeur de l'appel final : au-dessus des pierres, calée dans le repère de l'image affichée. */
  const v = $('.appel-vapeur');
  if (v) {
    const img = v.parentElement.querySelector('img');
    const pierres = () => {
      const mobile = /-mobile-/.test(img?.currentSrc || '');
      const pts = mobile ? [[0.38, 0.66], [0.52, 0.64], [0.66, 0.67]] : [[0.44, 0.56], [0.56, 0.54], [0.68, 0.58]];
      return img && img.naturalWidth ? pts.map(([x, y]) => posDansImage(img, x, y).map((n) => n / 100)) : pts;
    };
    volutes(v, { sources: pierres, nombre: 54, couleur: '255,240,225', montee: 190, ecart: 30, taille: 22, vie: 5.4, opacite: 0.07 });
  }
}

/* ---------- Les cinq pierres : chaque soin qui passe allume sa pierre sur la photo ----------
   « Quel soin pour moi ? » : une intention (ou une pierre cliquée) prend la main sur le défilement,
   allume les pierres des soins conseillés et éclaire leurs cartes. Un second clic rend la main. */
function cinqPierres() {
  const vis = $('[data-effet="cinq-pierres"]');
  if (!vis) return;
  const section = vis.closest('.pierres');
  const lueurs = $$('.pierre-lueur', vis);
  const cartes = $$('.soin-carte[data-pierre]');
  const cles = cartes.map((c) => c.dataset.soin);
  const intentions = $$('.choix-soin-bouton');
  const pierres = $$('.pierre-bouton', vis);
  const reponse = $('[data-choix-reponse]');
  let choix = null;
  let rejouer = () => {};
  const allumer = (n) => {
    lueurs.forEach((l, i) => { l.classList.toggle('chaude', i <= n); l.classList.toggle('active', i === n); });
    cartes.forEach((c, i) => { c.classList.toggle('est-active', i === n); c.classList.toggle('chaude', i <= n); });
    vis.style.setProperty('--chaleur', String(Math.max(0, n + 1) / lueurs.length));
  };
  const auDefilement = (n) => { if (!choix) allumer(n); };

  const montrer = (soins, texte, source) => {
    choix = soins;
    section?.classList.add('en-choix');
    const idx = soins.map((k) => cles.indexOf(k)).filter((i) => i >= 0);
    lueurs.forEach((l, i) => { const on = idx.includes(i); l.classList.toggle('active', on); l.classList.toggle('chaude', on); });
    cartes.forEach((c, i) => { const on = idx.includes(i); c.classList.toggle('est-choisie', on); c.classList.toggle('chaude', on); c.classList.remove('est-active'); });
    vis.style.setProperty('--chaleur', '1');
    intentions.forEach((b) => b.setAttribute('aria-pressed', String(b === source)));
    pierres.forEach((b) => b.setAttribute('aria-pressed', String(b === source)));
    if (reponse) reponse.textContent = texte;
    /* La première carte conseillée vient à l'écran si elle n'y est pas déjà. */
    const premiere = cartes[Math.min(...idx)];
    if (premiere) {
      const r = premiere.getBoundingClientRect();
      if (r.top > innerHeight - 140 || r.bottom < 80) aller(premiere);
    }
  };
  const relacher = () => {
    choix = null;
    section?.classList.remove('en-choix');
    cartes.forEach((c) => c.classList.remove('est-choisie'));
    intentions.forEach((b) => b.setAttribute('aria-pressed', 'false'));
    pierres.forEach((b) => b.setAttribute('aria-pressed', 'false'));
    if (reponse) reponse.textContent = reponse.dataset.defaut || '';
    rejouer();
  };
  intentions.forEach((b) => b.addEventListener('click', () => {
    if (b.getAttribute('aria-pressed') === 'true') return relacher();
    montrer((b.dataset.soins || '').split(' ').filter(Boolean), b.dataset.reponse || '', b);
  }));
  pierres.forEach((b) => b.addEventListener('click', () => {
    if (b.getAttribute('aria-pressed') === 'true') return relacher();
    const i = Number(b.dataset.pierre);
    const nom = $('.soin-carte-nom', cartes[i])?.textContent || '';
    const modele = reponse?.dataset.modelePierre || '{nom}';
    montrer([cles[i]], modele.replace('{n}', String(i + 1)).replace('{nom}', nom), b);
  }));

  if (!gsap || !ST) { allumer(lueurs.length - 1); rejouer = () => allumer(lueurs.length - 1); return; }
  /* La photo monte doucement pendant la lecture (le visuel lui-même bouge au défilement). */
  gsap.fromTo(vis, { y: 24 }, { y: -24, ease: 'none', scrollTrigger: { trigger: '.pierres', start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px) and (min-height: 600px)', () => {
    let centres = [];
    let dernier = null;
    const maj = (self) => {
      dernier = self;
      const y = self.scroll() + innerHeight * 0.55;
      let n = -1;
      centres.forEach((c, i) => { if (y >= c) n = i; });
      auDefilement(n);
    };
    const st = ST.create({
      trigger: '.soins-cartes', start: 'top 85%', end: 'bottom 20%',
      onRefresh: (self) => { centres = cartes.map((c) => c.getBoundingClientRect().top + scrollY + c.offsetHeight * 0.35); maj(self); },
      onUpdate: maj,
    });
    rejouer = () => { if (dernier) maj(dernier); else allumer(-1); };
    return () => st.kill();
  });
  mm.add('(max-width: 760px), (max-height: 599px)', () => {
    let fini = false;
    const tl = gsap.timeline({ paused: true, onComplete: () => { fini = true; } });
    lueurs.forEach((_, i) => tl.call(() => auDefilement(i), null, i * 0.35));
    const st = ST.create({ trigger: vis, start: 'top 70%', once: true, onEnter: () => tl.play() });
    const sts = cartes.map((c) => ST.create({ trigger: c, start: 'top 75%', end: 'bottom 25%', toggleClass: 'est-active' }));
    rejouer = () => { allumer(fini ? lueurs.length - 1 : -1); };
    return () => { st.kill(); sts.forEach((s) => s.kill()); };
  });
}

/* ---------- Sommaire collant de la page Soins ----------
   Le clic pose la section juste sous le sommaire (en-tête caché en descendant, visible en remontant),
   et sur téléphone le lien du soin en cours de lecture reste visible dans la bande qui défile. */
function sommaireSoins() {
  const nav = $('.soins-sommaire');
  if (!nav) return;
  const ul = $('ul', nav);
  nav.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    const cible = a && document.querySelector(a.getAttribute('href'));
    if (!cible) return;
    e.preventDefault();
    e.stopPropagation();
    const haut = cible.getBoundingClientRect().top;
    const enteteH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--entete-h')) || 0;
    const marge = nav.offsetHeight + (haut > 0 ? 0 : enteteH) - 1;
    history.pushState(null, '', a.getAttribute('href'));
    aller(scrollY + haut - marge);
    if (!cible.hasAttribute('tabindex')) cible.setAttribute('tabindex', '-1');
    cible.focus({ preventScroll: true });
  });
  if (!ul) return;
  const centrer = () => {
    const a = $('[aria-current]', nav);
    if (!a || ul.scrollWidth <= ul.clientWidth) return;
    const li = a.closest('li') || a;
    ul.scrollTo({ left: li.offsetLeft - (ul.clientWidth - li.offsetWidth) / 2, behavior: 'smooth' });
  };
  new MutationObserver(centrer).observe(nav, { subtree: true, attributes: true, attributeFilter: ['aria-current'] });
}

/* ---------- Éventail des cinq soins (page Soins) ---------- */
function eventailArrivee(t0 = 0) {
  const liens = $$('.eventail-carte a');
  if (!liens.length || !gsap) return null;
  return gsap.fromTo(liens, { opacity: 0, y: 60, x: (i) => (2 - i) * 70, scale: 0.9 },
    { opacity: 1, y: 0, x: 0, scale: 1, duration: 0.9, ease: 'power3.out', stagger: { each: 0.06, from: 'center' }, delay: t0 });
}
function eventailDefilement() {
  const ul = $('[data-effet="eventail"]');
  if (!ul || !gsap || !ST) return;
  gsap.fromTo(ul, { y: 0, scale: 1 }, { y: -50, scale: 1.04, ease: 'none', scrollTrigger: { trigger: '.ouv-soins', start: 'top top', end: 'bottom top', scrub: 0.5 } });
}

/* ---------- Portrait de Léa : contour de galet qui respire, léger zoom au défilement ---------- */
function galetPortrait() {
  const fig = $('[data-effet="galet-portrait"]');
  if (!fig) return;
  boucle(fig, (dt, t) => {
    const a = Math.sin(t * 0.7), b = Math.cos(t * 0.55), c = Math.sin(t * 0.45 + 1);
    fig.style.borderRadius = `${48 + 4 * a}% ${52 - 4 * a}% ${50 + 3 * b}% ${50 - 3 * b}% / ${44 + 4 * c}% ${46 - 3 * b}% ${54 - 4 * c}% ${56 + 3 * b}%`;
  });
  if (gsap && ST) gsap.fromTo('.ouv-lea-galet', { scale: 1 }, { scale: 0.92, ease: 'none', scrollTrigger: { trigger: '.ouv-lea', start: 'top top', end: 'bottom top', scrub: 0.5 } });
}

/* ---------- Lampe du contact : halo qui respire, calé sur la lampe dans le repère de l'image ---------- */
function posDansImage(img, px, py) {
  const box = img.getBoundingClientRect();
  const nw = img.naturalWidth || 2, nh = img.naturalHeight || 3;
  const s = Math.max(box.width / nw, box.height / nh);
  const lw = nw * s, lh = nh * s;
  const [ox, oy] = getComputedStyle(img).objectPosition.split(' ').map((v) => parseFloat(v) / 100);
  const dx = (box.width - lw) * (isNaN(ox) ? 0.5 : ox), dy = (box.height - lh) * (isNaN(oy) ? 0.5 : oy);
  return [((dx + px * lw) / box.width) * 100, ((dy + py * lh) / box.height) * 100];
}
function lampe() {
  const halo = $('[data-effet="lampe"]');
  if (!halo) return;
  const img = halo.parentElement.querySelector('img');
  const caler = () => {
    if (!img || !img.naturalWidth) return;
    const mobile = /-mobile-/.test(img.currentSrc || '');
    /* Abat-jour : 46 % × 42 % de la photo entière, 46 % × 34 % du recadrage du téléphone (4:5). */
    const [x, y] = posDansImage(img, mobile ? 0.46 : 0.46, mobile ? 0.34 : 0.42);
    halo.style.setProperty('--hx', x + '%'); halo.style.setProperty('--hy', y + '%');
  };
  if (img) { img.complete ? caler() : img.addEventListener('load', caler, { once: true }); new ResizeObserver(caler).observe(img); }
  boucle(halo, (dt, t) => {
    const k = 0.5 + 0.5 * Math.sin(t * 1.3);
    halo.style.opacity = String(0.5 + 0.35 * k);
    halo.style.transform = `scale(${0.92 + 0.12 * k})`;
  });
}

/* ---------- Lueur de lampe sur la photo d'ouverture (accueil) et braise des petits galets ---------- */
function lueur() {
  const l = $('[data-effet="lueur"]');
  if (l) boucle(l, (dt, t) => {
    l.style.setProperty('--lx', `${42 + 18 * Math.sin(t * 0.23)}%`);
    l.style.setProperty('--ly', `${38 + 14 * Math.sin(t * 0.31 + 1)}%`);
    l.style.setProperty('--lo', String(0.65 + 0.3 * Math.sin(t * 0.7)));
  });
  $$('.ouv-info .galet-chaleur').forEach((g) => boucle(g, (dt, t) => { g.style.opacity = String(0.6 + 0.4 * Math.sin(t * 1.6)); }));
}

/* ---------- Panneaux dépliants (précautions, questions) : ouverture et fermeture animées ---------- */
function plis() {
  $$('details.pli').forEach((d) => {
    const s = d.querySelector('summary'), corps = d.querySelector('.pli-corps');
    if (!s || !corps || !gsap) return;
    s.addEventListener('click', (e) => {
      e.preventDefault();
      if (d.dataset.anime === '1') return;
      d.dataset.anime = '1';
      if (!d.open) {
        d.open = true;
        gsap.fromTo(corps, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.5, ease: 'power3.out', onComplete: () => { gsap.set(corps, { clearProps: 'height,opacity' }); d.dataset.anime = ''; rafraichir(); } });
      } else {
        gsap.to(corps, { height: 0, opacity: 0, duration: 0.4, ease: 'power3.inOut', onComplete: () => { d.open = false; gsap.set(corps, { clearProps: 'height,opacity' }); d.dataset.anime = ''; rafraichir(); } });
      }
    });
  });
}

/* ---------- Modules de la bibliothèque ---------- */
function modules() {
  $$('[data-module="tarifs-a-rouleaux"]').forEach((el) => initTarifs(el, {
    conseillee: el.dataset.conseilleeLibelle || 'Conseillée', choisie: el.dataset.choisieLibelle || 'Choisie',
  }).catch((e) => console.warn('[loza] tarifs', e)));
  const ccq = $('[data-module="carte-cadeau-qui-se-compose"]');
  if (ccq) {
    /* Bon prérempli depuis un soin (« Offrir ce soin » : ?soin=pierres). */
    const soin = params.get('soin');
    if (soin) {
      const r = $$('input[name="montant"]', ccq).find((x) => (x.dataset.soins || '').split(' ').includes(soin));
      if (r) r.checked = true;
    }
    let textes = {};
    try { textes = JSON.parse(ccq.dataset.textes || '{}'); } catch {}
    initCarteCadeau(ccq, { min: 20, max: 500, textes }).catch((e) => console.warn('[loza] carte cadeau', e));
  }
}

/* Formulaire du contact : une formule choisie (?formule=5 massages) devient le soin du message. */
function preremplirContact() {
  const f = params.get('formule');
  const sel = $('#f-soin');
  if (f && sel && [...sel.options].some((o) => o.value === f)) sel.value = f;
  const sujet = $('#f-sujet');
  if (f && sujet && !params.get('sujet')) sujet.value = 'rdv';
}

/* ---------- Ouverture ---------- */
const OUV = '.ouv-anime';
function poserFinal() {
  if (!gsap) return;
  gsap.set('.ouv-titre', { opacity: 1 });
  gsap.set('.ouv-ligne', { yPercent: 0, y: 0 });
  gsap.set(OUV, { opacity: 1, y: 0 });
  gsap.set('.eventail-carte a', { opacity: 1, x: 0, y: 0, scale: 1 });
}
function entreePage(tl, t0) {
  tl.set('.ouv-titre', { opacity: 1 }, 0);
  tl.fromTo('.ouv-ligne', { yPercent: 115, y: 0 }, { yPercent: 0, y: 0, duration: 0.85, stagger: 0.1, ease: 'power3.out' }, t0);
  tl.fromTo(OUV, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.07, ease: 'power3.out' }, t0 + 0.15);
  return tl;
}

demarrer({
  preparer() {
    modules();
    preremplirContact();
    cinqPierres();
    sommaireSoins();
    eventailDefilement();
    galetPortrait();
    lampe();
    lueur();
    plis();
    quand('pret', fumees);
  },
  /* Intro (< 3 s) : la branche se dessine, « Loza » se lève, la devise s'écrit, le galet rougeoie,
     puis il glisse jusqu'à l'objet d'ouverture de la page et le panneau s'ouvre en cercle depuis lui. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.intro-branche path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.85, stagger: 0.07, ease: 'power2.inOut' }, 0)
      .fromTo('.intro-lettre', { opacity: 0, scaleY: 0.2 }, { opacity: 1, scaleY: 1, duration: 0.5, stagger: 0.06 }, 0.3)
      .fromTo('.intro-devise', { opacity: 0, letterSpacing: '.6em' }, { opacity: 1, letterSpacing: '.32em', duration: 0.6 }, 0.62)
      .fromTo('.intro-galet', { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.45 }, 0.55)
      .fromTo('.intro-galet-chaleur', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.55, ease: 'power2.out' }, 0.75)
      .to('.intro-branche, .intro-nom, .intro-devise', { opacity: 0, duration: 0.25 }, 1.18);
    versObjet(tl, { a: 1.22, duree: 0.45, ouverture: 0.72 });
    entreePage(tl, 1.72);
    const ev = $$('.eventail-carte a');
    if (ev.length) tl.add(eventailArrivee(), 1.85);
    return tl;
  },
  etatFinal() { poserFinal(); },
  /* Arrivée par un lien interne : la page se découvre pendant que le voile se retire. */
  arrivee() {
    if (!gsap) return;
    entreePage(gsap.timeline({ delay: 0.12 }), 0);
    eventailArrivee(0.2);
  },
});
