import type { EditorMessages } from '../en';
import { count } from './language';

export const openSource: EditorMessages['openSource'] = {
  loading: 'Chargement…',
  loadFailed: 'Impossible de charger le statut open source.',
  hint: (tool) => (
    <>
      La publication rend toutes les versions du code de cette lambda accessibles au public : chacun peut les lire, leur
      attribuer une étoile et les télécharger sous la licence choisie. Les données d’exécution ne sont jamais incluses.
      Seule une personne disposant de la clé d’édition (ou un agent utilisant {tool}) peut publier ou dépublier le code.
    </>
  ),
  hintSimple:
    'La publication permet à chacun de consulter comment votre application est conçue et de la réutiliser sous la licence choisie. Les données de votre application restent privées, et vous pouvez annuler la publication à tout moment.',
  open: 'Ouvrir la page du code source',
  switch: 'Publier le code source',
  publishedNow: (license) => `Publié sous ${license}. Chacun peut consulter et télécharger le code.`,
  off: 'Privé. Personne ne peut voir le code tant que vous ne le publiez pas.',
  keptStars: (stars) =>
    stars === 1
      ? 'Votre étoile est conservée si vous republiez plus tard.'
      : `Vos ${stars} étoiles sont conservées si vous republiez plus tard.`,
  published: 'Publié. Le code source est désormais public.',
  saved: 'Enregistré.',
  saveFailed: 'Impossible de publier le code source.',
  withdrawn: 'Dépublié. La page publique du code source a été supprimée.',
  withdrawFailed: 'Impossible de dépublier le code source.',
  whatTitle: 'Ce qui est publié',
  what: [
    'Le code de votre application, y compris tous ses états précédents',
    'Les pages, styles et images affichés par l’application',
    'La description de l’application et les notes de test',
    'La courte note de chaque modification',
  ],
  neverTitle: 'Ce qui reste privé',
  never: [
    'Les entrées, les fichiers enregistrés, ainsi que les clés et mots de passe',
    'Vos messages d’origine',
    'Les statistiques de visite et les journaux d’activité',
    'Votre lien d’édition',
  ],
  careful:
    'Tout le code devient public, y compris ses états précédents. Ne placez jamais de mots de passe ni de clés API directement dans le code ; enregistrez-les dans les clés et mots de passe afin qu’ils restent privés.',
  licenseLabel: 'Licence',
  licenseHint: 'Définit comment les autres peuvent utiliser votre code. MIT est le choix le plus courant et autorise la réutilisation tant que l’attribution est conservée.',
  readLicense: 'Lire le texte de la licence',
  authorLabel: 'Nom de l’auteur',
  optional: 'facultatif',
  authorPlaceholder: (key) => `Les auteurs de ${key}`,
  authorHint: 'Votre nom ou celui de votre organisation, affiché sur la page du code source et dans le fichier de licence. Si ce champ reste vide, les auteurs de l’application sont indiqués par défaut.',
  publish: 'Publier',
  save: 'Enregistrer les modifications',
  allSaved: 'Toutes les modifications sont enregistrées.',
  takeDown: 'Dépublier',
  confirm: 'Dépublier le code source ?',
  confirmText:
    'La page publique du code source et les téléchargements seront supprimés immédiatement. Les personnes qui ont déjà téléchargé le code peuvent continuer à l’utiliser selon sa licence. Les étoiles existantes sont conservées si vous republiez plus tard.',
  keep: 'Laisser publié',
  stars: (value) => count(value, 'étoile', 'étoiles'),
  sidebar: 'Code source',
};
