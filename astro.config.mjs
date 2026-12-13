import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkSauts from './src/lib/remark-sauts.mjs';

// Adresse du site et dossier de base.
// Si tu changes de pseudo GitHub, de nom de dépôt ou si tu achètes
// un nom de domaine, c'est ICI qu'il faudra modifier ces deux lignes.
export default defineConfig({
  site: 'https://orfraile.github.io',
  base: '/corollaire',
  trailingSlash: 'always',
  // Sauts de ligne libres dans les articles (voir src/lib/remark-sauts.mjs).
  // Il faut pour cela le moteur Markdown « unified » (paquet @astrojs/markdown-remark).
  markdown: { processor: unified({ remarkPlugins: [remarkSauts] }) },
});
