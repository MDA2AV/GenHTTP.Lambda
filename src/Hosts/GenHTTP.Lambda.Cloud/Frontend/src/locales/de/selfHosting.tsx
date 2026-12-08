import type { Messages } from '../en';

export const selfHosting: Messages['selfHosting'] = {
  menu: 'Self-Hosting',

  eyebrow: 'Open Source · Cloud oder Self-Hosting',
  title: 'Nutzen Sie es hier',
  titleAccent: 'oder hosten Sie es selbst',
  intro:
    'GenHTTP Lambda ist ein Open-Source-KI-App-Builder unter der MIT-Lizenz. Nutzen Sie die gehostete Plattform auf genhttp.dev oder betreiben Sie die Community Edition als einzelnen Docker-Container auf Ihrem eigenen Server. Beide führen exakt dieselben Apps aus; Sie entscheiden lediglich, wo sie laufen und wer den Server verwaltet.',

  cloud: {
    kicker: 'Cloud',
    name: 'genhttp.dev',
    summary: 'Öffnen Sie die Website und legen Sie los. Wir kümmern uns um Hosting, Updates und Serverbetrieb.',
    points: ['Nichts zu installieren oder zu warten', 'Apps laufen unter einer genhttp.run-Adresse', 'Integrierter Build-Agent enthalten'],
    action: 'App erstellen',
  },
  community: {
    kicker: 'Self-Hosting',
    name: 'Community Edition',
    summary: 'Starten Sie einen Docker-Container auf Ihrem eigenen Server. Sie steuern Hosting, Updates und Limits.',
    points: ['Ein Container und ein Volume, kein separater Datenbankserver', 'Apps laufen unter Ihrer eigenen Adresse oder Domain', 'Optionaler Build-Agent als zusätzlicher Container'],
    action: 'Selbst hosten',
  },

  sameTitle: 'In beiden Editionen enthalten',
  sameText: 'Die Community Edition bietet den vollen Funktionsumfang. Jede App verfügt in beiden Editionen über dieselben Möglichkeiten:',
  same: [
    'Integrierter Build-Agent',
    'Eigenen Agenten per MCP verbinden',
    'Vollständige REST-API',
    'Einfache und vollständige Editor-Ansicht',
    'Entwürfe mit Testdaten',
    'Versionsverlauf und Rollback',
    'Einträge, Dateien, Schlüssel und Passwörter',
    'Cookie-freie Analyse',
    'Eigene Domains',
    'Git-Zugang und Projekt-Downloads',
    'Showcase und Open-Source-Veröffentlichung',
  ],

  differTitle: 'Die Unterschiede',
  aspect: 'Aspekt',
  rows: (offline) => [
    ['Wo Apps laufen', 'Auf unseren gehosteten Servern', 'Auf Ihrem Server, in einem Container mit einem Volume'],
    ['Einstieg', 'Bauen-Seite öffnen, kein Konto nötig', 'Docker-Image starten und URL öffnen'],
    ['Serverwartung', 'Übernehmen wir', 'Übernehmen Sie'],
    ['Kosten', 'Kostenlos zum Ausprobieren; Produktion für gemeinnützige Organisationen auf Anfrage und für Unternehmen nach Vereinbarung', 'Kostenlose Software; Sie tragen nur die Kosten für Ihren eigenen Server'],
    ['App-URLs', 'Subdomain unter genhttp.run', 'Pfad unter Ihrer URL oder Subdomains unter Ihrer eigenen Domain'],
    ['Eigene Domain', 'Verfügbar für Apps in Produktion (Sie registrieren die Domain)', 'Verfügbar für jede App, die Sie in Produktion überführen'],
    ['Inaktive Apps', `Nach ${offline} Tagen ohne Aufruf oder Änderung offline genommen (außer Apps in Produktion)`, 'Von Ihnen konfiguriert'],
    ['Limits und Regeln', 'Von uns gemäß Nutzungsbedingungen festgelegt', 'Von Ihnen im Admin-Panel festgelegt'],
    ['Build-Agent', 'Inklusive, mit täglichem Anfragekontingent', 'Optional, mit Ihrem eigenen Claude-Abonnement oder API-Schlüssel'],
    ['Nutzungsberichte', 'Keine', 'Tägliche anonyme Zusammenfassung (Version, Umgebung, Einstellungen und aggregierte Zahlen – niemals App-Inhalte oder personenbezogene Daten). Lässt sich abschalten.'],
  ],

  moveTitle: 'Zwischen Editionen wechseln',
  move:
    'In beiden Editionen laufen dieselben Apps. Für einen Umzug per Git legen Sie auf der Zielseite eine neue App an und pushen die Dateien dorthin – oder Sie laden ein eigenständiges .NET-Projekt samt SQLite-Datenbank herunter.',

  pickTitle: 'Welche Option zu Ihnen passt',
  pickCloud: {
    title: 'Wählen Sie genhttp.dev',
    points: [
      'Apps schnell online stellen, ohne einen Server zu betreiben',
      'Öffentliche Apps mit Nutzern weltweit teilen',
      'Hosting, Sicherheit und Updates uns überlassen',
    ],
  },
  pickCommunity: {
    title: 'Wählen Sie die Community Edition',
    points: [
      'Apps und Einträge auf eigener Infrastruktur behalten',
      'Interne Werkzeuge für Ihr Team oder Ihr privates Netzwerk erstellen',
      'Volle Kontrolle über Limits, Regeln und Aufbewahrungsfristen',
    ],
  },

  startTitle: 'Erste Schritte',
  startCloud: {
    title: 'Auf genhttp.dev',
    text: 'Beschreiben Sie eine App auf der Bauen-Seite oder verbinden Sie Ihren eigenen Coding-Agenten. Ein Konto ist nicht erforderlich.',
  },
  startCommunity: {
    title: 'Auf Ihrem eigenen Server',
    text: 'Starten Sie den Container mit einem einzigen Befehl, öffnen Sie die Adresse und verbinden Sie Ihren Agenten. Alle Details zur Einrichtung finden Sie in der README.',
  },
  connect: 'Agent verbinden',
  readme: 'README lesen',
  dockerHub: 'Auf Docker Hub ansehen',

  sourceTitle: 'Open Source',
  source: (github) => (
    <>
      GenHTTP Lambda steht unter der MIT-Lizenz. Quellcode, Issues und Releases finden Sie auf {github('GitHub')}.
    </>
  ),
};
