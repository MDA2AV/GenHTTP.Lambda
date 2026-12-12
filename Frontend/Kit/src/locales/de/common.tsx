import type { KitMessages } from '../en';

export const shell: KitMessages['shell'] = {
  main: 'Startseite',
  build: 'App erstellen',
  ship: 'Veröffentlichen',
  showcase: 'Showcase',
  admin: 'Admin',
  source: 'Quellcode',
  sourceOnGitHub: 'GenHTTP Lambda auf GitHub',
  communityOnDiscord: 'GenHTTP Lambda auf Discord',
  lightMode: 'Zum hellen Design wechseln',
  darkMode: 'Zum dunklen Design wechseln',
  openMenu: 'Menü öffnen',
  closeMenu: 'Menü schließen',
  language: 'Sprache',
  terms: 'Nutzungsbedingungen',
  privacy: 'Datenschutz',
  imprint: 'Impressum',
  writeCode: 'Code selbst schreiben',
  contact: 'Kontakt',
};

export const common: KitMessages['common'] = {
  loading: 'Lädt …',
  loadingEditor: 'Editor wird geladen …',
  editorFailed: 'Der Editor konnte nicht geladen werden',
  pageFailed: 'Diese Seite konnte nicht geladen werden',
  editorFailedWhy: 'Die Website wurde vermutlich aktualisiert, während dieser Tab geöffnet war.',
  reload: 'Seite neu laden',
  backToStart: 'Zur Startseite',
  tryAgain: 'Nochmal versuchen',
  copy: 'Kopieren',
  copied: 'Kopiert',
  copyToClipboard: 'In die Zwischenablage kopieren',
  openInNewTab: 'In neuem Tab öffnen',
  close: 'Schließen',
  operatorCountry: 'Deutschland',
};

export const notFound: KitMessages['notFound'] = {
  title: 'Seite nicht gefunden',
  heading: 'Diese Seite gibt es nicht',
  text: 'Der Link ist möglicherweise veraltet, oder das verknüpfte Lambda wurde gelöscht.',
};

export const abuse: KitMessages['abuse'] = {
  report: 'Missbrauch melden',
  title: 'Lambda melden',
  write: 'Meldung senden',
  subject: 'Missbrauchsmeldung',
  intro:
    'Da hier jeder Apps hosten kann, kann es zu Missbrauch kommen. Wenn eine Seite auf dieser Plattform Phishing betreibt, Angriffe durchführt oder Urheberrechte verletzt, sagen Sie uns Bescheid und wir nehmen sie offline.',
  how: (mailbox, strong, path) => (
    <>
      Senden Sie eine E-Mail an {mailbox} mit {strong('der Adresse der Seite')} (zum Beispiel {path}) und einer kurzen
      Beschreibung des Problems. Ein Screenshot hilft weiter. Für eine Meldung benötigen Sie kein Konto.
    </>
  ),
  next: (strong, terms) => (
    <>
      {strong('Wie es weitergeht:')} Wir prüfen jede Meldung persönlich. Verstößt die Seite gegen unsere{' '}
      {terms('Nutzungsbedingungen')}, nehmen wir sie offline – in der Regel innerhalb eines Tages. Wir geben nicht
      bekannt, wer sie veröffentlicht hat, und können nicht auf jede Nachricht antworten, lesen aber jede Meldung.
    </>
  ),
  danger:
    'Wenn jemand in akuter Gefahr ist oder gerade eine Straftat stattfindet, wenden Sie sich bitte auch an die örtlichen Behörden. Wir können lediglich hier gehostete Seiten entfernen.',
};
