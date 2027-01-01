// La liste des avis et la fenêtre pour en laisser un
import { $, creer } from './outils.js';
import { envoyerAvis } from './api.js';

export function lancerAvis({ avis }) {
  $('[data-avis-liste]').append(...avis.map(({ exemple, prenom, note, texte, reponse }) => creer('article', {},
    creer('p', { class: 'avis__source' }, exemple ? 'Exemple, à remplacer par un vrai avis' : `${prenom}, ${note} sur 5`),
    creer('blockquote', {}, `«\u00a0${texte}\u00a0»`),
    reponse ? creer('p', { class: 'avis__reponse' }, creer('strong', {}, 'Réponse de LS Custom'), reponse) : null)));

  const fenetre = $('[data-avis-fenetre]');
  const formulaire = $('[data-avis-formulaire]');
  const merci = $('[data-avis-merci]');
  const erreur = $('[data-avis-erreur]');

  $('[data-notes]').append(...[1, 2, 3, 4, 5].map((n) => creer('label', {},
    creer('input', { type: 'radio', name: 'note', value: n, 'aria-label': `${n} sur 5` }), String(n))));

  $('[data-avis-ouvrir]').addEventListener('click', () => {
    formulaire.reset();
    erreur.textContent = '';
    formulaire.hidden = false;
    merci.hidden = true;
    fenetre.showModal();
  });
  fenetre.querySelectorAll('[data-avis-fermer]').forEach((bouton) => bouton.addEventListener('click', () => fenetre.close()));
  fenetre.addEventListener('click', (e) => { if (e.target === fenetre) fenetre.close(); });

  formulaire.addEventListener('submit', async (e) => {
    e.preventDefault();
    const { note, prenom, texte } = Object.fromEntries(new FormData(formulaire));
    if (!note || !prenom.trim() || !texte.trim()) {
      erreur.textContent = !note ? 'Il manque ta note.' : !prenom.trim() ? 'Il manque ton prénom.' : 'Il manque ton avis.';
      return;
    }
    await envoyerAvis({ note: Number(note), prenom: prenom.trim(), texte: texte.trim() });
    formulaire.hidden = true;
    merci.hidden = false;
    $('button', merci).focus();
  });
}
