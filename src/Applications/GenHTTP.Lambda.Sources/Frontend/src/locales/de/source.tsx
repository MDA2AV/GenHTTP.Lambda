import type { SourceMessages } from '../en/source';

/** Die Texte der Seiten des veröffentlichten Codes, /source und jedes Projekt darunter, auf Deutsch. */
export const source: SourceMessages = {
  shell: {
    section: 'Open Source',
    home: (platform) => `${platform}, Startseite`,
  },

  lambda: {
    label: 'Was ist ein Lambda?',
    text: (platform) =>
      `Eine Web-App, gehostet auf ${platform}: Beschreiben Sie, was Sie brauchen, ein KI-Agent schreibt sie in C#, und in wenigen Minuten ist sie unter einer eigenen URL mit vollständigem Versionsverlauf online.`,
    build: 'Eigene App erstellen',
  },

  catalog: {
    eyebrow: 'Open Source',
    title: 'Open-Source-Apps entdecken',
    intro:
      'Apps, deren Besitzer den Quellcode veröffentlicht haben – samt Versionsverlauf, Dokumentation und Tests. Durchsuchen Sie den Code online oder laden Sie ein eigenständiges .NET-Projekt herunter.',
    searchLabel: 'Projekte durchsuchen',
    searchPlaceholder: 'Nach Name oder Beschreibung suchen',
    orderLabel: 'Sortieren nach',
    orders: {
      stars: 'Meiste Sterne',
      updated: 'Zuletzt aktualisiert',
      published: 'Zuletzt veröffentlicht',
    },
    counted: (total) => (total === 1 ? '1 Projekt' : `${total} Projekte`),
    failed: 'Projekte konnten nicht geladen werden.',
    loadingMore: 'Weitere werden geladen …',
    showMore: 'Mehr anzeigen',
    nothingTitle: 'Noch keine veröffentlichten Projekte',
    nothing: (tab) => (
      <>
        Haben Sie etwas erstellt, von dem andere lernen können? Öffnen Sie den Editor Ihrer App, gehen Sie zu{' '}
        {tab('Open Source')}, wählen Sie eine Lizenz und veröffentlichen Sie den Code hier.
      </>
    ),
    noMatchTitle: 'Keine passenden Projekte',
    noMatch: (query) => `Keine veröffentlichten Projekte passen zu „${query}“.`,
    clear: 'Alle Projekte anzeigen',
    yoursTitle: 'Ihr Projekt veröffentlichen',
    yours: (tab) => (
      <>
        Öffnen Sie den Editor Ihrer App und gehen Sie zu {tab('Open Source')}, oder bitten Sie Ihren Agenten, sie zu
        veröffentlichen. Nur wer den Editor-Schlüssel besitzt, kann unter der gewählten Lizenz veröffentlichen – App-Daten
        (Einträge, Dateien und Secrets) sind niemals enthalten.
      </>
    ),
    build: 'App erstellen',
    online: 'Online',
    offline: 'Offline',
    changed: (ago) => `aktualisiert ${ago}`,
    stars: (count) => (count === 1 ? '1 Stern' : `${count} Sterne`),
  },

  project: {
    loading: 'Quellcode wird geladen …',
    failed: 'Quellcode konnte nicht geladen werden.',
    missingTitle: 'Kein veröffentlichter Quellcode gefunden',
    missing: 'Möglicherweise hat der Besitzer die Veröffentlichung zurückgezogen, oder unter dieser Adresse existiert kein Lambda.',
    all: 'Alle Projekte',
    by: (name) => `von ${name}`,
    versions: (count) => (count === 1 ? '1 Version' : `${count} Versionen`),
    onlineAt: (address) => <>Online unter {address}</>,
    offline: 'Derzeit offline',
    openApp: 'App öffnen',
    opens: (address) => `Öffnet ${address} in einem neuen Tab`,
    published: (ago) => `Veröffentlicht ${ago}`,
    changed: (ago) => `Aktualisiert ${ago}`,
    picture: (name) => `Screenshot von ${name}`,
    tabsLabel: 'Projektbereiche',
    tabs: {
      code: 'Code',
      docs: 'Dokumentation',
      tests: 'Tests',
      changes: 'Änderungen',
    },
  },

  versions: {
    label: 'Version',
    choose: 'Version wechseln',
    newest: 'neueste',
    online: 'online',
    older: (version, ago, newest) =>
      `Sie sehen Version ${version}, gespeichert ${ago}. Die neueste ist Version ${newest}.`,
    toNewest: 'Neueste Version ansehen',
    noChange: 'Keine Änderungsnotiz angegeben',
  },

  star: {
    star: 'Stern',
    add: 'Diesem Projekt einen Stern geben',
    remove: 'Stern entfernen',
    count: (count) => (count === 1 ? '1 Stern' : `${count} Sterne`),
    failed: 'Stern konnte nicht aktualisiert werden.',
  },
  clone: {
    button: 'Code',
    title: 'Mit Git klonen',
    what: (oldest, newest) =>
      oldest === newest
        ? `Enthält die aktuelle Version auf main, getaggt als v${newest}.`
        : `Enthält alle Versionen auf main, getaggt von v${oldest} bis v${newest}, mit main auf der neuesten Version.`,
    readOnly:
      'Schreibgeschütztes Repository. Um darauf aufzubauen, erstellen Sie ein eigenes Lambda und kopieren Sie diese Dateien dorthin (siehe AGENTS.md im Repository und beachten Sie die Lizenz).',
  },

  download: {
    title: (version) => `Version ${version} herunterladen`,
    what:
      'Ein eigenständiges .NET-10-Projekt mit Dockerfile, Dokumentation, Tests und Lizenz. App-Daten (Einträge, gespeicherte Dateien und Secrets) sind niemals enthalten.',
    zip: 'ZIP herunterladen',
    preparing: 'Download wird vorbereitet …',
    slow: 'Beim ersten Download wird eine Version bei Bedarf gepackt, was einen Moment dauern kann.',
    failed: 'Der Projekt-Download konnte nicht vorbereitet werden. Bitte versuchen Sie es erneut.',
    run: 'Lokal ausführen',
    local: 'Mit dem .NET 10 SDK:',
    container: 'Oder mit Docker:',
    agent: 'Oder öffnen Sie den Ordner mit Ihrem Coding-Agenten, um im Rahmen der Lizenz darauf aufzubauen.',
    copy: 'Kopieren',
    copied: 'Kopiert',
  },

  tree: {
    label: 'Dateien',
    files: (count) => (count === 1 ? '1 Datei' : `${count} Dateien`),
    packing: 'Dateien der Version werden geladen …',
    packingSlow: 'Beim ersten Öffnen wird eine Version bei Bedarf gepackt – bei größeren Projekten kann das einen Moment dauern.',
    failed: 'Dateien dieser Version konnten nicht geladen werden.',
    legend: 'Dateikategorien',
    kinds: {
      code: 'C#-Code des Lambdas und zugehörige Quelldateien',
      resource: 'Ausgelieferte Ressourcen und Migrationen: Seiten, Skripte, Styles, Bilder und Datenbank-Migrationen',
      docs: 'Produktübersicht und Designentscheidungen',
      tests: 'Testdokumentation und Testskripte',
      platform: 'Lokale Plattform-Shims für die eigenständige Ausführung',
      project: 'Host-Einstiegspunkt, Projektdatei, Dockerfile und Lizenz',
    },
    short: {
      code: 'Code',
      resource: 'Ressourcen',
      docs: 'Doku',
      tests: 'Tests',
      platform: 'Plattform',
      project: 'Projekt',
    },
  },

  file: {
    loading: 'Lädt …',
    failed: 'Diese Datei konnte nicht geladen werden.',
    missing: (path) => `${path} ist in dieser Version nicht vorhanden.`,
    binary: 'Binärdatei kann nicht angezeigt werden.',
    tooLarge: 'Diese Datei ist zu groß, um sie hier anzuzeigen.',
    download: 'Herunterladen',
    raw: 'Raw',
    rawTitle: 'Rohdatei öffnen',
    copy: 'Kopieren',
    copied: 'Kopiert',
    lines: (count) => (count === 1 ? '1 Zeile' : `${count} Zeilen`),
    plain: 'Syntaxhervorhebung ist bei großen Dateien deaktiviert.',
    line: (line) => `Zeile ${line}`,
  },

  docs: {
    pages: 'Seiten',
    product: 'Übersicht',
    decisions: 'Entscheidungen',
    loading: 'Lädt …',
    failed: 'Diese Seite konnte nicht geladen werden.',
    noneTitle: 'Keine Dokumentation in dieser Version',
    none: 'Die Dokumentation liegt in docs/ und erklärt, was die App tut, für wen sie gedacht ist und welche wichtigen Designentscheidungen getroffen wurden.',
  },

  tests: {
    files: 'Scripts und Daten',
    noneTitle: 'Keine Testhinweise in dieser Version',
    none: 'Testanleitungen stehen in tests/README.md, zusammen mit eventuellen Testskripten.',
  },

  changes: {
    title: 'Versionsverlauf',
    intro: 'Gespeicherte Versionen sind unveränderlich. Jeder Eintrag beschreibt, was sich in der jeweiligen Version geändert hat.',
    agent: 'Von einem Agenten erstellt',
    online: 'online',
    browse: 'Code ansehen',
    noChange: 'Keine Angabe',
  },
};
