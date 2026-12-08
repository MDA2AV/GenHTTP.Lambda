import type { EditorMessages } from '../en';

export const openSource: EditorMessages['openSource'] = {
  loading: 'Lädt …',
  loadFailed: 'Der Open-Source-Status konnte nicht geladen werden.',
  hint: (tool) => (
    <>
      Durch die Veröffentlichung lässt sich jede Version des Codes dieses Lambdas unter der gewählten Lizenz öffentlich
      lesen, mit einem Stern versehen und herunterladen. Laufzeitdaten sind nie enthalten. Nur wer den Editor-Schlüssel
      hat (oder ein Agent über {tool}), kann den Code veröffentlichen oder die Veröffentlichung aufheben.
    </>
  ),
  hintSimple:
    'Mit der Veröffentlichung kann jeder ansehen, wie Ihre App aufgebaut ist, und sie unter Ihrer gewählten Lizenz weiterverwenden. Die Daten Ihrer App bleiben privat, und Sie können die Veröffentlichung jederzeit aufheben.',
  open: 'Quellcode-Seite öffnen',
  switch: 'Quellcode veröffentlichen',
  publishedNow: (license) => `Veröffentlicht unter ${license}. Jeder kann den Code einsehen und herunterladen.`,
  off: 'Privat. Niemand kann den Code sehen, bis Sie ihn veröffentlichen.',
  keptStars: (stars) =>
    stars === 1
      ? 'Ihr Stern bleibt erhalten, falls Sie später erneut veröffentlichen.'
      : `Ihre ${stars} Sterne bleiben erhalten, falls Sie später erneut veröffentlichen.`,
  published: 'Veröffentlicht. Der Quellcode ist jetzt öffentlich.',
  saved: 'Gespeichert.',
  saveFailed: 'Der Quellcode konnte nicht veröffentlicht werden.',
  withdrawn: 'Veröffentlichung aufgehoben. Die öffentliche Quellcode-Seite wurde entfernt.',
  withdrawFailed: 'Die Veröffentlichung des Quellcodes konnte nicht aufgehoben werden.',
  whatTitle: 'Was veröffentlicht wird',
  what: [
    'Der Code Ihrer App, einschließlich aller früheren Stände',
    'Seiten, Stile und Bilder, die die App ausliefert',
    'App-Beschreibung und Testhinweise',
    'Die Kurznotiz zu jeder Änderung',
  ],
  neverTitle: 'Was privat bleibt',
  never: [
    'Einträge, gespeicherte Dateien sowie Schlüssel und Passwörter',
    'Ihre ursprünglichen Chat-Eingaben',
    'Besucherstatistiken und Aktivitätsprotokolle',
    'Ihr Editor-Link',
  ],
  careful:
    'Der gesamte Code wird öffentlich, einschließlich früherer Stände. Schreiben Sie Passwörter oder API-Schlüssel nie direkt in den Code, sondern hinterlegen Sie sie unter „Schlüssel und Passwörter“, damit sie privat bleiben.',
  licenseLabel: 'Lizenz',
  licenseHint: 'Legt fest, wie andere Ihren Code nutzen dürfen. MIT ist am weitesten verbreitet und erlaubt die Weiterverwendung, solange Ihr Name genannt bleibt.',
  readLicense: 'Lizenztext lesen',
  authorLabel: 'Autorenname',
  optional: 'optional',
  authorPlaceholder: (key) => `Die Autoren von ${key}`,
  authorHint: 'Ihr Name oder Ihre Organisation – angezeigt auf der Quellcode-Seite und in der Lizenzdatei. Bleibt das Feld leer, nennt die Lizenz die Autoren dieser App.',
  publish: 'Veröffentlichen',
  save: 'Änderungen speichern',
  allSaved: 'Alle Änderungen gespeichert.',
  takeDown: 'Veröffentlichung aufheben',
  confirm: 'Veröffentlichung des Quellcodes aufheben?',
  confirmText:
    'Die öffentliche Quellcode-Seite und die Downloads werden sofort entfernt. Wer den Code bereits heruntergeladen hat, darf ihn weiterhin unter der jeweiligen Lizenz nutzen. Bestehende Sterne bleiben erhalten, falls Sie später erneut veröffentlichen.',
  keep: 'Veröffentlicht lassen',
  stars: (count) => (count === 1 ? '1 Stern' : `${count} Sterne`),
  sidebar: 'Quellcode',
};
