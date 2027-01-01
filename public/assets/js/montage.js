// La trottinette se monte pendant qu'on scrolle
import { $, borner, mouvementReduit } from './outils.js';
import { SuiteImages, aLApproche } from './suite-images.js';

const NOMBRE = 48;

export function lancerMontage() {
  const section = $('[data-montage]');
  const canvas = $('[data-montage-image]');
  const textes = [...section.querySelectorAll('[data-montage-texte]')];
  const contexte = canvas.getContext('2d');
  const suite = new SuiteImages('assets/img/montage', NOMBRE, () => demander());
  let attente = 0;

  function avancement() {
    if (mouvementReduit.matches) return 1;
    const zone = section.getBoundingClientRect();
    return borner(-zone.top / (zone.height - window.innerHeight));
  }

  function dessiner() {
    attente = 0;
    const p = avancement();
    // Les derniers 12 % du scroll laissent la machine finie à l'écran
    const montage = borner(p / 0.88);
    const etape = montage < 0.3 ? 0 : montage < 0.86 ? 1 : 2;
    textes.forEach((texte, i) => texte.classList.toggle('actif', i === etape));

    const image = suite.proche(Math.round(montage * (NOMBRE - 1)));
    const { width: l, height: h } = canvas;
    contexte.clearRect(0, 0, l, h);
    if (!image) return;
    const portrait = l < h;
    const grossir = portrait ? 1.2 + 0.65 * montage : 1.02;
    const echelle = Math.min(l / image.width, h / image.height) * grossir;
    const largeur = image.width * echelle;
    const hauteur = image.height * echelle;
    contexte.drawImage(image, (l - largeur) / 2, (h - hauteur) * (portrait ? 0.62 : 0.9), largeur, hauteur);
  }

  function demander() {
    if (!attente) attente = requestAnimationFrame(dessiner);
  }

  function dimensionner() {
    const densite = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * densite);
    canvas.height = Math.round(canvas.clientHeight * densite);
    demander();
  }

  function adapter() {
    section.classList.toggle('montage--fixe', mouvementReduit.matches);
    demander();
  }

  new ResizeObserver(dimensionner).observe(canvas);
  window.addEventListener('scroll', demander, { passive: true });
  mouvementReduit.addEventListener('change', () => { adapter(); suite.chargerTout(); });
  adapter();
  aLApproche(section, () => (mouvementReduit.matches ? suite.charger(NOMBRE - 1) : suite.chargerTout()));
}
