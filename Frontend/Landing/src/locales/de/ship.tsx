import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Agenten verbinden',
  title: 'Mit dem Agenten veröffentlichen, den Sie bereits nutzen',
  intro:
    'Verbinden Sie Claude Code, Codex, Cursor oder einen beliebigen MCP-fähigen Agenten mit dieser Installation. Ihr Agent kann Apps erstellen, Änderungen in Entwürfen testen, Updates deployen und Logs lesen – jede App erhält dabei eine eigene URL und Datenbank.',
  stepsTitle: 'In drei Schritten zur veröffentlichten App',
  step: (n) => `Schritt ${n}`,
  steps: [
    {
      title: 'Einmal verbinden',
      body: 'Tragen Sie die Adresse des MCP-Servers dieser Installation in Ihrem Agenten ein. Ein API-Schlüssel ist nicht nötig: Jede App ist durch ihren eigenen Editor-Schlüssel geschützt.',
    },
    {
      title: 'Bauen oder veröffentlichen lassen',
      body: 'Beschreiben Sie eine neue App oder lassen Sie Ihren Agenten ein bestehendes Projekt veröffentlichen. Er schreibt den Code, prüft die Kompilierung und stellt die App online.',
    },
    {
      title: 'Editor-Link sichern',
      body: 'Sie erhalten eine öffentliche App-URL und einen privaten Editor-Link. Teilen Sie die App-URL mit den Nutzern und bewahren Sie den Editor-Link für spätere Änderungen auf.',
    },
  ],
  sayLike: 'Probieren Sie dann zum Beispiel',
  asks: ['Erstelle ein Gästebuch mit einer Freigabeseite für neue Einträge.', 'Veröffentliche diese App hier und schick mir den Link.'],
  noAgent: 'Kein eigener Agent? Nutzen Sie den Build-Agenten',

  questionsTitle: 'Gut zu wissen',
  questions: (create) => [
    [
      'Welche Agenten lassen sich verbinden?',
      'Jeder Agent, der Remote-MCP-Server über HTTP unterstützt – darunter Claude Code, Claude, Codex, Cursor und VS Code.',
    ],
    [
      'Wie aktualisiere ich eine App später?',
      'Geben Sie Ihrem Agenten für die nächste Änderung den Editor-Link der App, oder öffnen Sie ihn im Editor, um Versionen, Code, Einträge und Logs anzusehen. Änderungen lassen sich in einem Entwurf mit Testdaten testen, bevor sie online gehen.',
    ],
    [
      'Kann ich mit Git an einer App arbeiten?',
      'Ja. Jede App ist ein Git-Repository: Klonen Sie es aus dem Editor, pushen Sie Commits auf main für neue Versionen oder pushen Sie einen Branch für einen Entwurf mit eigener Vorschau.',
    ],
    [
      'Wohin gehören API-Schlüssel und Passwörter?',
      'Niemals in den Code. Ihr Agent legt die benötigten Secret-Namen fest, und Sie tragen die Werte im Editor ein. Die Werte werden verschlüsselt gespeichert und können nie wieder ausgelesen werden – auch nicht vom Agenten.',
    ],
    [
      'Kann ich eine App ohne Agenten schreiben?',
      <>Ja. Sie können {create('den Code selbst schreiben')} und dabei von einer der Demos ausgehen. Jede App ist ein C#-GenHTTP-Handler, der direkt auf diesem Server kompiliert wird.</>,
    ],
  ],
  profiles: {
    enterprise: {
      asks: [
        'Erstelle ein Formular für Urlaubsanträge mit einer Freigabeseite für die Teamleitung.',
        'Veröffentliche diese App hier und schick mir den Link.',
      ],
    },
  },
};
