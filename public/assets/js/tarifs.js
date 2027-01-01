// Catégories, prestations à cocher et total
import { $, creer, prix } from './outils.js';
import { basculer, lireEtat, suivreEtat } from './etat.js';
import { creerZoom } from './zoom.js';

const COCHE = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.500 6.300 12 13.500 4" fill="none" stroke="#fff" stroke-width="2"/></svg>';

export function lancerTarifs({ categories }) {
  const zoneCategories = $('[data-categories]');
  const zonePrestations = $('[data-prestations]');
  const toutes = categories.flatMap((categorie) => categorie.prestations);
  const allerVers = creerZoom();
  let active = categories[0];

  const boutons = categories.map((categorie) => creer('button', {
    type: 'button',
    class: 'pastille',
    onclick: () => { choisir(categorie); allerVers(categorie.id, categorie.vue); },
  }, categorie.nom));
  zoneCategories.append(...boutons);

  function choisir(categorie) {
    active = categorie;
    boutons.forEach((bouton, i) => bouton.setAttribute('aria-pressed', String(categories[i] === categorie)));
    zonePrestations.replaceChildren(...categorie.prestations.map((prestation) => {
      const rond = creer('span', { class: 'ligne__rond' });
      rond.innerHTML = COCHE;
      return creer('li', {}, creer('button', {
        type: 'button',
        class: 'ligne',
        'data-nom': prestation.nom,
        onclick: () => basculer('prestations', prestation.nom),
      }, rond, creer('span', { class: 'ligne__nom' }, prestation.nom), creer('span', { class: 'ligne__prix' }, prix(prestation.prix))));
    }));
    afficher(lireEtat());
  }

  function afficher({ prestations }) {
    zonePrestations.querySelectorAll('.ligne').forEach((ligne) => {
      ligne.setAttribute('aria-pressed', String(prestations.includes(ligne.dataset.nom)));
    });
    const choisies = toutes.filter((prestation) => prestations.includes(prestation.nom));
    const total = choisies.reduce((somme, prestation) => somme + (prestation.prix ?? 0), 0);
    const surDevis = choisies.some((prestation) => prestation.prix === null);
    $('[data-total]').textContent = surDevis && total === 0 ? 'Sur devis' : `${total} €`;
    $('[data-total-texte]').textContent = choisies.length === 0
      ? 'Rien de sélectionné'
      : `${choisies.length} ${choisies.length > 1 ? 'réparations' : 'réparation'}, total estimé${surDevis && total > 0 ? ' hors devis' : ''}`;
  }

  choisir(active);
  suivreEtat(afficher);

  // Le premier zoom part quand le visiteur arrive sur les tarifs
  const observateur = new IntersectionObserver(([entree]) => {
    if (!entree.isIntersecting) return;
    observateur.disconnect();
    allerVers(active.id, active.vue);
  }, { threshold: 0.6 });
  observateur.observe($('[data-zoom]'));
}
