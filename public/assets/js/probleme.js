// « Tu ne sais pas ce qu'elle a ? » : symptômes, texte libre et photo
import { $, creer } from './outils.js';
import { basculer, changerEtat, lireEtat, suivreEtat } from './etat.js';

const TAILLE_MAX = 10 * 1024 * 1024;

export function lancerProbleme({ symptomes }) {
  const texte = $('[data-probleme]');
  const fichier = $('[data-photo]');
  const apercu = $('[data-photo-apercu]');
  const retirer = $('[data-photo-retirer]');
  const erreur = $('[data-photo-erreur]');

  const boutons = symptomes.map((symptome) => creer('button', {
    type: 'button',
    class: 'pastille',
    onclick: () => basculer('symptomes', symptome),
  }, symptome));
  $('[data-symptomes]').append(...boutons);

  texte.addEventListener('input', () => changerEtat({ probleme: texte.value }));

  function changerPhoto(photo) {
    if (lireEtat().photo) URL.revokeObjectURL(lireEtat().photo.adresse);
    changerEtat({ photo });
  }

  fichier.addEventListener('change', () => {
    const [choisi] = fichier.files;
    fichier.value = '';
    if (!choisi) return;
    erreur.textContent = '';
    if (!choisi.type.startsWith('image/')) erreur.textContent = 'Choisis une image.';
    else if (choisi.size > TAILLE_MAX) erreur.textContent = 'Cette photo est trop lourde : 10 Mo maximum.';
    else changerPhoto({ nom: choisi.name, adresse: URL.createObjectURL(choisi) });
  });
  retirer.addEventListener('click', () => { changerPhoto(null); fichier.focus(); });

  suivreEtat((etat) => {
    boutons.forEach((bouton) => bouton.setAttribute('aria-pressed', String(etat.symptomes.includes(bouton.textContent))));
    if (texte.value !== etat.probleme) texte.value = etat.probleme;
    apercu.hidden = !etat.photo;
    retirer.hidden = !etat.photo;
    if (etat.photo) apercu.src = etat.photo.adresse;
    else apercu.removeAttribute('src');
    $('[data-photo-texte]').textContent = etat.photo ? 'Changer la photo' : 'Ajouter une photo';
  });
}
