# LS Custom

Site vitrine de LS Custom, atelier de réparation et de custom de trottinettes à Sartrouville.

**En ligne :** https://redahalim06.github.io/LSCustom/

## Où en est le projet

Phase 1, le visuel. Les prix, les avis et les photos sont des exemples, et les formulaires n'envoient rien.
Le serveur et l'espace admin viendront en phase 2.

## Lancer le site sur son ordinateur

Le site a besoin d'un petit serveur local (ouvrir `index.html` directement ne marche pas).

```
cd public
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000

## Modifier le site

| Pour changer | Fichier |
|---|---|
| Les prix, les catégories, les avis, les jours fermés | `public/data/contenu.json` |
| Les couleurs et les polices | `public/assets/css/tokens.css` |
| Les textes de l'accueil | `public/index.html` |
| Les informations légales, entre crochets | `public/mentions-legales.html` et `public/confidentialite.html` |
| Le téléphone | chercher `659276603` et `06 59 27 66 03` dans `public/` |

Chaque envoi sur la branche `main` met le site en ligne tout seul.

## Avant le lancement

- Remplir tous les passages entre crochets.
- Mettre les vrais prix, photos et avis.
- Retirer la ligne `robots` en haut de chaque page HTML pour que Google affiche le site.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Charte graphique](docs/CHARTE-GRAPHIQUE.md)
- Scroll doux : [Lenis](https://github.com/darkroomengineering/lenis), licence MIT
- Polices : Manrope et Archivo, licence SIL Open Font
