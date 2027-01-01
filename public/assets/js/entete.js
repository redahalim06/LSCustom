// Menu du haut : fond sombre après l'accueil, se cache quand on descend
import { $ } from './outils.js';

const entete = $('[data-entete]');
const bouton = $('[data-menu]');
const accueil = $('[data-accueil]');
let precedent = window.scrollY;

function ouvrir(ouvert) {
  entete.classList.toggle('entete--ouverte', ouvert);
  bouton.setAttribute('aria-expanded', String(ouvert));
  bouton.textContent = ouvert ? 'Fermer' : 'Menu';
}

bouton.addEventListener('click', () => ouvrir(bouton.getAttribute('aria-expanded') !== 'true'));
entete.addEventListener('click', (e) => { if (e.target.closest('nav a')) ouvrir(false); });
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || bouton.getAttribute('aria-expanded') !== 'true') return;
  ouvrir(false);
  bouton.focus();
});

function suivre() {
  const y = window.scrollY;
  const ouvert = bouton.getAttribute('aria-expanded') === 'true';
  if (accueil) entete.classList.toggle('entete--pleine', y > accueil.offsetHeight - 90);
  if (Math.abs(y - precedent) < 6) return;
  entete.classList.toggle('entete--cachee', !ouvert && y > precedent && y > 200);
  precedent = y;
}
window.addEventListener('scroll', suivre, { passive: true });
suivre();
