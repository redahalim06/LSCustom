// Petites fonctions partagées

export const $ = (selecteur, parent = document) => parent.querySelector(selecteur);

// Crée un élément. Le texte passe par textContent : rien de ce qu'un visiteur
// écrit ne peut devenir du code HTML.
export function creer(balise, attributs = {}, ...enfants) {
  const element = document.createElement(balise);
  for (const [nom, valeur] of Object.entries(attributs)) {
    if (nom === 'onclick') element.addEventListener('click', valeur);
    else if (valeur !== null && valeur !== undefined) element.setAttribute(nom, valeur);
  }
  element.append(...enfants.filter((enfant) => enfant !== null && enfant !== undefined));
  return element;
}

export const prix = (montant) => (montant === null ? 'Sur devis' : `${montant} €`);

export const borner = (valeur, min = 0, max = 1) => Math.min(max, Math.max(min, valeur));

export const mouvementReduit = window.matchMedia('(prefers-reduced-motion: reduce)');
