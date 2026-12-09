// Petit plugin pour le texte des articles :
//  1. un simple retour à la ligne (touche Entrée) est conservé tel quel ;
//  2. chaque ligne vide EN PLUS d'une ligne vide simple ajoute une ligne d'espace.
// (Sans ce plugin, Markdown fusionne les lignes d'un même paragraphe et ignore les lignes vides en trop.)

const IGNORES = ['code', 'inlineCode', 'html'];

function retoursALaLigne(parent) {
  if (!parent.children) return;
  const sortie = [];
  for (const enfant of parent.children) {
    if (enfant.type === 'text' && enfant.value.includes('\n')) {
      let valeur = enfant.value;
      const precedent = sortie[sortie.length - 1];
      // Après un <br /> écrit à la main, on n'ajoute pas un second retour à la ligne
      if (precedent && precedent.type === 'html' && /<br\s*\/?>\s*$/i.test(precedent.value)) {
        valeur = valeur.replace(/^\n/, '');
      }
      valeur.split('\n').forEach((morceau, i) => {
        if (i > 0) sortie.push({ type: 'break' });
        if (morceau) sortie.push({ type: 'text', value: morceau });
      });
    } else {
      if (!IGNORES.includes(enfant.type)) retoursALaLigne(enfant);
      sortie.push(enfant);
    }
  }
  parent.children = sortie;
}

function lignesVides(racine) {
  const sortie = [];
  racine.children.forEach((noeud, i) => {
    const avant = racine.children[i - 1];
    if (avant && avant.position && noeud.position) {
      const vides = noeud.position.start.line - avant.position.end.line - 1;
      for (let k = 1; k < vides; k++) {
        sortie.push({ type: 'html', value: '<div class="saut" aria-hidden="true"></div>' });
      }
    }
    sortie.push(noeud);
  });
  racine.children = sortie;
}

export default function remarkSauts() {
  return (arbre) => {
    lignesVides(arbre); // d'abord : les positions d'origine sont encore exactes
    retoursALaLigne(arbre);
  };
}
