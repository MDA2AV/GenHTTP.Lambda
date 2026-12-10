import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Kostenloses Hosting mit Datenbank für Vibe-Coding-Apps',
  title: 'Von localhost zum öffentlichen Link',
  intro:
    'Sie haben mit Claude Code, Codex oder Cursor eine App gebaut, die bisher nur lokal läuft? Verbinden Sie Ihren Agenten per MCP und lassen Sie ihn die App hier deployen. Wenige Minuten später ist sie unter einer öffentlichen URL erreichbar – mit kostenlosem Backend: eigener Datenbank und Echtzeit-Updates für alle Besucher.',
  facts: ['Kostenlos', 'Ohne Anmeldung', 'Ohne Kreditkarte', 'Ohne Installation'],

  stepsTitle: 'In drei Schritten aus Claude Code, Codex oder Cursor deployen',
  step: (n) => `Schritt ${n}`,
  steps: [
    {
      title: 'Agenten einmalig verbinden',
      body: 'Hinterlegen Sie die Adresse unseres Remote-MCP-Servers in Claude Code, Codex, Cursor oder einem anderen kompatiblen Agenten. Die Einrichtung dauert weniger als eine Minute und ist nur einmal nötig.',
    },
    {
      title: 'Veröffentlichen lassen',
      body: 'Sagen Sie Ihrem Agenten, er soll die App hier online stellen. Er passt sie an, deployt sie und prüft, ob sie antwortet – ganz ohne GitHub-Repo, CI-Pipeline oder Docker-Setup.',
    },
    {
      title: 'Link teilen',
      body: 'Sie erhalten eine öffentliche URL und einen privaten Editor-Link. Den öffentlichen Link können Sie frei teilen; den Editor-Link bewahren Sie für spätere Änderungen auf.',
    },
  ],

  togetherTitle: 'Mehr als statisches Hosting: kostenloses Backend mit Datenbank und Multiplayer',
  together:
    'Statische Hoster liefern jedem Browser eine isolierte Kopie aus, sodass Daten im localStorage auf einem einzelnen Gerät bleiben. Hier erhält jede App eine eigene Datenbank und Echtzeit-Updates vom Server. Aktionen sind für alle sofort sichtbar, und die Daten bleiben über Besuche hinweg erhalten.',
  sayLike: 'Probieren Sie in Ihrem Projekt dann zum Beispiel einen Prompt wie',
  asks: [
    'Veröffentliche diese App auf GenHTTP Lambda und schick mir den Link.',
    'Speichere die Highscores gemeinsam, damit alle dieselbe Live-Bestenliste sehen.',
  ],

  questionsTitle: 'Bevor Sie Ihre App online stellen',
  questions: (offline, removed, showcase, terms, selfHosting) => [
    [
      'Ist das wirklich kostenlos?',
      <>
        Ja – ohne Anmeldung, Kreditkarte oder Testphase. Ihre App bleibt online, solange sie genutzt wird. Nach{' '}
        {offline} Tagen ohne Aufruf oder Änderung wird sie offline genommen, nach {removed} Tagen gelöscht.
        Gemeinnützige Organisationen wie Open-Source-Projekte, Vereine und Verbände können bei uns anfragen, dass ihre
        App dauerhaft online bleibt, auch wenn kaum jemand sie aufruft, und unter einer eigenen Domain erreichbar ist,
        die sie mitbringen und selbst einrichten.
      </>,
    ],
    [
      'Wie deploye ich eine App, die ich mit Claude Code, Codex oder Cursor erstellt habe?',
      'Hinterlegen Sie einmalig die MCP-Server-Adresse in Ihrem Agenten und bitten Sie ihn, die App zu veröffentlichen. Er deployt die App, prüft, ob sie läuft, und gibt Ihnen den öffentlichen Link zurück. Dasselbe funktioniert mit jedem anderen Agenten, der Remote-MCP-Server unterstützt.',
    ],
    [
      'Wie teile ich eine App, die auf localhost läuft?',
      'localhost selbst lässt sich nicht teilen: Es verweist nur auf Ihren eigenen Rechner, solange die App dort läuft, und ein Tunnel funktioniert nicht mehr, sobald Sie Ihren Laptop zuklappen. Wenn Sie hier veröffentlichen, läuft die App auf unseren Servern und ihr öffentlicher Link bleibt rund um die Uhr erreichbar.',
    ],
    [
      'Kann ich ein Claude-Artifact oder eine HTML-Seite mit einem öffentlichen Link teilen?',
      'Ja. Fügen Sie die MCP-Server-Adresse in Claude als eigenen Connector oder in Ihrem Coding-Agenten hinzu und bitten Sie ihn, die Seite hier zu veröffentlichen. Jeder kann den Link ohne Konto öffnen, und die Seite kann Eingaben der Besucher in einer eigenen Datenbank speichern.',
    ],
    [
      'Gibt es kostenloses Backend-Hosting mit Datenbank?',
      'Ja, es gehört zu jeder App: eigene Datenbank, Dateispeicher und Echtzeit-Updates – ohne Server, Supabase, Firebase oder einen anderen Backend-Dienst, den Sie einrichten oder bezahlen müssten.',
    ],
    [
      'Kann ich mein Spiel ohne eigenen Server multiplayerfähig machen?',
      'Ja. Da jede App mit einem echten Backend auf unseren Servern läuft, können Sie Ihren Agenten einfach bitten, Ihr Spiel multiplayerfähig zu machen – Züge und Punktestände werden dann zwischen allen geöffneten Browsern synchronisiert.',
    ],
    [
      'Muss meine App ein bestimmtes Framework oder eine feste Struktur verwenden?',
      'Nein. Ihr Agent übernimmt die Anpassung: Frontend-Seiten, Styles und Bilder werden unverändert hochgeladen, und die Serverlogik wird für den Betrieb auf GenHTTP Lambda angepasst.',
    ],
    [
      'Wie aktualisiere ich die App später?',
      'Bewahren Sie den Editor-Link auf, den Sie beim Veröffentlichen erhalten. Geben Sie ihn für weitere Änderungen an Ihren Agenten oder öffnen Sie ihn im Browser. Jede Aktualisierung erzeugt eine neue Version unter derselben URL, und Sie können jederzeit zu einer früheren Version zurückkehren.',
    ],
    [
      'Kann ich Änderungen per Git pushen?',
      'Ja. Jede App ist zugleich ein Git-Repository. Kopieren Sie die Klon-URL aus dem Editor, nehmen Sie Ihre Änderungen lokal vor und pushen Sie: Commits auf main erzeugen neue Versionen, und ein gepushter Branch legt einen Entwurf mit eigener Vorschau-URL an.',
    ],
    [
      'Wohin gehören meine API-Schlüssel?',
      'Niemals in den Code. Ihr Agent nennt den benötigten Schlüsselnamen, und Sie tragen den Wert im Editor ein. Die Werte werden verschlüsselt gespeichert und lassen sich weder im Editor noch vom Agenten wieder auslesen.',
    ],
    [
      'Kann ich meinen Code später exportieren?',
      'Ja, der Code gehört Ihnen. Sie können im Editor jederzeit ein eigenständiges Projekt samt Datenbank herunterladen oder den vollständigen Git-Verlauf klonen.',
    ],
    [
      'Kann ich es stattdessen auf meinem eigenen Server hosten?',
      <>
        Ja. GenHTTP Lambda ist Open Source, und die Community Edition stellt dieselbe Plattform als einzelnen
        Docker-Container für Ihren eigenen Server bereit. Details finden Sie unter{' '}
        {selfHosting('Cloud vs. Self-Hosting')}.
      </>,
    ],
    [
      'Wer kann meine App sehen?',
      <>
        Jeder, der den Link kennt. Ihre App wird nirgends öffentlich gelistet, sofern Sie sie nicht selbst in den{' '}
        {showcase('Showcase')} aufnehmen.
      </>,
    ],
    [
      'Gibt es Einschränkungen, was ich veröffentlichen darf?',
      <>
        Es gelten die üblichen Sicherheitsregeln – also kein Phishing, keine Malware und keine missbräuchlichen Inhalte.
        Unsere {terms('Nutzungsbedingungen')} sind kurz und klar formuliert.
      </>,
    ],
  ],
  noAgent: 'Kein eigener Agent? Direkt hier bauen',

};
