import type { Messages } from '../en';

export const platform: Messages['platform'] = {

  eyebrow: 'App mit KI erstellen – kostenlos, mit Hosting',
  title: 'Eine App mit KI in Minuten erstellen.',
  titleAccent: 'Alles andere ist bereits integriert.',
  intro:
    'Beschreiben Sie unserem KI-Agenten eine App oder verbinden Sie Claude Code, Codex oder Cursor. In wenigen Minuten ist sie mit kostenlosem Hosting und einem Link zum Teilen online – mit eigener Datenbank, Versionsverlauf, Analyse und Unterstützung für eigene Domains.',
  build: 'App erstellen',
  ownAgent: 'Eigenen Agenten nutzen',
  free: 'Kostenlos ausprobieren, ohne Anmeldung und Kreditkarte.',
  heroAlt: 'Ein Tennisverein fordert eine Website zur Platzbuchung an, und der Agent bestätigt, dass sie online ist – mit einem Link zum Öffnen und einem Editor-Link zum Speichern',
  example: 'Jeder Screenshot auf dieser Seite zeigt dieselbe Beispiel-App: eine Platzbuchung für einen Tennisverein.',
  stats: {
    live: 'Live auf dieser Instanz',
    note: 'Alle auf einem einzigen GenHTTP-Server gehostet',
    apps: 'Gehostete Apps',
    appsSub: 'auf dieser Instanz',
    requests: 'Anfragen pro Tag',
    requestsSub: 'typisches Tagesaufkommen',
    memory: 'Belegter Speicher',
    memorySub: 'Prozess-RAM gesamt',
    cpu: 'CPU-Auslastung',
    cpuSub: 'über alle Kerne',
  },

  contents: 'Auf dieser Seite',

  makeTitle: 'In einfachen Worten erstellen und ändern',
  makeText: 'Beschreiben Sie, was Sie möchten, und fordern Sie jederzeit Änderungen an. Sie müssen weder Code schreiben noch lesen.',

  behindTitle: 'Datenbank, Versionsverlauf und Analyse für jede App',
  behindText:
    'Alles, was Sie für den Betrieb einer echten App brauchen, ist bereits integriert und einfach zu verwalten – auch ohne Code zu lesen.',

  yoursTitle: 'Volle Kontrolle, wenn Sie möchten',
  yoursText: 'Auch für Entwickler gemacht – und für alle, die ihre App vollständig in eigener Hand behalten möchten.',

  features: {
    build: {
      name: 'Bauen',
      title: 'Beschreiben und online stellen',
      text: 'Sagen Sie unserem Agenten, was Sie brauchen, oder nutzen Sie Claude Code, Codex oder Cursor. Innerhalb weniger Minuten ist Ihre App unter einem eigenen Link online – ohne Server, Datenbank oder Konto einzurichten.',
      points: ['Integrierten Agenten nutzen oder eigenen per MCP verbinden', 'In wenigen Minuten ein Link zum Teilen', 'Kostenlos starten, ohne Anmeldung'],
      alt: 'Die Platzbuchungsseite mit vier Plätzen im Stundentakt und beschrifteten gebuchten Zeiten',
    },
    change: {
      name: 'Ändern',
      title: 'Fragen stellen und Änderungen anfordern',
      text: 'Ihre Apps bleiben in Ihrer Liste auf der Bauen-Seite, jede mit eigenem Chat. Fragen Sie nach Besuchern, Einträgen oder Problemen oder beschreiben Sie, was geändert werden soll. Den Editor-Link können Sie auch an Ihren eigenen Agenten weitergeben.',
      points: ['Nach Besuchern, Einträgen und Fehlern fragen', 'Funktionierende Änderungen automatisch online stellen oder zuerst als Entwurf prüfen', 'Der Code bleibt im Hintergrund, solange Sie ihn nicht ansehen möchten'],
      alt: 'Die Bauen-Seite mit einer Frage zu den wöchentlichen Platzbuchungen, der Antwort des Agenten und einem Entwurf zum Testen',
    },
    drafts: {
      name: 'Entwürfe',
      title: 'Änderungen vorab in der Vorschau testen',
      text: 'Größere Änderungen entstehen in einem Entwurf: einer eigenen Vorschau Ihrer App mit einer Kopie Ihrer Einträge. Sie können alles in Ruhe testen, ohne die echten Einträge zu verändern, und das Ergebnis mit einem Klick online stellen.',
      points: ['Eigener Vorschau-Link zum Testen und für Feedback', 'Testdaten als Kopie Ihrer echten Einträge', 'Online stellen, wenn alles passt, oder verwerfen'],
      alt: 'Eine Entwurfsvorschau der Platzbuchungsseite mit violett markierten Trainerstunden auf Basis von Testdaten',
    },
    history: {
      name: 'Verlauf',
      title: 'Jede Änderung gespeichert, mit einem Klick zurück',
      text: 'Jede Änderung erzeugt eine neue Version mit einer klaren Beschreibung, was angepasst wurde. Wenn etwas schiefgeht, wechseln Sie mit einem Klick zu einer früheren Version zurück – unter demselben Link, und alle Einträge bleiben erhalten.',
      points: ['Klare Übersicht, was angefordert und geändert wurde', 'Mit einem Klick zu jeder früheren Version zurückkehren', 'Alle Versionen teilen sich dieselben Einträge, sodass nichts verloren geht'],
      alt: 'Der Verlauf der App mit allen Versionen in Reihenfolge, wobei die neueste als online markiert ist',
    },
    about: {
      name: 'Über die App',
      title: 'Integrierte Dokumentation, die aktuell bleibt',
      text: 'Bei jeder Änderung hält der Agent fest, was Ihre App tut, wer sie nutzt und warum sie so funktioniert. Sie lesen das in verständlicher Sprache, und spätere Änderungen bauen auf diesem Kontext auf, statt zu raten.',
      points: ['Verständliche Zusammenfassung der App-Funktionen', 'Wichtige Entscheidungen für künftige Änderungen gespeichert', 'Testhinweise direkt bei jeder Version gespeichert'],
      alt: 'Die Ansicht „Über“ beschreibt die Platzbuchungs-App, ihre Nutzer und ihre Funktionen in verständlicher Sprache',
    },
    records: {
      name: 'Einträge',
      title: 'Integrierte Datenbank und Dateispeicher',
      text: 'Buchungen, Anmeldungen und Punktestände liegen in der eigenen Datenbank Ihrer App und bleiben bei Änderungen sicher erhalten. Alle Tabellen sehen Sie direkt im Editor – neben den Dateien, die Ihre App speichert.',
      points: ['Eigene Datenbank für jede App, die eine braucht', 'Tabellen direkt im Editor einsehen', 'Gespeicherte Dateien direkt neben Ihren Einträgen'],
      alt: 'Die Ansicht „Einträge“ zeigt Buchungen und Mitglieder übersichtlich Tabelle für Tabelle',
    },
    keys: {
      name: 'Schlüssel und Passwörter',
      title: 'Schlüssel und Passwörter bleiben vertraulich',
      text: 'Wenn Ihre App ein Passwort oder einen Schlüssel für einen externen Dienst braucht, fragt der Agent nur nach dem Namen. Sie tragen den Wert im Editor ein – dort wird er verschlüsselt gespeichert und nie wieder angezeigt. Nur Ihre App kann ihn lesen.',
      points: ['Der Agent sieht Ihre Werte nie', 'Verschlüsselt gespeichert und nie wieder angezeigt', 'Werte jederzeit aktualisieren oder ersetzen'],
      alt: 'Die Ansicht „Schlüssel und Passwörter“ zeigt ein hinterlegtes Passwort für die Anmeldung mit verborgenem Wert',
    },
    analytics: {
      name: 'Analyse',
      title: 'Datenschutzfreundliche Besucherzahlen ohne Cookies',
      text: 'Aktivieren Sie die Analyse, um Besucherzahlen, Seitenaufrufe, Herkunft und Gerätetypen zu sehen. Gezählt wird direkt auf dem Server – ohne Cookies und ohne Tracking-Skripte.',
      points: ['Besucher, Seitenaufrufe und Herkunft', 'Keine Cookies und kein personenbezogenes Tracking', 'Ausgeschaltet, bis Sie die Analyse aktivieren'],
      alt: 'Analyse-Diagramm mit den täglichen Besucherzahlen der letzten 30 Tage',
    },
    domain: {
      name: 'Domain',
      title: 'Eigene Domain nutzen',
      text: 'Jede App startet unter einem eigenen Link bei uns. Wenn sie wächst, ziehen Sie auf Ihre eigene Domain um – App, Editor und Einträge bleiben dabei unverändert. Aufrufe des alten Links werden automatisch weitergeleitet.',
      points: ['Für gemeinnützige Organisationen auf Anfrage, für Unternehmen nach Vereinbarung', 'App, Editor und Einträge bleiben unverändert', 'Alte Links leiten automatisch weiter'],
      alt: 'Die App-Adresse wechselt von einem Link auf genhttp.run zur eigenen Domain des Tennisclubs',
    },
    code: {
      name: 'Code und Git',
      title: 'Code jederzeit einsehen, klonen oder exportieren',
      text: 'Wechseln Sie im Editor in die vollständige Ansicht, um Code, Protokolle und Kennzahlen jeder Version einzusehen. Klonen Sie das Repository mit Git und pushen Sie Änderungen – oder laden Sie ein eigenständiges .NET-Projekt herunter, das überall läuft.',
      points: ['Dateien über Versionen hinweg vergleichen', 'Git-Workflow: Commits auf main erstellen Versionen, Branches erstellen Entwürfe', 'Eigenständiges Projekt samt Datenbank herunterladen'],
      alt: 'Die vollständige Ansicht des Editors mit den Dateien und dem Quellcode der App',
    },
    publish: {
      name: 'Showcase und Quellcode',
      title: 'App präsentieren oder Quellcode teilen',
      text: 'Nehmen Sie Ihre App in den Showcase auf, damit andere sie ausprobieren können, oder veröffentlichen Sie den Quellcode unter einer Open-Source-Lizenz, damit ihn alle lesen, mit einem Stern versehen und herunterladen können. Ihre Einträge, Dateien und Schlüssel sind dabei nie enthalten.',
      points: ['Im Showcase mit Screenshot und Kurzbeschreibung präsentieren', 'Quellcode unter MIT oder einer anderen Open-Source-Lizenz veröffentlichen', 'Einträge, Schlüssel und Besucherdaten bleiben immer privat'],
      alt: 'Ansicht des veröffentlichten Quellcodes der Platzbuchungs-App mit Dateien, Dokumentation, Versionen und der MIT-Lizenz',
    },
  },

  draftBadge: 'Entwurf',
  domainOwn: 'Produktion',
  domainSubject: 'Anfrage für eine eigene Domain',
  domainAsk: 'Nach einer Domain fragen',
  zoom: 'Vergrößern',
  close: 'Schließen',

  closeTitle: 'Kostenlos zum Ausprobieren.',
  closeAccent: 'Keine Anmeldung nötig.',
  closeBuild: 'App erstellen',
  closeShip: 'App veröffentlichen',
  openSource: (selfHosting, github) => (
    <>
      GenHTTP Lambda ist Open Source. Nutzen Sie es hier oder {selfHosting('hosten Sie es selbst auf Ihrem eigenen Server')}. Der Code liegt auf{' '}
      {github('GitHub')}.
    </>
  ),
};
