import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Website mit KI erstellen',
  intro:
    'Beschreiben Sie, welche Website oder App Sie möchten, und wir erstellen und hosten sie für Sie. In wenigen Minuten erhalten Sie einen Link zum Teilen, kostenlos und ohne Anmeldung.',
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
      'Kann ich mit KI wirklich kostenlos eine Website erstellen?',
      `Ja. Beschreiben Sie einfach, was Sie möchten, und unsere KI erstellt Ihre Website, hostet sie und liefert Ihnen sofort einen fertigen Link. Weder Anmeldung noch Kreditkarte oder Testphase sind nötig. Ihre Website bleibt online, solange sie genutzt wird: Nach ${offline} Tagen ohne Besuch oder Änderung wird sie offline genommen und nach ${removed} Tagen gelöscht.`,
    ],
    [
      'Brauche ich Hosting, einen Server oder eine Domain?',
      'Nein. Ihre Website läuft auf unseren Servern – Hosting, Sicherheit und Updates sind inklusive. Sie erhalten sofort einen Link zum Teilen und müssen auch keine Domain kaufen.',
    ],
    [
      'Kann ich eine App ohne Programmierkenntnisse erstellen?',
      'Ja. Mit Code müssen Sie nie in Berührung kommen. Beschreiben Sie einfach, was Ihre Website, App oder Ihr Spiel können soll, und die KI erledigt den Rest.',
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
