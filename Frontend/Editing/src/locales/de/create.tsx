import type { Messages } from '../en/site';

export const create: Messages['create'] = {
  title: 'Lambda erstellen',
  whatTitle: 'Ausgangspunkt wählen',
  whatText:
    'Starten Sie mit einer funktionierenden Vorlage, die Sie frei anpassen können, oder beginnen Sie mit einem leeren Lambda.',
  seeIt: 'Live-Demo',
  startFrom: 'Vorlage verwenden',
  starters: {
    'demo-crud': {
      title: 'Listen & Einträge',
      description: 'Eine App mit Datenbank, in der Besucher Einträge wie Aufgaben, Notizen oder Inventar hinzufügen, bearbeiten und abhaken können.',
    },
    'demo-registration': {
      title: 'Registrierung & Anmeldung',
      description: 'Kontoregistrierung, Anmeldung und geschützte Seiten, die nur für angemeldete Nutzer sichtbar sind.',
    },
    'demo-game': {
      title: 'Multiplayer-Spiel',
      description: 'Echtzeit-Multiplayer im Browser mit gemeinsamem Live-Spielstand für alle Spieler.',
    },
    'demo-files': {
      title: 'Dateien & Bilder teilen',
      description: 'Bilder oder Dokumente im Workspace speichern und mit Besuchern teilen.',
    },
    'demo-live': {
      title: 'Live-Updates',
      description: 'Seiten, die sich bei Datenänderungen automatisch in Echtzeit aktualisieren – etwa Umfragen, Punktestände oder Dashboards.',
    },
    empty: {
      title: 'Leeres Lambda',
      description: 'Starten Sie mit einem leeren Projekt und entwickeln Sie von Grund auf, was Sie möchten.',
    },
  },

  addressTitle: 'Adresse wählen',
  fromDemo: (title) => <>{title}: Ihr Lambda startet als bearbeitbare Kopie dieser Demo.</>,
  fromNothing: 'Ihr Lambda startet leer – bereit für Ihren eigenen Code.',
  pickAgain: 'Andere Vorlage wählen',
  publicKey: 'Öffentlicher Schlüssel',
  free: (key) => `„${key}“ ist verfügbar.`,
  keyHint: 'Mindestens 3 Zeichen aus Kleinbuchstaben, Ziffern und Bindestrichen. Leer lassen für einen automatisch erzeugten Schlüssel.',
  accept: 'Ich akzeptiere die Nutzungsbedingungen',
  fullTerms: 'Nutzungsbedingungen vollständig lesen',
  back: 'Zurück',
  creating: 'Wird erstellt …',
  submit: 'Lambda erstellen',
  keepLink: 'Auf der nächsten Seite wird Ihr Editor-Link angezeigt. Bewahren Sie ihn sicher auf – er ist Ihr einziger Zugang.',
  failed: 'Lambda konnte nicht erstellt werden.',
  termsShort:
    'Lambdas laufen auf gemeinsam genutzter Infrastruktur. Mit dem Erstellen stimmen Sie zu, keine Malware, Phishing-Seiten, Krypto-Miner oder sonstige Inhalte zu hosten, die andere Systeme angreifen, scannen oder stören, und keine Inhalte zu veröffentlichen, für die Ihnen die Nutzungsrechte fehlen. Wer den Editor-Link besitzt, kann Ihr Lambda bearbeiten – behandeln Sie ihn daher wie ein Passwort. Sandbox-Lambdas bleiben online, solange sie aktiv genutzt werden; ungenutzte Apps gehen nach einem Monat offline und werden zwei Monate später entfernt. Gehostete Apps können jederzeit entfernt werden.',
};
