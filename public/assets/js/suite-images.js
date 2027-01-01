// Charge une suite d'images numérotées (000.webp, 001.webp...) et donne
// la plus proche déjà prête, pour que l'animation ne se bloque jamais.

export class SuiteImages {
  constructor(dossier, nombre, quandPrete) {
    this.dossier = dossier;
    this.images = new Array(nombre).fill(null);
    this.demandees = new Set();
    this.quandPrete = quandPrete;
  }

  charger(index) {
    if (this.demandees.has(index)) return Promise.resolve();
    this.demandees.add(index);
    const image = new Image();
    image.src = `${this.dossier}/${String(index).padStart(3, '0')}.webp`;
    return image.decode().then(
      () => { this.images[index] = image; this.quandPrete?.(index); },
      () => { this.demandees.delete(index); },
    );
  }

  // D'abord une image sur huit, puis celles du milieu : on a vite un aperçu complet
  async chargerTout() {
    const ordre = [];
    for (const pas of [8, 4, 2, 1]) {
      for (let i = 0; i < this.images.length; i += pas) if (!ordre.includes(i)) ordre.push(i);
    }
    const ouvriers = Array.from({ length: 6 }, async () => {
      while (ordre.length) await this.charger(ordre.shift());
    });
    await Promise.all(ouvriers);
  }

  proche(index) {
    for (let ecart = 0; ecart < this.images.length; ecart += 1) {
      const image = this.images[index - ecart] ?? this.images[index + ecart];
      if (image) return image;
    }
    return null;
  }
}

// Lance une fonction une seule fois, quand l'élément approche de l'écran
export function aLApproche(element, fonction, marge = '100% 0px') {
  const observateur = new IntersectionObserver((entrees) => {
    if (!entrees.some((entree) => entree.isIntersecting)) return;
    observateur.disconnect();
    fonction();
  }, { rootMargin: marge });
  observateur.observe(element);
}
