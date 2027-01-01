// Les photos des réalisations
import { $, creer } from './outils.js';

export function lancerGalerie({ realisations }) {
  $('[data-galerie]').append(...realisations.map(({ image, titre, description }) => creer('figure', { 'data-apparition': '' },
    creer('div', { class: 'galerie__cadre' }, creer('img', { src: image, alt: description, loading: 'lazy', width: 1440, height: 1040 })),
    creer('figcaption', {}, titre))));
}
