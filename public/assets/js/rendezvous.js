// Le formulaire de rendez-vous, déjà rempli par les tarifs et le problème
import { $, creer } from './outils.js';
import { changerEtat, lireEtat, suivreEtat } from './etat.js';
import { envoyerDemande } from './api.js';

const TELEPHONE = /^(?:(?:\+|00)33|0)[1-9]\d{8}$/;

function prochainsJours(nombre, fermes) {
  const jours = [];
  const date = new Date();
  for (let essai = 0; jours.length < nombre && essai < 60; essai += 1) {
    date.setDate(date.getDate() + 1);
    if (!fermes.includes(date.getDay())) jours.push(new Date(date));
  }
  return jours;
}

const enFrancais = (date, options) => date.toLocaleDateString('fr-FR', options);

function groupe(zone, valeurs, contenu) {
  let choisi = null;
  const boutons = valeurs.map((valeur) => creer('button', {
    type: 'button',
    'aria-pressed': 'false',
    onclick: () => {
      choisi = choisi === valeur ? null : valeur;
      boutons.forEach((bouton, i) => bouton.setAttribute('aria-pressed', String(valeurs[i] === choisi)));
    },
  }, ...contenu(valeur)));
  zone.append(...boutons);
  return {
    lire: () => choisi,
    vider: () => { choisi = null; boutons.forEach((bouton) => bouton.setAttribute('aria-pressed', 'false')); },
  };
}

export function lancerRendezVous({ moments, joursFermes }) {
  const formulaire = $('[data-rdv]');
  const merci = $('[data-rdv-merci]');
  const probleme = $('[data-rdv-probleme]');
  const { modele, telephone } = formulaire.elements;

  const jour = groupe($('[data-jours]'), prochainsJours(5, joursFermes), (date) => [
    creer('small', {}, enFrancais(date, { weekday: 'short' }).replace('.', '')),
    creer('b', {}, String(date.getDate())),
  ]);
  const moment = groupe($('[data-moments]'), moments, (nom) => [nom]);

  probleme.addEventListener('input', () => changerEtat({ probleme: probleme.value }));

  suivreEtat((etat) => {
    const liste = [...etat.prestations, ...etat.symptomes];
    $('[data-rdv-liste]').textContent = (liste.join(', ') || 'Rien de sélectionné, explique ton problème plus bas.')
      + (etat.photo ? ' (avec une photo)' : '');
    if (probleme.value !== etat.probleme) probleme.value = etat.probleme;
  });

  function signaler(champ, message) {
    $(`#${champ.getAttribute('aria-describedby')}`).textContent = message;
    if (message) champ.setAttribute('aria-invalid', 'true');
    else champ.removeAttribute('aria-invalid');
    return !message;
  }

  function verifier() {
    const { prestations, symptomes } = lireEtat();
    const numero = telephone.value.replace(/[\s.\-()]/g, '');
    const resultats = [
      [modele, signaler(modele, modele.value.trim() ? '' : 'Il manque la marque ou le modèle.')],
      [telephone, signaler(telephone, TELEPHONE.test(numero) ? '' : numero ? 'Ce numéro ne semble pas bon.' : 'Il manque ton numéro.')],
      [probleme, signaler(probleme, prestations.length || symptomes.length || probleme.value.trim() ? '' : 'Choisis une réparation ou explique le problème.')],
    ];
    const premier = resultats.find(([, valide]) => !valide);
    premier?.[0].focus();
    return !premier;
  }

  // Une erreur affichée disparaît dès que le champ change
  formulaire.addEventListener('input', (e) => { if (e.target.hasAttribute('aria-invalid')) signaler(e.target, ''); });

  formulaire.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!verifier()) return;
    const etat = lireEtat();
    const date = jour.lire();
    const creneau = [date && enFrancais(date, { weekday: 'long', day: 'numeric', month: 'long' }), moment.lire()?.toLowerCase()].filter(Boolean).join(', ');
    await envoyerDemande({ modele: modele.value.trim(), telephone: telephone.value.trim(), creneau, prestations: etat.prestations, symptomes: etat.symptomes, probleme: etat.probleme.trim() });

    const lignes = [
      ['Trottinette', modele.value.trim()],
      ['Téléphone', telephone.value.trim()],
      ['Créneau', creneau || 'À voir avec l\'atelier'],
      ['Réparations', [...etat.prestations, ...etat.symptomes].join(', ')],
      ['Problème', etat.probleme.trim()],
      ['Photo', etat.photo && creer('img', { src: etat.photo.adresse, alt: 'Photo jointe à ta demande' })],
    ].filter(([, valeur]) => valeur);
    $('[data-rdv-recap]').replaceChildren(...lignes.map(([nom, valeur]) => creer('div', {}, creer('dt', {}, nom), creer('dd', {}, valeur))));
    formulaire.hidden = true;
    merci.hidden = false;
    merci.focus({ preventScroll: true });
    merci.scrollIntoView({ block: 'center' });
  });

  $('[data-rdv-recommencer]').addEventListener('click', () => {
    formulaire.reset();
    jour.vider();
    moment.vider();
    if (lireEtat().photo) URL.revokeObjectURL(lireEtat().photo.adresse);
    changerEtat({ prestations: [], symptomes: [], probleme: '', photo: null });
    merci.hidden = true;
    formulaire.hidden = false;
    modele.focus();
  });
}
