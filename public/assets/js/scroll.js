// Scroll doux (Lenis) et apparition des blocs
import { mouvementReduit } from './outils.js';

export function lancerScroll() {
  if (mouvementReduit.matches) return;

  if (window.Lenis) {
    const lenis = new window.Lenis({ autoRaf: true, lerp: 0.09, anchors: true });
    mouvementReduit.addEventListener('change', (e) => { if (e.matches) lenis.destroy(); });
  }

  document.documentElement.classList.add('anime');
  const observateur = new IntersectionObserver((entrees) => {
    for (const entree of entrees) {
      if (!entree.isIntersecting) continue;
      entree.target.classList.add('visible');
      observateur.unobserve(entree.target);
    }
  }, { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('[data-apparition]').forEach((bloc) => observateur.observe(bloc));
}
