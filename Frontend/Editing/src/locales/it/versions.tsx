import type { EditorMessages } from '../en';

export const versions: EditorMessages['versions'] = {
  hint: (limit) =>
    `Ogni versione è un’istantanea immutabile di codice e risorse, insieme a ciò che è stato richiesto e modificato. Confronta due versioni qualsiasi o torna a una precedente in qualsiasi momento. Oltre ${limit} versioni, le più vecchie vengono eliminate automaticamente, tranne quella attualmente online.`,
  none: 'Ancora nessuna versione.',
  noDescription: 'Nessuna descrizione',
  online: 'online',
  putOnline: 'Fai il deploy di questa versione',
  rollBackTitle: 'Ripristina questa versione precedente',
  deploy: 'Deploy',
  rollBack: 'Ripristina',
  readFailed: 'Impossibile caricare questa versione.',
  comparing: 'Confronto…',
  unchanged: 'Nessuna differenza rispetto alla versione precedente.',
  first: 'Versione iniziale.',
  status: { added: 'aggiunto', removed: 'rimosso', changed: 'modificato', same: 'invariato' },
  groups: {
    code: 'Codice',
    resources: 'Risorse',
  },
  files: 'Sfoglia i file',
  docs: 'Leggi la documentazione',
  feature: 'Crea una bozza da qui',
  featureTitle: 'Prova le modifiche su una copia di questa versione senza influire su ciò che è online',
  binary: 'Un file binario non può essere confrontato riga per riga.',
  tooLarge: 'Il file è troppo grande per il confronto riga per riga.',
};
