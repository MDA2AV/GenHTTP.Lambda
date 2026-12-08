import type { Messages } from '../en';

export const terms: Messages['terms'] = {
  title: 'Nutzungsbedingungen',
  binding: (english) => (
    <>Diese Übersetzung dient nur zur Information. Verbindlich ist die {english('englische Fassung')}.</>
  ),
  intro:
    'Dies ist eine kostenlose Plattform zum Erstellen und Ausprobieren von Web-Apps auf gemeinsam genutzter Infrastruktur. Damit sie offen und zuverlässig bleibt, müssen alle einige einfache Regeln einhalten.',
  sections: {
    forbiddenTitle: 'Unzulässige Nutzung',
    forbidden: [
      'Hosten Sie keine Malware, Phishing-Seiten oder Krypto-Miner. Betreiben Sie nichts, das andere Systeme angreift, scannt, überlastet oder stört, Menschen belästigt oder Code, Texte, Bilder beziehungsweise Marken verwendet, zu deren Veröffentlichung Sie nicht berechtigt sind.',
      'Nutzen Sie kein Lambda, um personenbezogene Daten anderer Personen zu erheben, zu speichern oder weiterzuleiten. Öffentliche Links sind nicht privat, und diese Plattform ist nicht für den Schutz personenbezogener Daten ausgelegt.',
    ],
    actionTitle: 'Maßnahmen bei Verstößen',
    action:
      'Wir können jedes Lambda jederzeit ohne vorherige Ankündigung und ohne Angabe von Gründen offline nehmen oder löschen. In der Praxis geschieht dies, wenn eine App gegen diese Regeln verstößt, die Stabilität der gemeinsam genutzten Infrastruktur gefährdet oder eine bestätigte Missbrauchsmeldung eingeht. Zudem können wir ein Lambda sperren, sodass es offline und schreibgeschützt bleibt, und die für Änderungen verwendeten IP-Adressen für zwei Wochen plattformweit sperren.',
    lastingTitle: 'Aufbewahrung und Verfügbarkeit',
    lasting: (hours, days) =>
      `Ein Deployment bleibt ohne Zugriffe etwa ${hours} Stunden aktiv, und ein ungenutztes Lambda wird samt allen Versionen ungefähr ${days} Tage nach dem letzten Aufruf oder der letzten Bearbeitung gelöscht. Speichern oder Deployen setzt die Frist zurück. Diese Plattform ist kein Backup-Dienst – bewahren Sie daher stets eine eigene Kopie von Code auf, der Ihnen wichtig ist.`,
    keyTitle: 'Ihr Editor-Link ist Ihr Zugangsschlüssel',
    key: 'Jeder, der den Editor-Link eines Lambdas besitzt, kann es einsehen und ändern; ein separates Konto oder Passwort gibt es nicht. Behandeln Sie den Link wie ein Passwort: Wenn Sie ihn öffentlich teilen, kann jeder Ihre App bearbeiten, und verlorene Links lassen sich nicht wiederherstellen.',
    warrantyTitle: 'Keine Gewährleistung',
    warranty:
      'Dieser Dienst wird wie besehen bereitgestellt, ohne Gewährleistung jeglicher Art hinsichtlich Verfügbarkeit, Funktionsfähigkeit oder Datenspeicherung. Er kann jederzeit neu gestartet, geändert oder eingestellt werden. Nutzen Sie ihn nicht für kritische oder sensible Anwendungen.',
    reportTitle: 'Missbrauch melden',
    report: (mailbox, front) => (
      <>
        Verstößt ein hier gehostetes Lambda gegen diese Bedingungen, schreiben Sie bitte eine E-Mail mit dessen Adresse an{' '}
        {mailbox}. Welche Angaben die Meldung enthalten sollte, steht auf der {front('Startseite')}.
      </>
    ),
  },
  change: 'Wir können diese Bedingungen jederzeit aktualisieren. Es gilt jeweils die auf dieser Seite veröffentlichte Fassung.',
};
