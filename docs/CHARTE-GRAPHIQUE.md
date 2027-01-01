# LS Custom : charte graphique

Version 1, 1er janvier 2027.

## 1. L'idée

**Un atelier haut de gamme, la nuit.** Une seule belle machine, bien éclairée, et presque rien autour.

Trois mots pour décider : **luxueux, épuré, moderne.** Si un élément ne sert à rien, on l'enlève.

- **Slogan :** « Tu viens en épave, tu repars en bécane. »
- **Nom affiché :** LS CUSTOM
- **Le clin d'œil à GTA :** le garage, le rideau métallique et l'enseigne lumineuse. Jamais le logo, la police ni les images du jeu, qui appartiennent à Rockstar.

## 2. Le logo

Provisoire, en attendant le sien : le nom écrit en **Archivo Expanded ExtraBold**, en majuscules.

- Blanc sur fond sombre, graphite sur fond clair. Jamais en cuivre, jamais en dégradé.
- Espace vide autour : au moins la hauteur du « L ».
- Largeur minimale : 96 px à l'écran.
- L'enseigne lumineuse n'existe que dans les images 3D. Ce n'est pas le logo.

## 3. Les couleurs

### Principales

| Nom | Code | Où |
|---|---|---|
| Graphite | `#161618` | Textes, boutons principaux, sections sombres |
| Blanc cassé | `#F4F3F1` | Fond principal, boutons sur fond sombre |
| Blanc | `#FFFFFF` | Fond de certaines sections, cartes |
| Cuivre | `#9C6743` | Case cochée, petits détails |

### Secondaires

| Nom | Code | Où |
|---|---|---|
| Graphite clair | `#252527` | Boutons de choix sur fond sombre |
| Gris texte | `#6A6763` | Texte secondaire sur fond clair |
| Gris clair texte | `#BDB9B4` | Texte secondaire sur fond sombre |
| Sable | `#E7E4E0` | Boutons de catégorie non choisis |
| Filet | `#DEDBD7` | Lignes de séparation |
| Cuivre foncé | `#8A5A3A` | Liens au survol sur fond clair |
| Cuivre lumière | `#B9805A` | Contour du clavier (focus), détails sur fond sombre |

### États

| État | Texte | Fond |
|---|---|---|
| Réussi, prête | `#2C4A33` | `#E0EAE1` |
| En cours | `#6E4527` | `#F1E4D9` |
| Erreur, refus | `#8F3A30` | `#F1E0DD` |

### Les règles

- **Dosage :** environ 60 % de clair, 35 % de graphite, 5 % de cuivre au maximum.
- **Le cuivre est un bijou.** Il signale un choix ou un détail. Jamais un grand fond, jamais un gros titre.
- **Interdits :** jaune vif, bleu électrique, violet, néon coloré, dégradés décoratifs.

### Lisibilité vérifiée

Le minimum recommandé pour un texte courant est 4,5.

| Texte sur fond | Contraste |
|---|---|
| Graphite sur blanc cassé | 16,3 |
| Gris texte sur blanc cassé | 5,1 |
| Gris clair texte sur graphite | 9,3 |
| Blanc sur cuivre | 4,7 |
| Cuivre foncé sur blanc cassé | 5,3 |
| Cuivre sur blanc cassé | 4,3 : **pas pour du texte courant**, utiliser le cuivre foncé |

## 4. Les polices

**Manrope** pour tout le site, **Archivo Expanded** pour le nom seulement. Les deux sont libres et gratuites.

| Usage | Taille ordinateur | Taille téléphone | Graisse | Interligne |
|---|---|---|---|---|
| Slogan | 62 px | 33 px | 500 | 1,06 |
| Titre de section | 56 px | 34 px | 500 | 1,08 |
| Citation, avis | 34 px | 24 px | 500 | 1,32 |
| Prix total | 38 px | 38 px | 500 | 1,25 |
| Ligne de tarif | 18 px | 18 px | 500 | 1,6 |
| Texte courant | 17 px | 17 px | 400 | 1,6 |
| Petit texte | 15 px | 15 px | 400 | 1,5 |

