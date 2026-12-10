import type { Messages } from '../en';

export const enterpriseLanding: Messages['enterpriseLanding'] = {
  eyebrow: 'Apps für Ihr Team',
  headline: 'Beschreiben Sie das Tool, das Ihr Team braucht.',
  headlineAccent: 'Ein KI-Agent erstellt es und stellt es hier online.',
  intro:
    'Formulare, Buchungskalender oder Team-Übersichten: Beschreiben Sie in eigenen Worten, was Sie brauchen. Nach wenigen Minuten erhalten Sie einen Link, den Sie mit Ihren Kolleginnen und Kollegen teilen können – und spätere Änderungen laufen genauso, ganz ohne Programmieren.',
  describe: 'App erstellen',
  own: 'Eigenen KI-Agenten verwenden',

  examplesTitle: 'Was Teams hier erstellen',
  examples: [
    { title: 'Formulare und Freigaben', text: 'Urlaubsanträge, Beschaffungen und Feedback-Formulare mit klaren Freigabeprozessen.' },
    { title: 'Buchungen', text: 'Besprechungsräume, Arbeitsplätze und Geräte im Überblick, damit alle sofort sehen, was frei ist.' },
    { title: 'Listen und Übersichten', text: 'Support-Anfragen, Bestände und Onboarding-Checklisten mit klaren Zuständigkeiten.' },
    { title: 'Teamseiten', text: 'Dienstpläne, Handbücher und Ankündigungen unter einem einzigen Link für das ganze Team.' },
  ],

  stepsTitle: 'So funktioniert es',
  steps: [
    {
      title: 'Beschreiben, was Sie brauchen',
      text: 'Erklären Sie, was die App tun soll, so wie Sie es einer Kollegin oder einem Kollegen beschreiben würden, oder wählen Sie eine der Ideen unter dem Eingabefeld.',
    },
    {
      title: 'Link teilen',
      text: 'Wenige Minuten später ist Ihre App hier online. Teilen Sie den App-Link mit Ihrem Team und bewahren Sie Ihren Editor-Link auf, um später Änderungen vorzunehmen.',
    },
    {
      title: 'Jederzeit anpassen',
      text: 'Kommen Sie einfach in denselben Chat zurück, um neue Funktionen hinzuzufügen, etwas anzupassen oder nach Nutzung und eingegangenen Einträgen zu fragen. Frühere Versionen bleiben gespeichert, sodass Sie jederzeit zurückwechseln können.',
    },
  ],

  questionsTitle: 'Gut zu wissen',
  questions: (showcase) => [
    [
      'Muss ich programmieren können?',
      'Nein. Sie beschreiben, was Ihre App tun soll, und der Agent übernimmt den Rest. Code müssen Sie sich nie ansehen.',
    ],
    [
      'Wer kann meine App öffnen?',
      'Alle, die den Link haben und diese Seite erreichen können. Teilen Sie ihn einfach mit den Kolleginnen und Kollegen, die die App nutzen sollen.',
    ],
    [
      'Wo werden die eingegebenen Daten gespeichert?',
      'Jede App speichert ihre eigenen Einträge direkt auf dieser Installation, die von Ihrer Organisation betrieben wird.',
    ],
    [
      'Wie finde ich meine App später wieder?',
      'Dieser Browser speichert Ihre Apps in der Seitenleiste auf der Seite zum Erstellen. Auf einem anderen Gerät öffnen Sie die App über Ihren Editor-Link – bewahren Sie ihn sicher auf, denn er lässt sich nicht wiederherstellen.',
    ],
    [
      'Was mache ich, wenn etwas nicht mehr funktioniert?',
      'Schreiben Sie dem Agenten im selben Chat, was nicht stimmt. Falls eine kürzliche Änderung ein Problem verursacht hat, können Sie im Editor der App die vorherige Version wieder online stellen.',
    ],
    [
      'Kann ich sehen, was Kolleginnen und Kollegen erstellt haben?',
      <>Freigegebene interne Apps finden Sie im {showcase('Showcase')}.</>,
    ],
  ],
};
