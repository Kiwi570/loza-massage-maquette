/* Pont entre les modules de la bibliothèque et le socle de la maquette : les modules appellent pret([...])
   et reçoivent GSAP, ScrollTrigger et les outils du socle (boucles, rafraîchissement), sans rien charger d'autre. */
import { rafraichir, boucle as boucleSocle } from '../socle/index.js?v=2';

const souris = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
export const socle = {
  get gsap() { return window.gsap || null; },
  get ScrollTrigger() { return window.ScrollTrigger || null; },
  get SplitText() { return window.SplitText || null; },
  Flip: null, OGL: null, lenis: null,
  get calme() { return false; },
  get souris() { return souris(); },
  get telephone() { return innerWidth < 700; },
  webgl() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } },
  rafraichir,
  /* Même signature que le socle des modules : fn(t, dt) en millisecondes. */
  boucle(el, fn) { let t = 0; const b = boucleSocle(el, (dt) => { t += dt * 1000; fn(t, dt * 1000); }); return { arreter() { b && b.arreter && b.arreter(); } }; },
  mesurer() {},
};
export async function pret() { return socle; }
