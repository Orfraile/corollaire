---
# ============================================================
#  MODÈLE D'ARTICLE : à copier, jamais à modifier directement
#  Tout ce qui commence par un # est un commentaire :
#  il est ignoré par le site.
# ============================================================

# OBLIGATOIRE : le titre, entre guillemets
titre: "Le titre de mon article"

# OBLIGATOIRE : la date au format ANNÉE-MOIS-JOUR (ex. : 2026-11-09)
date: 2026-11-09

# OBLIGATOIRE : le type. Usuels : texte, chronique, video, musique, playlist, photos.
# Tu peux AUSSI inventer le tien (poème, journal, entretien…) : il s'affichera tel quel.
# Pour choisir son nom affiché et son extension : voir src/lib/articles.ts
type: texte

# OBLIGATOIRE : le résumé affiché sur la page d'accueil (une ou deux phrases)
resume: "Un court résumé de l'article."

# FACULTATIF : les tags, entre crochets, séparés par des virgules
tags: [fiction, exemple]

# FACULTATIF : l'image de couverture, affichée dans la liste des articles.
# Mets le fichier image dans le MÊME dossier que ce fichier, puis écris ci-dessous
# son nom EXACT (le nom peut être celui que tu veux : ./mon-image.jpg).
# Pas de couverture ? Laisse ces deux lignes commentées (avec le # devant).
# couverture: ./couverture.jpg
# couvertureAlt: "Description courte de l'image, pour les personnes qui ne la voient pas"

# FACULTATIF, pour les chroniques : l'œuvre dont tu parles
# oeuvre: "Titre de l'œuvre, de l'auteur ou du groupe"

# FACULTATIF, pour video / musique / playlist : le lien à coller.
# Le lecteur apparaît dans l'article ; il ne se charge qu'au clic du visiteur.
# Liens acceptés : YouTube, Vimeo, Spotify, Deezer, SoundCloud.
# BANDCAMP : colle le lien « Intégrer » (dans Bandcamp : Partager > Intégrer),
#   plus précisément la partie src="..." du code, qui commence par
#   https://bandcamp.com/EmbeddedPlayer/...
# lien: "https://..."
#
# Plusieurs lecteurs dans le même article ? Utilise une liste :
# liens:
#   - "https://..."
#   - "https://..."

# FACULTATIF, pour les galeries (type photos) : la liste des photos.
# Mets les fichiers dans le dossier de l'article. Un clic sur une vignette l'agrandit.
# photos:
#   - fichier: ./photo-1.jpg
#     legende: "Ma légende (facultative)"
#     alt: "Description courte de la photo"
#   - fichier: ./photo-2.jpg

# BROUILLON PRIVÉ : ne mets pas ici « brouillon: true » (le dépôt GitHub est public,
# tout le monde pourrait lire le fichier). Écris plutôt ton article dans le dossier
# « brouillons » à la racine du projet : il reste sur ton ordinateur.
# Quand il est prêt, déplace son dossier dans src/content/articles/.
---

Écris ton article ici, sous le trait du dessus.

Un paragraphe, c'est du texte suivi d'une ligne vide.
Un simple retour à la ligne (touche Entrée)
est conservé tel quel : pratique pour les poèmes.


Chaque ligne vide EN PLUS d'une première ligne vide
ajoute une ligne d'espace.

Pour mettre en *italique*, entoure le mot d'étoiles. Pour du **gras**, mets-en deux.

## Un intertitre

Un intertitre commence par deux dièses et une espace.

### Un sous-titre

Un sous-titre, plus petit et d'un bleu plus clair, commence par trois dièses et une espace.

> Une citation commence par un chevron.
