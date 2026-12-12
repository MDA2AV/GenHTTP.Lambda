import type { KitMessages } from '../en';

export const shell: KitMessages['shell'] = {
  main: 'Home',
  build: 'Crea un’app',
  ship: 'Pubblica',
  showcase: 'Vetrina',
  admin: 'Admin',
  source: 'Codice sorgente',
  sourceOnGitHub: 'GenHTTP Lambda su GitHub',
  communityOnDiscord: 'GenHTTP Lambda su Discord',
  lightMode: 'Passa al tema chiaro',
  darkMode: 'Passa al tema scuro',
  openMenu: 'Apri menu',
  closeMenu: 'Chiudi menu',
  language: 'Lingua',
  terms: 'Termini di servizio',
  privacy: 'Informativa sulla privacy',
  imprint: 'Note legali',
  writeCode: 'Scrivi tu il codice',
  contact: 'Contatti',
};

export const common: KitMessages['common'] = {
  loading: 'Caricamento…',
  loadingEditor: 'Caricamento dell’editor…',
  editorFailed: 'Impossibile caricare l’editor',
  pageFailed: 'Impossibile caricare questa pagina',
  editorFailedWhy: 'Probabilmente il sito è stato aggiornato mentre questa scheda era aperta.',
  reload: 'Ricarica pagina',
  backToStart: 'Torna alla home',
  tryAgain: 'Riprova',
  copy: 'Copia',
  copied: 'Copiato',
  copyToClipboard: 'Copia negli appunti',
  openInNewTab: 'Apri in una nuova scheda',
  close: 'Chiudi',
  operatorCountry: 'Germania',
};

export const notFound: KitMessages['notFound'] = {
  title: 'Pagina non trovata',
  heading: 'Questa pagina non esiste',
  text: 'Il link potrebbe non essere più valido, oppure la lambda a cui puntava è stata eliminata.',
};

export const abuse: KitMessages['abuse'] = {
  report: 'Segnala un abuso',
  title: 'Segnala una lambda',
  write: 'Invia segnalazione',
  subject: 'Segnalazione di abuso',
  intro:
    'Dato che qui chiunque può ospitare app, possono verificarsi abusi. Se una pagina su questa piattaforma fa phishing, sferra un attacco o viola il copyright, segnalacelo e la rimuoveremo.',
  how: (mailbox, strong, path) => (
    <>
      Scrivi a {mailbox} indicando {strong('l’indirizzo della pagina')} (ad esempio {path}) e una breve nota che
      spieghi il problema. Uno screenshot aiuta. Non ti serve un account per inviare una segnalazione.
    </>
  ),
  next: (strong, terms) => (
    <>
      {strong('Cosa succede dopo:')} Esaminiamo personalmente ogni segnalazione. Se la pagina viola i nostri{' '}
      {terms('termini di servizio')}, la mettiamo offline, di solito entro un giorno. Non condividiamo chi l’ha
      pubblicata e non possiamo rispondere a ogni messaggio, ma leggiamo tutte le segnalazioni.
    </>
  ),
  danger:
    'Se qualcuno è in pericolo immediato o è in corso un reato, contatta anche le autorità locali. Noi possiamo solo rimuovere le pagine ospitate.',
};
