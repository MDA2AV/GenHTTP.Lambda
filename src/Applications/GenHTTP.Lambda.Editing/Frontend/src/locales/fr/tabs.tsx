import type { EditorMessages } from '../en';

export const tabs: EditorMessages['tabs'] = {
  codeName: 'Les noms de fichiers C# peuvent contenir des lettres, chiffres, tirets, tirets bas et points, doivent commencer par une lettre, se terminer par .cs et comporter 40 caractères au maximum.',
  name: 'Utilisez des lettres, des chiffres et - _ . + @ ( ) [ ] { } $ ~, séparés par des barres obliques pour les dossiers, sans espace ni point final.',
  taken: 'Ce nom à la racine est réservé aux projets exportés et clonés. Déplacez-le dans un dossier ou choisissez un autre nom.',
  lambda: 'Le dossier .lambda/ n’est plus utilisé. Placez la documentation dans docs/ et les tests dans tests/.',
  assets: 'Les fichiers servis vont dans les ressources plutôt que dans assets/. Ajoutez-le plutôt dans les ressources.',
  resourceName: 'Utilisez des lettres, des chiffres, des tirets, des tirets bas et des points, sur six niveaux de dossiers au maximum, avec une extension pour qu’il soit servi avec le bon type de contenu.',
  exists: 'Un fichier porte déjà ce nom.',
  remove: (name) => `Supprimer ${name} ? Son contenu sera perdu.`,
  removeFolder: (name, files) => `Supprimer ${name} et ${files === 1 ? 'le fichier' : `les ${files} fichiers`} qu’il contient ?`,
  there: (name) => `${name} existe déjà.`,
  entry: 'Point d’entrée : renvoie le gestionnaire qui traite les requêtes',
  errors: 'contient des erreurs',
  removeFile: (name) => `Supprimer ${name}`,
  removeTitle: 'Supprimer',
  codePlaceholder: 'Store.cs, models/Item.cs ou docs/notes.md',
  resourcePlaceholder: 'web/index.html',
  upload: 'Importer un fichier',
};
