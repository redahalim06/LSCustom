# LS Custom : architecture du site

Version 1, 1er janvier 2027. Validée le jour même.

## 1. Le plan en deux phases

| | Phase 1 : le visuel | Phase 2 : le backend |
|---|---|---|
| Quand | Maintenant | Seulement s'il accepte l'idée du site |
| But | Un vrai site à lui montrer, avec un lien | Un site qu'il gère tout seul |
| Contenu | Toutes les pages, les animations, le footer, les pages légales | Serveur, base de données, `.env`, espace admin |
| Données | Un fichier de contenu avec des exemples | Ses vrais prix, photos, avis et rendez-vous |
| Formulaires | Ils fonctionnent à l'écran, mais n'envoient rien, et le site le dit | Les demandes arrivent dans son admin |

La phase 1 est construite pour que la phase 2 se branche dessus sans refaire le site.

## 2. Les technos

- **HTML, CSS et JavaScript simples.** Pas de framework, pas d'étape de compilation : on ouvre, on modifie, ça marche.
- **Lenis**, une petite bibliothèque libre, pour le scroll doux. Elle est copiée dans le projet, donc rien à charger d'un autre site.
- **Polices hébergées dans le projet**, pour la vitesse et pour ne pas envoyer les visiteurs chez Google.
- **Phase 2 :** Node.js avec Express et une base SQLite (un simple fichier, facile à sauvegarder).

## 3. Les dossiers

```
LSCustom/
├── README.md                  comment lancer et modifier le site
├── .gitignore
├── .github/workflows/pages.yml   met public/ en ligne à chaque envoi
├── .env.example               modèle des réglages secrets (phase 2)
├── docs/
│   ├── ARCHITECTURE.md
│   └── CHARTE-GRAPHIQUE.md
├── public/                    tout ce que voit le visiteur
│   ├── index.html
│   ├── mentions-legales.html
│   ├── conditions-utilisation.html
│   ├── confidentialite.html
│   ├── 404.html
│   ├── data/
│   │   └── contenu.json       prix, catégories, avis, infos : un seul endroit
│   └── assets/
│       ├── css/
│       │   ├── tokens.css     couleurs, tailles, espacements de la charte
│       │   ├── base.css       styles communs : texte, boutons, champs
│       │   ├── sections.css   chaque partie de l'accueil
│       │   └── legal.css      pages légales
│       ├── js/
│       │   ├── main.js          démarre tout
│       │   ├── api.js           lit les données (fichier en phase 1, serveur en phase 2)
│       │   ├── etat.js          ce que le client a choisi, partagé entre les sections
│       │   ├── entete.js        menu du haut
│       │   ├── scroll.js        scroll doux et apparitions
│       │   ├── suite-images.js  charge les images d'animation
│       │   ├── montage.js       la trottinette qui se monte au scroll
│       │   ├── zoom.js          la caméra des tarifs
│       │   ├── tarifs.js        catégories, sélection, total
│       │   ├── probleme.js      « explique ton problème »
│       │   ├── rendezvous.js    le formulaire
│       │   ├── galerie.js       les réalisations
│       │   ├── avis.js
│       │   └── outils.js        petites fonctions partagées
│       ├── img/               images fixes et images d'animation
│       ├── fonts/
│       └── vendor/            Lenis
└── server/                    phase 2, absent pour l'instant
    ├── index.js
    ├── config.js              lit le .env
    ├── db.js
    ├── auth.js
    └── routes/
```

**La règle importante :** seul `api.js` sait d'où viennent les données. En phase 2, on change ce fichier et le reste ne bouge pas.

## 4. La page d'accueil, dans l'ordre

1. **Accueil :** le garage, l'enseigne allumée, son slogan, les boutons rendez-vous et téléphone.
2. **Le montage :** la trottinette arrive en pièces et se monte pendant qu'on scrolle. Les phares s'allument à la fin. C'est son slogan en images.
3. **Tarifs :** les catégories, les prix et le total. L'image zoome sur la partie choisie.
4. **Explique ton problème :** pour le client qui ne sait pas ce qu'il lui faut (voir plus bas).
5. **Réalisations :** ses photos.
6. **Avis.**
7. **Rendez-vous :** la liste et le problème déjà remplis, le jour, le moment.
8. **Footer.**