- Grands titres resserrés : espacement de -0,035 em.
- Jamais de texte sous 14 px.
- Pas de titres tout en majuscules. Seul le nom LS CUSTOM l'est.
- Les prix utilisent des chiffres de même largeur, pour bien s'aligner.

## 5. Les espaces et les formes

- **Base de 4 px :** 4, 8, 12, 16, 20, 28, 44, 72, 128.
- **Largeur du contenu :** 1 240 px au maximum, avec 28 px de marge de chaque côté.
- **Entre les sections :** 128 px sur ordinateur, 72 px sur téléphone.
- **Arrondis :** images 20 px, choix de jour 12 px, boutons complètement arrondis.
- **Pas d'ombre portée** sur les blocs. La profondeur vient des images et des fonds.

## 6. Les éléments

| Élément | Règle |
|---|---|
| Bouton principal | Graphite sur clair, blanc cassé sur sombre. Un seul par zone |
| Bouton secondaire | Transparent, contour fin de 1 px |
| Catégories | Pastilles sable, graphite quand elle est choisie |
| Ligne de tarif | Rond à cocher, nom, prix à droite, filet en dessous |
| Champ de formulaire | Une simple ligne en dessous, titre au-dessus toujours visible |
| Icônes | Trait fin et uni, jamais d'emoji |

Toute zone à toucher fait au moins 44 px de haut.

## 7. Les images

- **Deux ambiances seulement :** le garage sombre pour l'accueil, le studio gris clair pour les détails.
- **La machine :** graphite satiné, pièces en cuivre, marquage LS CUSTOM sur le plateau.
- **Une seule trottinette par image,** avec du vide autour.
- **Ses vraies photos :** fond simple, lumière douce, machine entière ou gros plan net. Pas de filtre, pas de texte dessus.
- Tant que ce sont des images 3D, le site écrit qu'il s'agit d'illustrations.

## 8. Le mouvement

- **Lent et précis,** comme une caméra de pub de voiture. Jamais de rebond.
- **Durées :** 0,2 s au survol, 0,6 s pour une apparition, environ 0,9 s pour un zoom.
- **Courbe :** `cubic-bezier(0.22, 1, 0.36, 1)`, rapide au début et douce à la fin.
- **Une seule grande animation à l'écran à la fois.**
- Tout se coupe si le visiteur a demandé moins d'animations.

## 9. Le ton

On tutoie, on parle simplement, on est direct. Comme lui, mais sans faute.

| Oui | Non |
|---|---|
| « Choisis, on s'occupe du reste. » | « Découvrez nos solutions de mobilité » |
| « On te garde une place. » | « Veuillez soumettre votre requête » |
| « Il manque ton numéro. » | « Erreur : champ invalide » |

Les pages légales vouvoient et restent sérieuses.

## 10. Pour le code

```css
:root {
  --graphite: #161618;
  --graphite-clair: #252527;
  --blanc-casse: #F4F3F1;
  --blanc: #FFFFFF;
  --cuivre: #9C6743;
  --cuivre-fonce: #8A5A3A;
  --cuivre-lumiere: #B9805A;
  --gris-texte: #6A6763;
  --gris-texte-clair: #BDB9B4;
  --sable: #E7E4E0;
  --filet: #DEDBD7;

  --police: "Manrope", Arial, sans-serif;
  --police-logo: "Archivo", Arial, sans-serif;

  --rayon-image: 20px;
  --rayon-choix: 12px;
  --rayon-bouton: 99px;

  --courbe: cubic-bezier(0.22, 1, 0.36, 1);
  --duree-survol: 0.2s;
  --duree-apparition: 0.6s;
  --duree-zoom: 0.9s;
}
```
