import { getCollection } from 'astro:content';

// ============================================================
//  LES TYPES D'ARTICLES
//  Dans l'en-tête d'un article, tu peux écrire n'importe quel type :
//  type: poème   ou   type: journal   ou   type: entretien …
//  Il s'affichera tel quel, avec une majuscule, et le « nom de fichier »
//  de la barre de titre aura l'extension .txt.
//
//  Pour choisir toi-même le nom affiché et l'extension d'un type,
//  ajoute une ligne dans la liste ci-dessous. La clé est le type écrit
//  en minuscules, sans accents (poème → poeme).
// ============================================================
export const TYPES: Record<string, { libelle: string; extension: string }> = {
  texte: { libelle: 'Texte', extension: 'txt' },
  chronique: { libelle: 'Chronique', extension: 'doc' },
  video: { libelle: 'Vidéo', extension: 'avi' },
  musique: { libelle: 'Musique', extension: 'mp3' },
  playlist: { libelle: 'Playlist', extension: 'm3u' },
  photos: { libelle: 'Photos', extension: 'jpg' },
  // Exemples de types ajoutés (retire les // pour les activer) :
  // poeme: { libelle: 'Poème', extension: 'txt' },
  // journal: { libelle: 'Journal', extension: 'log' },
  // entretien: { libelle: 'Entretien', extension: 'wav' },
};

function cleType(type: string) {
  return type
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-');
}

// Le nom affiché pour un type (« poème » devient « Poème » s'il n'est pas dans la liste).
export function libelleType(type: string) {
  const connu = TYPES[cleType(type)];
  if (connu) return connu.libelle;
  const brut = type.trim().replace(/-/g, ' ');
  return brut.charAt(0).toUpperCase() + brut.slice(1);
}

// L'extension du « nom de fichier » affiché dans la barre de titre (.txt par défaut).
export function extensionType(type: string) {
  return TYPES[cleType(type)]?.extension ?? 'txt';
}

// Tous les articles publiés (sans les brouillons), du plus récent au plus ancien.
export async function getArticles() {
  const all = await getCollection('articles', ({ data }) => !data.brouillon);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(d: Date) {
  return d.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatDateCourte(d: Date) {
  return d.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
