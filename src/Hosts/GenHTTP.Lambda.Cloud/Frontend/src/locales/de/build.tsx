import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Website mit KI erstellen',
  intro:
    'Beschreiben Sie, welche Website oder App Sie möchten, und unsere KI erstellt und hostet sie für Sie. In wenigen Minuten erhalten Sie einen Link zum Teilen, kostenlos und ohne Anmeldung.',
  points: [
    {
      title: 'Ohne Programmierkenntnisse',
      text: 'Beschreiben Sie in einfachen Worten, was Ihre Website können soll. Unsere KI erstellt sie für Sie, ganz ohne technische Einrichtung.',
    },
    {
      title: 'Kostenloses Hosting inklusive',
      text: 'Ihre Website läuft auf unseren Servern, um Sicherheit und Updates kümmern wir uns automatisch. Sie brauchen weder Hosting-Tarif noch Server oder Domain.',
    },
    {
      title: 'In Minuten online',
      text: 'Teilen Sie Ihren Link sofort. Ihre Website speichert, was Besucher eintragen – etwa Anmeldungen, Stimmen, Nachrichten oder Punkte –, sodass alle denselben aktuellen Stand sehen.',
    },
  ],

  questionsTitle: 'Bevor Sie loslegen',
  questions: (offline, removed) => [
    [
      'Kann KI kostenlos eine Website für mich erstellen?',
      'Ja. Beschreiben Sie einfach, was Sie möchten, und unsere KI erstellt Ihre Website, hostet sie und liefert Ihnen einen Link. Weder Anmeldung noch Kreditkarte oder Testphase sind nötig.',
    ],
    [
      'Was für eine Website kann ich erstellen?',
      'Eine, die für die Besucher etwas tut: eine Buchungsseite für Plätze oder Räume, eine Umfrage, eine Anmeldeliste, ein Quiz, eine Bestenliste, eine Veranstaltungsseite oder ein Spiel für Freunde. Beschreiben Sie sie mit Ihren eigenen Worten, so wie Sie sie einer Person erklären würden.',
    ],
    [
      'Kann ich eine App ohne Programmierkenntnisse erstellen?',
      'Ja. Mit Code müssen Sie nie in Berührung kommen. Beschreiben Sie einfach, was Ihre Website, App oder Ihr Spiel können soll, und die KI erledigt den Rest.',
    ],
    [
      'Brauche ich Hosting, einen Server oder eine Domain?',
      'Nein. Ihre Website läuft auf unseren Servern – Hosting, Sicherheit und Updates sind inklusive. Sie erhalten sofort einen Link zum Teilen und müssen auch keine Domain kaufen.',
    ],
    [
      'Bleibt es dauerhaft kostenlos?',
      `Die Website bleibt kostenlos und online, solange sie genutzt wird. Nach ${offline} Tagen ohne Besuch oder Änderung wird sie offline genommen und nach ${removed} Tagen gelöscht. Gemeinnützige Organisationen wie Vereine und Open-Source-Projekte können bei uns anfragen, dass ihre Website dauerhaft online bleibt, auch wenn kaum jemand sie besucht, und unter einer eigenen Domain erreichbar ist, die sie mitbringen und selbst einrichten.`,
    ],
    [
      'Kann ich meine eigene Domain verwenden?',
      'Ihre Website startet mit einer eigenen Adresse auf unserer Domain. Eine eigene Domain ist für gemeinnützige Organisationen wie Vereine und Open-Source-Projekte auf Anfrage möglich, für Unternehmen nach Vereinbarung.',
    ],
    [
      'Zeigt meine Website Werbung?',
      'Nein, wir zeigen keine Werbung. Die KI fügt unten eine kleine Zeile ein, wo die Website erstellt wurde, und entfernt sie auf Wunsch.',
    ],
    [
      'Können Besucher Anmeldungen, Stimmen oder Nachrichten eintragen?',
      'Ja. Ihre Website speichert alle Eingaben, sodass alle, die den Link öffnen, dieselben Einträge, Stimmen und Punkte sehen.',
    ],
    [
      'Wie öffnen andere meine Website?',
      'Schicken Sie einfach den Link. Er öffnet sich in jedem Browser auf Handy oder Computer – ohne Installation und ohne App Store.',
    ],
    [
      'Wie ändere ich meine Website später?',
      'Ihre Website bleibt in Ihrer Liste auf dieser Seite. Dort können Sie jederzeit Änderungen anfordern oder nachsehen, wie sie genutzt wird. Auf einem anderen Gerät nutzen Sie einfach Ihren Editor-Link. Wenn eine Änderung nicht passt, können Sie jederzeit zu einer früheren Version zurückkehren.',
    ],
  ],

};
