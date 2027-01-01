// Ce que le client a choisi, partagé entre les tarifs, le problème et le rendez-vous

const etat = { prestations: [], symptomes: [], probleme: '', photo: null };
const abonnes = new Set();

export const lireEtat = () => etat;

export function changerEtat(changements) {
  Object.assign(etat, changements);
  abonnes.forEach((fonction) => fonction(etat));
}

export function suivreEtat(fonction) {
  abonnes.add(fonction);
  fonction(etat);
}

// Ajoute ou retire un élément d'une des listes
export function basculer(liste, element) {
  const actuelle = etat[liste];
  changerEtat({
    [liste]: actuelle.includes(element) ? actuelle.filter((e) => e !== element) : [...actuelle, element],
  });
}
