import type { EditorMessages } from '../en';
import { count } from './language';

export const files: EditorMessages['files'] = {
  version: 'Version',
  shown: (version, online, newest) => `Version ${version}${online ? ', en ligne' : newest ? ', la plus récente' : ''}`,
  optionOnline: ' (en ligne)',
  count: (files) => count(files, 'fichier', 'fichiers'),
  usage: (files, used, of) => `${files}, ${used} sur ${of}`,
  dataPublic: 'Public : servi par la version en ligne via Workspace.',
  dataPrivate: 'Privé : réservé à cette lambda et non inclus dans les versions.',
  uploadFailed: (path) => `Impossible d’importer ${path}.`,
  deleteFolder: (path, held) =>
    held > 0
      ? `Supprimer ${path} et ${held === 1 ? 'le fichier qu’il contient' : `les ${held} fichiers qu’il contient`} ?`
      : `Supprimer le dossier ${path} ?`,
  deleteFile: (path) => `Supprimer ${path} ? Votre lambda ne pourra plus le lire.`,
  deleteFailed: 'Impossible de supprimer cet élément.',
  full: 'Quota de stockage atteint',
  uploadInto: (folder) => `Importer dans ${folder}`,
  upload: 'Importer',
  reading: 'Chargement…',
  noData: 'Aucun fichier pour l’instant. Les fichiers écrits par votre lambda à l’exécution apparaissent ici.',
  delete: (path) => `Supprimer ${path}`,
  deleteShort: 'Supprimer',
  fileFailed: 'Impossible de lire le fichier.',
  pick: 'Sélectionnez un fichier pour l’inspecter.',
  tooLarge: (name, size) => (
    <>
      {name} ({size}) est trop volumineux pour être affiché ici.
    </>
  ),
  download: 'Télécharger',
  readingFile: (name) => `Chargement de ${name}…`,
  missing: (name) => `Aucun fichier nommé ${name} n’existe dans cette version.`,
  saved: 'enregistré',
  notText: 'Fichier binaire. Téléchargez-le pour consulter son contenu.',
};
