import type { EditorMessages } from '../en';

export const clone: EditorMessages['clone'] = {
  button: 'Clona',
  title: 'Clona con Git',
  intro:
    'Lavora su questa lambda in locale con il tuo editor o agente di programmazione. Ogni commit su main diventa una versione e ogni branch diventa una bozza.',
  keyWarning: 'Questo URL contiene la tua chiave di modifica. Chi lo possiede può modificare la tua app, quindi tienilo riservato.',
  draft: (branch) => <>Questa bozza corrisponde al branch {branch}.</>,
  pushing: 'Fare push',
  toMain: (deploy) => <>Fare push su main salva una nuova versione senza farne il deploy. Aggiungi {deploy} per metterla subito online.</>,
  toBranch: 'Fare push di un branch crea o aggiorna una bozza con un proprio URL di anteprima.',
  agents: (file) => <>Consulta {file} nel repository per le istruzioni dell’agente.</>,
  readOnly: 'Le demo sono in sola lettura. Clonala per esplorarla in locale oppure crea una tua copia per apportare modifiche.',
  copy: 'Copia',
  copied: 'Copiato',
};
