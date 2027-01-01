// La caméra se déplace d'une partie de la trottinette à l'autre.
// Chaque vue est un arrêt dans une même suite d'images.
import { $, mouvementReduit } from './outils.js';
import { SuiteImages, aLApproche } from './suite-images.js';

const NOMBRE = 57;
const ARRETS = { ensemble: 0, pneus: 14, freins: 28, custom: 42, electrique: 56 };

export function creerZoom() {
  const canvas = $('[data-zoom]');
  const contexte = canvas.getContext('2d');
  const suite = new SuiteImages('assets/img/zoom', NOMBRE, () => dessiner());
  let position = ARRETS.ensemble;
  let animation = 0;

  function dessiner() {
    const image = suite.proche(Math.round(position));
    if (image) contexte.drawImage(image, 0, 0, canvas.width, canvas.height);
  }

  aLApproche(canvas, async () => {
    await suite.charger(Math.round(position));
    if (mouvementReduit.matches) Object.values(ARRETS).forEach((i) => suite.charger(i));
    else suite.chargerTout();
  });

  return function allerVers(vue, description) {
    const depart = position;
    const arrivee = ARRETS[vue];
    canvas.setAttribute('aria-label', description);
    cancelAnimationFrame(animation);
    if (mouvementReduit.matches) {
      position = arrivee;
      suite.charger(arrivee);
      dessiner();
      return;
    }
    const duree = 700 + Math.abs(arrivee - depart) * 14;
    const debut = performance.now();
    (function avancer(maintenant) {
      const t = Math.min(1, Math.max(0, (maintenant - debut) / duree));
      const doux = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      position = depart + (arrivee - depart) * doux;
      dessiner();
      if (t < 1) animation = requestAnimationFrame(avancer);
    })(debut);
  };
}
