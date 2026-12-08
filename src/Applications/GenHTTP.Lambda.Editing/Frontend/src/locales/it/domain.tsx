import type { EditorMessages } from '../en';

export const domain: EditorMessages['domain'] = {
  readFailed: 'Impossibile caricare le impostazioni del dominio.',
  reaching: (domain) => `Le richieste a ${domain} ora vengono instradate a questa lambda.`,
  saveFailed: 'Impossibile salvare il dominio.',
  removed: 'Dominio personalizzato rimosso. Questa lambda ora risponde al suo indirizzo predefinito.',
  removeFailed: 'Impossibile rimuovere il dominio.',
  hint:
    'Il tuo piano consente di servire questa lambda su un dominio personalizzato. Punta prima i record DNS su questo server, poi inserisci il dominio qui sotto. Le richieste al vecchio URL ospitato verranno reindirizzate automaticamente.',
  loading: 'Caricamento…',
  example: 'il-tuo-dominio.it',
  open: (domain) => `Apri ${domain}`,
  label: 'Dominio personalizzato',
  serving: (domain) => <>Attiva su {domain}. L’indirizzo predefinito reindirizza qui automaticamente.</>,
  none: 'Nessun dominio personalizzato impostato. Inserisci un sottodominio (shop.example.com) o un dominio radice (example.com).',
  change: 'Cambia',
  use: 'Salva dominio',
  remove: 'Rimuovi',
  confirm: 'Rimuovere il dominio personalizzato?',
  keep: 'Mantieni dominio',
  confirmText: (domain) => (
    <>
      Le richieste a {domain} smetteranno subito di essere instradate a questa lambda e l’indirizzo predefinito tornerà a
      servirla direttamente. I record DNS presso il tuo provider non verranno modificati.
    </>
  ),
  point: 'Punta il tuo dominio su questo server',
  check: 'Ricontrolla il DNS',
  records:
    'Aggiungi questi record DNS presso il provider del tuo dominio. Puoi omettere i record AAAA se non ti serve IPv6.',
  www: (www, domain) => (
    <>
      Le richieste a {www} vengono reindirizzate a {domain}, così i motori di ricerca indicizzano un solo URL canonico. I
      record www sono facoltativi.
    </>
  ),
  noTarget:
    'Questa installazione non ha ancora un indirizzo DNS pubblico configurato. Chiedi al gestore del sito dove puntare il tuo dominio.',
  type: 'Tipo',
  name: 'Nome',
  value: 'Valore',
  pointsHere: (domain) => <>{domain} punta a questo server.</>,
  alsoElsewhere: (addresses) =>
    ` Risolve anche su ${addresses}, che appartiene a un altro server; i visitatori instradati lì non raggiungeranno questa lambda.`,
  elsewhere: (addresses) => `Attualmente risolve su ${addresses}, che non corrisponde ancora a questo server.`,
  wait: 'Le modifiche DNS possono impiegare un po’ di tempo a propagarsi, fino al TTL del record precedente.',
  cname: 'Usare un record CNAME',
  cnameText: (target) => (
    <>
      Per un sottodominio, puoi puntare un record CNAME a {target} così segue automaticamente eventuali cambi di IP del
      server. Ci sono però alcuni limiti:
    </>
  ),
  cnameRoot: (example) => (
    <>
      I record CNAME non sono consentiti alla radice di un dominio ({example}) accanto ai normali record del dominio
      radice. Alcuni provider DNS offrono in alternativa record ALIAS, ANAME o il CNAME flattening.
    </>
  ),
  cnameAlone: 'Un hostname con un record CNAME non può avere altri record, come MX (posta) o TXT (verifica).',
  cnameLookup: 'I client eseguono una risoluzione DNS in più al momento della connessione.',
  copy: 'Copia',
  copyValue: (value) => `Copia ${value}`,
};
