// Démarre la page d'accueil
import './entete.js';
import { lireContenu } from './api.js';
import { lancerScroll } from './scroll.js';
import { lancerMontage } from './montage.js';
import { lancerTarifs } from './tarifs.js';
import { lancerProbleme } from './probleme.js';
import { lancerGalerie } from './galerie.js';
import { lancerAvis } from './avis.js';
import { lancerRendezVous } from './rendezvous.js';

lancerMontage();

try {
  const contenu = await lireContenu();
  lancerTarifs(contenu);
  lancerProbleme(contenu);
  lancerGalerie(contenu);
  lancerAvis(contenu);
  lancerRendezVous(contenu);
} catch (erreur) {
  console.error(erreur);
  document.querySelector('[data-prestations]').textContent = 'Les tarifs ne se chargent pas. Recharge la page ou appelle le 06 59 27 66 03.';
}

// En dernier : les blocs créés au-dessus doivent exister pour s'animer
lancerScroll();
