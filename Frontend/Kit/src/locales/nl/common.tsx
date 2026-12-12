import type { KitMessages } from '../en';

export const shell: KitMessages['shell'] = {
  main: 'Home',
  build: 'App maken',
  ship: 'Publiceren',
  showcase: 'Showcase',
  admin: 'Admin',
  source: 'Broncode',
  sourceOnGitHub: 'GenHTTP Lambda op GitHub',
  communityOnDiscord: 'GenHTTP Lambda op Discord',
  lightMode: 'Overschakelen naar lichte modus',
  darkMode: 'Overschakelen naar donkere modus',
  openMenu: 'Menu openen',
  closeMenu: 'Menu sluiten',
  language: 'Taal',
  terms: 'Gebruiksvoorwaarden',
  privacy: 'Privacybeleid',
  imprint: 'Colofon',
  writeCode: 'Zelf code schrijven',
  contact: 'Contact',
};

export const common: KitMessages['common'] = {
  loading: 'Laden…',
  loadingEditor: 'Editor laden…',
  editorFailed: 'De editor kon niet worden geladen',
  pageFailed: 'Deze pagina kon niet worden geladen',
  editorFailedWhy: 'Waarschijnlijk is de site bijgewerkt terwijl dit tabblad openstond.',
  reload: 'Pagina herladen',
  backToStart: 'Terug naar home',
  tryAgain: 'Opnieuw proberen',
  copy: 'Kopiëren',
  copied: 'Gekopieerd',
  copyToClipboard: 'Naar klembord kopiëren',
  openInNewTab: 'Openen in nieuw tabblad',
  close: 'Sluiten',
  operatorCountry: 'Duitsland',
};

export const notFound: KitMessages['notFound'] = {
  title: 'Pagina niet gevonden',
  heading: 'Deze pagina bestaat niet',
  text: 'De link is mogelijk verouderd, of de lambda waar hij naar verwees is verwijderd.',
};

export const abuse: KitMessages['abuse'] = {
  report: 'Misbruik melden',
  title: 'Een lambda melden',
  write: 'Melding versturen',
  subject: 'Misbruikmelding',
  intro:
    'Omdat iedereen hier apps kan hosten, kan er misbruik plaatsvinden. Doet een pagina op dit platform aan phishing, voert hij een aanval uit of schendt hij auteursrechten? Laat het ons weten, dan halen we hem offline.',
  how: (mailbox, strong, path) => (
    <>
      Mail naar {mailbox} met {strong('het adres van de pagina')} (bijvoorbeeld {path}) en een korte toelichting op het
      probleem. Een screenshot helpt. Je hebt geen account nodig om een melding te doen.
    </>
  ),
  next: (strong, terms) => (
    <>
      {strong('Wat er daarna gebeurt:')} We bekijken elke melding persoonlijk. Als de pagina onze{' '}
      {terms('gebruiksvoorwaarden')} schendt, halen we hem offline, meestal binnen een dag. We delen niet wie hem heeft
      gepubliceerd en kunnen niet op elk bericht reageren, maar elke melding wordt gelezen.
    </>
  ),
  danger:
    'Is iemand in direct gevaar of wordt er een misdrijf gepleegd? Neem dan ook contact op met de lokale autoriteiten. Wij kunnen alleen gehoste pagina’s verwijderen.',
};