## 5. Les animations

| Animation | Ce qu'on voit | Comment |
|---|---|---|
| Scroll doux | La page glisse au lieu de sauter | Lenis |
| Apparitions | Les blocs montent légèrement en entrant à l'écran | Une seule fois par bloc, 0,6 s |
| Montage | Les pièces s'assemblent selon la position du scroll | Environ 48 images 3D calculées d'avance |
| Zoom tarifs | La caméra se déplace vraiment vers les pneus, les freins, le plateau ou l'écran | Environ 57 images 3D calculées d'avance |

- Les images sont chargées juste avant d'en avoir besoin, pour que l'accueil reste rapide.
- Si le visiteur a demandé moins d'animations sur son appareil, on affiche directement l'image finale.

## 6. « Explique ton problème »

Placé juste sous les tarifs, avec la question « Tu ne sais pas ce qu'elle a ? » :

- des boutons rapides : ne s'allume plus, n'avance plus, freine mal, fait un bruit bizarre, batterie faible ;
- une zone de texte libre ;
- une photo, si le client veut.

Ce qu'il écrit se retrouve tout seul dans le formulaire de rendez-vous. Il ne tape rien deux fois.

## 7. Le footer et les pages légales

Le footer a quatre colonnes : la marque et le slogan, la navigation, le contact, les liens légaux.

| Page | Ce qu'elle contient | Ce qu'il manque |
|---|---|---|
| Mentions légales | Qui édite le site, qui l'héberge | Nom et prénom avec « EI » s'il est entrepreneur individuel, adresse, e-mail, numéro d'immatriculation au RNE, TVA s'il y en a une |
| Conditions d'utilisation | Les règles du site, les prix donnés à titre indicatif | Sa validation |
| Confidentialité | Quelles données, pourquoi, combien de temps, comment les faire supprimer | La durée de conservation |

Les informations manquantes seront écrites « [À compléter] ». Je n'invente rien. Ces mentions sont obligatoires pour un site professionnel ([service-public](https://entreprendre.service-public.gouv.fr/vosdroits/F37351)), donc elles doivent être remplies avant le vrai lancement.

Pas de bandeau cookies : le site n'utilise aucun traceur.

## 8. GitHub et le lien public

- Le lien serait `https://redahalim06.github.io/LSCustom/`, mis à jour à chaque modification.
- Avec un compte GitHub gratuit, ce lien demande un dépôt **public** ([documentation GitHub](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)). Le code et son numéro de téléphone seraient donc visibles par ceux qui tombent dessus.
- Pour protéger la surprise, le site demandera à Google de ne pas l'afficher dans les résultats jusqu'au lancement.
- GitHub n'affiche que des pages fixes. C'est parfait pour la phase 1. Le backend de la phase 2 aura besoin d'un autre hébergeur.

## 9. Le fichier .env

En phase 1, il n'y a aucun secret, donc rien à mettre dedans. Le modèle `.env.example` est prêt pour la suite :

```
PORT=3000
ADMIN_PASSWORD=
SESSION_SECRET=
DATABASE_FILE=./data/lscustom.db
```

Le vrai `.env` ne part jamais sur GitHub : il est bloqué par `.gitignore`.

## 10. L'admin, plus tard

- **Golden Layout :** des panneaux (rendez-vous, prix, photos, avis) qu'il déplace et redimensionne comme il veut sur ordinateur.
- **Sur téléphone :** de simples onglets, car des panneaux déplaçables y sont impraticables.
- **Ce qu'il y fait :** accepter ou refuser une demande, répondre, suivre une réparation, changer les prix, ajouter des photos, publier les avis.
- **Sécurité :** mot de passe jamais stocké en clair, connexion limitée en nombre d'essais, envois vérifiés par le serveur.

## 11. Ce qui dira que la phase 1 est finie

- Tout marche sur téléphone, tablette et ordinateur.
- Tout s'utilise au clavier et les textes sont assez contrastés.
- Aucune erreur dans la console du navigateur, aucun lien mort.
- Chaque exemple (prix, avis, photos) est signalé comme exemple.
