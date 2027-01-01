// Le seul fichier qui sait d'où viennent les données.
// Phase 1 : un fichier JSON, et les formulaires n'envoient rien.
// Phase 2 : remplacer le contenu de ces fonctions par des appels au serveur.

export async function lireContenu() {
  const reponse = await fetch('data/contenu.json');
  if (!reponse.ok) throw new Error(`Contenu illisible (${reponse.status})`);
  return reponse.json();
}

export async function envoyerDemande(demande) {
  return { demonstration: true, demande };
}

export async function envoyerAvis(avis) {
  return { demonstration: true, avis };
}
