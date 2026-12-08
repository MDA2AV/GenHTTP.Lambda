import type { KitMessages } from '../en';

export const buildBox: KitMessages['buildBox'] = {
  placeholder: 'Beschreiben Sie die gewünschte App …',
  password: 'Passwort',
  unlimited:
    'Diese Option erfordert das Passwort der Website und läuft mit erweiterten Zeit- und Schrittlimits.',
  ideas: [
    'Eine Anmeldeseite für Veranstaltungen unseres Vereins',
    'Eine Mitbringliste fürs Buffet, damit niemand dasselbe mitbringt',
    'Ein Gästebuch für unsere Hochzeit',
    'Eine Live-Umfrage, bei der alle abstimmen und direkt die Ergebnisse sehen',
    'Eine Bestenliste für unseren wöchentlichen Quizabend',
    'Eine Geburtstagsseite, auf der Freunde Glückwünsche hinterlassen können',
  ],
  ahead: (waiting) =>
    waiting === 1 ? 'Noch 1 App vor Ihrer. Sie sind als Nächstes dran.' : `Noch ${waiting} Apps vor Ihrer.`,
  starting: 'Startet …',
  online: 'Ihre App ist online',
  notOnline: 'Ihre App wurde erstellt, ist aber noch nicht online.',
  open: 'App öffnen',
  steps: {
    guide: 'Bereitet sich vor',
    examples: 'Sieht sich Beispiele an',
    create: 'Richtet eine Adresse ein',
    write: 'Erstellt Ihre App',
    improve: 'Verfeinert Ihre App',
    check: 'Prüft auf Fehler',
    online: 'Stellt sie online',
    trying: 'Testet die App',
    looking: 'Überprüft Ihre App',
    forRecords: 'Richtet den Speicher für Einträge ein',
    forKeys: 'Richtet Schlüssel und Passwörter ein',
    forFiles: 'Richtet den Dateispeicher ein',
    records: 'Prüft Einträge',
    keys: 'Prüft benötigte Schlüssel und Passwörter',
    addFile: 'Fügt eine Datei hinzu',
    removeFile: 'Entfernt eine Datei',
    files: 'Prüft gespeicherte Dateien',
    services: 'Beantragt Zugriff auf andere Dienste',
    site: (site) => `Liest ${site}`,
    search: 'Durchsucht das Web',
    attachment: 'Liest die angehängte Datei',
    showcase: 'Fügt die App zum Showcase hinzu',
    file: 'Erstellt eine Datei für Sie',
  },
  further: 'Ihr Editor-Link',
  keep:
    'Bewahren Sie diesen Link sicher auf. Er ist die einzige Möglichkeit, Ihre App von einem anderen Gerät aus zu bearbeiten, und lässt sich bei Verlust nicht wiederherstellen.',
  copyLink: 'Editor-Link kopieren',
  lifetime: (offline, removed) =>
    `Ihre App bleibt online, solange sie genutzt wird. Nach ${offline} Tagen ohne Besuche oder Änderungen wird sie offline genommen und nach ${removed} Tagen gelöscht. Sie können sie hier oder im Editor wieder online stellen.`,

  failedToStart: 'Die Erstellung konnte nicht gestartet werden. Bitte versuchen Sie es erneut.',
  noAnswer: 'Der Agent hat abgeschlossen, aber keine Antwort geliefert.',
  failed: 'Beim Erstellen Ihrer App ist ein Fehler aufgetreten.',
  profiles: {
    enterprise: {
      placeholder: 'Beschreiben Sie das Tool, das Ihr Team braucht …',
      ideas: [
        'Ein Formular für Urlaubsanträge mit Freigabe durch die Teamleitung',
        'Ein Buchungskalender für unsere Besprechungsräume',
        'Eine Onboarding-Checkliste für neue Teammitglieder',
        'Ein Geräteinventar, das festhält, wer welches Gerät hat',
        'Eine Übersicht offener Supportanfragen samt Zuständigkeiten',
        'Ein Feedbackformular für unsere Schulungen',
      ],
    },
  },
};
