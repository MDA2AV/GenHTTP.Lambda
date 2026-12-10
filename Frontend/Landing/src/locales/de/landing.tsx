import type { Messages } from '../en';

export const landing: Messages['landing'] = {
  eyebrow: 'GenHTTP Lambda · Community Edition',
  headline: 'Die Plattform, auf der Ihre Agents Apps bauen.',
  headlineAccent: 'Open Source, auf Ihrem eigenen Server.',
  intro:
    'Beschreiben Sie eine App für den integrierten Build-Agenten oder verbinden Sie Claude Code, Codex oder Cursor über MCP. Jede App ist ein C#-GenHTTP-Handler, wird auf diesem Server kompiliert und ist in Sekunden online – mit eigener Datenbank, Secrets, Versionen und eigenem Git-Repository.',
  describe: 'App erstellen',
  connect: 'Agent verbinden',
  write: 'Code selbst schreiben',

  featuresTitle: 'In jeder App enthalten',
  features: [
    { title: 'Eigene URL', text: 'Jede App erhält auf diesem Server eine eigene URL anhand ihres öffentlichen Schlüssels und kann eine eigene Domain nutzen, sobald sie in Produktion ist.' },
    { title: 'Datenbank', text: 'Eine isolierte SQLite- oder PostgreSQL-Datenbank mit Schema-Migrationen und Unterstützung für Entity Framework Core.' },
    { title: 'Workspace-Dateien', text: 'Ein eigenes Verzeichnis für Dateien, die die App anlegt – etwa Uploads, Exporte und Anhänge.' },
    { title: 'Secrets', text: 'Verschlüsselt auf dem Server gespeichert. Agenten fordern Schlüssel per Namen an, Sie tragen die Werte ein, und sie lassen sich nie wieder auslesen.' },
    { title: 'Entwürfe und Versionen', text: 'Testen Sie Änderungen in einem Entwurf mit kopierten Testdaten, bevor Sie sie online stellen. Frühere Versionen bleiben verfügbar und lassen sich mit einem Klick wiederherstellen.' },
    { title: 'Git-Zugang', text: 'Jede App ist ein Git-Repository. Klonen Sie es, pushen Sie auf main, um eine Version zu speichern (mit -o deploy wird sie direkt online gestellt), oder pushen Sie einen Branch, um einen Entwurf anzulegen.' },
    { title: 'Analyse', text: 'Serverseitige Seitenaufrufe, Referrer und Herkunftsländer der Besucher – ganz ohne Cookies, sobald aktiviert.' },
    { title: 'Exportierbarer Code', text: 'Laden Sie jede App als eigenständiges .NET-Projekt herunter, um sie überall zu betreiben, oder veröffentlichen Sie ihren Quellcode.' },
  ],

  runsTitle: 'Wie es läuft',
  runs: [
    { title: 'Ein einzelner Prozess', text: 'Server, Editor, API und gehostete Apps laufen in einem einzigen Prozess und speichern alles in einem Datenverzeichnis. Der optionale Build-Agent läuft daneben.' },
    {
      title: 'Routing per Pfad oder Subdomain',
      text: 'Apps laufen unter /lambda/ auf der Adresse dieser Installation – oder auf eigenen Subdomains, wenn eine Hosting-Domain konfiguriert ist.',
    },
    {
      title: 'Vertrauenswürdiger Code',
      text: 'Apps werden direkt in den Serverprozess kompiliert. Statische Prüfungen blockieren gängige unsichere Muster, ersetzen aber keine Sandbox – führen Sie daher nur Code aus, dem Sie vertrauen.',
    },
    { title: 'Open Source', text: 'Unter der MIT-Lizenz veröffentlicht: einsehen, anpassen und überall betreiben.' },
  ],
  repository: 'Quellcode auf GitHub ansehen',

  aroundTitle: 'Diese Installation erkunden',
  around: {
    demos: { title: 'Mit einer Demo beginnen', text: 'Lauffähige Vorlagen – darunter eine Datenbank-API, ein Login, Live-Updates und ein Spiel –, die Sie kopieren und anpassen können.' },
    showcase: { title: 'Showcase', text: 'Aktive Apps, die ihre Besitzer hier präsentieren.' },
    api: { title: 'REST-API', text: 'Vollständige HTTP-API passend zu den MCP-Tools, dokumentiert mit OpenAPI.' },
    sources: { title: 'Veröffentlichte Quellcodes', text: 'Apps, deren Besitzer ihren Quellcode zum Durchsehen und Herunterladen veröffentlicht haben.' },
    admin: { title: 'Administration', text: 'Apps, Limits, Sperren und Server-Logs mit Ihrem Admin-Token verwalten.' },
    reference: { title: 'Referenz', text: 'Dokumentation zu Konfiguration, Routen und Betrieb auf GitHub.' },
  },
};
