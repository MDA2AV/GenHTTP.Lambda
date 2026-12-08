import type { EditorMessages } from '../en';

export const context: EditorMessages['context'] = {
  docs: {
    title: 'Dokumentation',
    titleSimple: 'Über Ihre App',
    hint: 'Beschreibt, was die App tut, für wen sie gedacht ist und welche wichtigen technischen Entscheidungen getroffen wurden. Agenten aktualisieren diese Dokumentation bei jeder Änderung und speichern sie pro Version, damit auch ältere Stände korrekt dokumentiert bleiben.',
    hintSimple: 'Eine verständliche Zusammenfassung, was Ihre App tut. Der Agent hält sie bei jeder Änderung aktuell.',
    inDraft: 'Dokumentation für diesen Entwurf. Sie ersetzt die aktuelle Dokumentation, sobald Sie den Entwurf online stellen.',
    pages: { product: 'Produkt', decisions: 'Entscheidungen' },
    emptyTitle: 'Noch keine Dokumentation',
    emptyText: (code) => (
      <>
        Agenten speichern die Produktdokumentation in {code('docs/product.md')} und technische Entscheidungen in{' '}
        {code('decisions.md')} direkt neben Ihrem Code in jeder Version.
      </>
    ),
    emptySimpleTitle: 'Noch keine Beschreibung',
    emptySimple: 'Bitten Sie den Agenten um eine Zusammenfassung Ihrer App. Er hält diese Seite bei jeder Änderung aktuell.',
    ask: 'Dokumentation vom Agenten schreiben lassen',
    describe: 'Vom Agenten zusammenfassen lassen',
    writePrompt: 'Schreibe die Dokumentation für diese App: was sie tut, für wen sie gedacht ist und welche wichtigen technischen Entscheidungen dahinterstehen.',
    describePrompt: 'Schreibe für den Bereich „Über die App“ eine leicht verständliche Zusammenfassung, was diese App tut.',
    decisionsPrompt: 'Dokumentiere die wichtigsten technischen Entscheidungen hinter dieser App und warum sie getroffen wurden.',
    missingProduct: 'Noch keine Produktübersicht',
    missingProductText: 'Erklärt in verständlicher Sprache, was die App tut, wer sie nutzt und welche Hauptfunktionen sie bietet.',
    missingDecisions: 'Noch keine technischen Entscheidungen dokumentiert',
    missingDecisionsText: 'Erklärt den Aufbau der App, wie sie Daten speichert, wichtige Abhängigkeiten und Abwägungen für künftige Änderungen.',
    correctText: 'Der Agent erstellt und aktualisiert diese Zusammenfassung anhand Ihrer Angaben. Fehlt etwas oder stimmt etwas nicht?',
    correct: 'Vom Agenten aktualisieren lassen',
    correctPrompt: 'Aktualisiere die Beschreibung der App: ',
    placeholder: 'Erkläre, warum Einträge ein Jahr lang aufbewahrt werden',
  },
  tests: {
    title: 'Tests',
    hint: 'Anleitungen zur automatischen Prüfung, Skripte und Testdaten, die mit jeder Version gespeichert werden. Agenten halten sie aktuell und führen sie aus, bevor eine Änderung abgeschlossen wird.',
    inDraft: 'Tests für diesen Entwurf. Führen Sie sie gegen die Vorschau des Entwurfs aus, bevor Sie ihn online stellen.',
    pages: { testing: 'Testanleitung' },
    emptyTitle: 'Noch keine Tests',
    emptyText: (code) => (
      <>
        Test-Checklisten und Befehle liegen in {code('tests/README.md')}, zusammen mit Prüfskripten und Testdaten.
      </>
    ),
    ask: 'Tests vom Agenten schreiben lassen',
    writePrompt: 'Schreibe automatisierte Tests für diese App: was weiterhin funktionieren muss sowie ein Testskript, das gegen die Vorschau läuft.',
    missing: 'Noch keine Testanleitung',
    missingText: 'Dokumentiert, was weiter funktionieren muss, wie es überprüft wird und wie die Test-Skripte ausgeführt werden.',
    placeholder: 'Prüfen, ob eine volle Liste neue Einträge ablehnt',
  },
  files: 'Dateien',
  noFiles: 'Keine weiteren Dateien.',
  none: 'fehlt',
  missingPill: 'Noch nicht geschrieben',
  changedIn: (version) => `In Version ${version} aktualisiert`,
  changedInDraft: 'In diesem Entwurf aktualisiert',
  showChanges: 'Diff anzeigen',
  hideChanges: 'Diff ausblenden',
  noChanges: 'Keine Änderungen.',
  edit: 'Bearbeiten',
  olderVersion: 'Gespeicherte Versionen sind schreibgeschützt. Bearbeiten Sie die Dokumentation in der neuesten Version oder in einem Entwurf.',
  writeIt: 'Manuell schreiben',
  askPage: 'Vom Agenten schreiben lassen',
  editInCode: 'Im Code öffnen',
  cancel: 'Abbrechen',
  save: 'Speichern',
  write: 'Schreiben',
  preview: 'Vorschau',
  writeOrPreview: 'Schreiben oder Vorschau',
  discard: 'Ungespeicherte Änderungen an dieser Seite verwerfen?',
  reading: 'Wird geladen …',
  readFailed: 'Diese Seite konnte nicht geladen werden.',
  saveFailed: 'Änderungen konnten nicht gespeichert werden.',
  savedDraft: 'Im Entwurf gespeichert.',
  savedVersion: (version) => `Als Version ${version} gespeichert.`,
  savedOnline: (version) => `Als Version ${version} gespeichert und deployt.`,
  savedNotOnline: (version) => `Als Version ${version} gespeichert, aber nicht deployt.`,
  saveTitle: 'Als neue Version speichern',
  saveText: (newest) =>
    `Versionen sind unveränderlich. Beim Speichern entsteht daher eine neue Version auf Basis von Version ${newest}, in der nur diese Seite aktualisiert wird.`,
  clash: (version) =>
    `Version ${version} wurde gespeichert, nachdem Sie mit der Bearbeitung begonnen haben, und enthält ebenfalls Änderungen an dieser Seite. Beim Speichern werden diese überschrieben.`,
  alsoOnline: 'Auch als Online-Version deployen',
  alsoOnlineNote: 'Nur die Dokumentation hat sich geändert – das Live-Verhalten bleibt identisch, und die neueste Version bleibt online.',
  skeleton: {
    product: '# App-Name\n\nKurze Zusammenfassung, was diese App macht.\n\n## Zielgruppe\n\n## Wichtigste Abläufe\n\n## Zentrale Funktionen\n\n## Nicht Teil des Umfangs\n',
    decisions: '# Entscheidungen\n\n## Titel der Entscheidung\n\nWas entschieden wurde, warum und worauf künftige Änderungen achten sollten.\n',
    testing: '# Tests\n\nWie die Tests ausgeführt werden und gegen welche URL.\n\n## Erwartetes Verhalten\n\n| Verhalten | Request | Erwartet |\n|---|---|---|\n| | | |\n',
  },
};
