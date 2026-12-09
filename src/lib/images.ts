import type { ImageMetadata } from 'astro';

// Toutes les images des articles et des brouillons, repérées automatiquement.
const articles = import.meta.glob<{ default: ImageMetadata }>(
  '/src/content/articles/**/*.{jpg,jpeg,png,webp,gif,avif,JPG,JPEG,PNG,WEBP,GIF,AVIF}',
  { eager: true }
);
const brouillons = import.meta.glob<{ default: ImageMetadata }>(
  '/brouillons/**/*.{jpg,jpeg,png,webp,gif,avif,JPG,JPEG,PNG,WEBP,GIF,AVIF}',
  { eager: true }
);

function indexer(modules: Record<string, { default: ImageMetadata }>) {
  const table = new Map<string, ImageMetadata>();
  for (const [chemin, module] of Object.entries(modules)) table.set(chemin.toLowerCase(), module.default);
  return table;
}
const sources = {
  articles: { base: '/src/content/articles/', table: indexer(articles) },
  brouillons: { base: '/brouillons/', table: indexer(brouillons) },
};

const dejaSignalees = new Set<string>();

// Retrouve l'image « nom » dans le dossier de l'article « idArticle ».
// - les majuscules et minuscules sont ignorées (Photo.JPG = photo.jpg) ;
// - si l'image est introuvable, on affiche un avertissement dans le terminal et le site continue sans elle.
export function trouverImage(idArticle: string, nom?: string, source: 'articles' | 'brouillons' = 'articles') {
  if (!nom) return undefined;
  const propre = nom.trim().replace(/\\/g, '/').replace(/^\.\//, '');
  const s = sources[source];
  const trouvee = s.table.get((s.base + idArticle + '/' + propre).toLowerCase());
  if (!trouvee) {
    const cle = `${source}/${idArticle}/${propre}`;
    if (!dejaSignalees.has(cle)) {
      dejaSignalees.add(cle);
      console.warn(
        `\n[Corollaire] Image introuvable : « ${nom} » (article « ${idArticle} »). ` +
          `Le fichier doit se trouver dans le dossier de l'article, avec exactement ce nom. L'image est ignorée.\n`
      );
    }
  }
  return trouvee;
}
