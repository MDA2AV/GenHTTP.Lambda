import type { Messages } from '../en';

export const privacy: Messages['privacy'] = {
  title: 'Datenschutzerklärung',
  binding: (english) => (
    <>Diese Übersetzung dient nur zur Information. Verbindlich ist die {english('englische Fassung')}.</>
  ),
  intro:
    'Diese Datenschutzerklärung erläutert, welche Daten diese Website erhebt, wie sie verwendet werden, wie lange sie gespeichert bleiben und wer sie erhält. Kurz gesagt: Es gibt keine Benutzerkonten, keine Werbung und kein Tracking durch Dritte. Der Server protokolliert Anfragen, um den Betrieb sicherzustellen und Missbrauch zu verhindern; Eingaben an den integrierten Build-Agenten werden von Anthropic verarbeitet.',
  sections: {
    whoTitle: 'Verantwortliche Stelle',
    who: 'Die unten genannte Person betreibt diese Website und ist nach der Datenschutz-Grundverordnung der EU (DSGVO) für die Verarbeitung personenbezogener Daten verantwortlich. Bei Fragen zum Datenschutz wenden Sie sich bitte an diese Adresse:',

    requestsTitle: 'Server-Protokolle',
    requests: [
      'Jede Anfrage an diese Website und an gehostete Lambdas wird im Server-Log protokolliert: Quell-IP-Adresse, Forwarded-IP-Header (sofern vorhanden), User-Agent, aufgerufene URL, Zeitstempel und Antwortstatus. Zudem ermittelt der Server anhand einer lokalen Datenbank Land, Stadt und Netzwerk der IP-Adresse, ohne externe Dienste zu kontaktieren.',
      'Wir nutzen diese Logs zur Fehleranalyse, zur Abwehr von Überlastungen und zur Prüfung von Missbrauchsmeldungen. IP-Adressen werden außerdem im Arbeitsspeicher verwendet, um Ratenbegrenzungen für Anfragen und Builds durchzusetzen. Die Verarbeitung dieser Angaben ist erforderlich, um Anfragen zu beantworten und den Dienst sicher zu betreiben (Art. 6 Abs. 1 lit. f DSGVO).',
      'Administratoren können die vollständigen Anfrage-Logs einsehen. Inhaber eines Lambdas sehen bei Anfragen an ihr Lambda nur Land und Browser, niemals die IP-Adresse der Besucher.',
      'IP-Adressen, über die ein Lambda per Editor-Link erstellt oder geändert wird, werden 30 Tage lang ab der letzten Änderung von dieser Adresse beim jeweiligen Lambda in der Datenbank gespeichert. Verstößt ein Lambda gegen unsere Nutzungsbedingungen, können Administratoren es sperren und Anfragen dieser IP-Adressen auf der gesamten Website für zwei Wochen ablehnen; danach wird die gesperrte Adresse gelöscht. Interne Server-Netzwerkadressen, die der Build-Agent nutzt, werden zu diesem Zweck nie gespeichert. Rechtsgrundlage ist unser berechtigtes Interesse am sicheren Betrieb des Dienstes (Art. 6 Abs. 1 lit. f DSGVO).',
    ],
    analyticsTitle: 'Optionale Besucheranalyse für Lambda-Inhaber',
    analytics: [
      'Inhaber eines Lambdas können die Analyse für ihre App aktivieren. Ist sie aktiviert, erfasst der Server täglich aggregierte Kennzahlen: Anfragen, Seitenaufrufe, aufgerufene Pfade, verweisende Domains (nur der Domainname, nicht die vollständige URL), Länder der Besucher sowie Geräte-, Browser- und Betriebssystemkategorien. In der Serverdatenbank werden ausschließlich diese aggregierten Zahlen für ein Jahr gespeichert; IP-Adressen oder personenbezogene Kennungen werden nicht aufbewahrt. Die Inhaber des Lambdas können die Auswertung im Editor einsehen, und Administratoren haben Zugriff darauf.',
      'Um eindeutige Besucher pro Tag zu zählen, werden IP-Adresse und User-Agent mit einem täglich pro Lambda zufällig erzeugten Salt in einen nicht umkehrbaren Hash umgewandelt. Hashes und Salts liegen ausschließlich im Arbeitsspeicher und werden nach einem Tag verworfen. Es werden keine Cookies gesetzt und keine Daten im Browser der Besucher gespeichert. Gibt sich eine Anfrage als Crawler von Google, Bing, OpenAI, Apple oder Perplexity aus, wird ihre IP-Adresse im Arbeitsspeicher mit den von diesen Anbietern veröffentlichten IP-Bereichen abgeglichen. Der Server aktualisiert einmal täglich eine öffentliche Crawler-Liste sowie diese IP-Bereiche, ohne Besucherdaten an Dritte zu übermitteln. Rechtsgrundlage ist das berechtigte Interesse der Inhaber, die Nutzung ihres Lambdas nachzuvollziehen (Art. 6 Abs. 1 lit. f DSGVO).',
    ],

    logsTitle: 'Speicherdauer der Logs',
    logs: 'Server-Logs werden in zwei Puffern fester Größe vorgehalten: im Arbeitsspeicher des Servers (wird bei jedem Neustart geleert) und in der Konsolenausgabe des Servers (wird bei jedem Update gelöscht). Sobald ein Puffer voll ist, überschreiben neue Einträge die ältesten; die tatsächliche Speicherdauer hängt daher vom Aufkommen auf der Website ab. Logs werden nicht archiviert.',

    contentTitle: 'Gehostete Apps und Inhalte',
    content: (days) =>
      `Ein Lambda besteht aus seinem Code, seinen Dateien, Einstellungen und Versionsnotizen. Diese Daten werden auf dem Server gespeichert, damit die App ausgeführt und bearbeitet werden kann. Lambdas in der Sandbox sowie alle ihre Versionen werden etwa ${days} Tage nach dem letzten Besuch oder der letzten Änderung gelöscht – oder sofort, wenn sie über den Editor-Link gelöscht werden. Wer über den Editor-Link verfügt, kann das Lambda einsehen und bearbeiten; Veröffentlichungen im Showcase sind öffentlich, und Administratoren können ein Lambda einsehen, wenn dies zur Bearbeitung von Missbrauchsmeldungen oder zum Schutz der Plattform erforderlich ist. Rechtsgrundlage ist die Erbringung des angeforderten Dienstes (Art. 6 Abs. 1 lit. b DSGVO).`,

    agentTitle: 'Nutzung des integrierten Build-Agenten',
    agent: (policy) => (
      <>
        Eingaben auf der Build-Seite oder im Bereich „Ändern“ des Editors werden zusammen mit angehängten Dateien und dem
        jüngsten Gesprächsverlauf zur jeweiligen App an Anthropic PBC in den USA übermittelt, den Anbieter der
        Claude-Modelle. Um Fragen zu beantworten oder Änderungen umzusetzen, kann der Agent zudem Code, Versionsnotizen
        und Logs Ihres Lambdas (ohne IP-Adressen der Besucher) sowie – sofern für Ihre Anfrage relevant – dessen Einträge
        und Besucherstatistiken lesen. Darüber hinaus kann der Agent über den Suchdienst von Anthropic im Web suchen oder
        von Ihnen genannte bzw. gefundene Webseiten über unseren Server abrufen (sodass externe Websites unsere
        Server-IP sehen, nicht Ihre) und diese Inhalte ebenfalls an Anthropic weitergeben. Für die Verarbeitung durch
        Anthropic gilt {policy('die Datenschutzerklärung von Anthropic')}. Die USA bieten kein der EU gleichwertiges
        Datenschutzniveau. Die Übermittlung erfolgt, weil sie zur Umsetzung Ihrer Anfrage erforderlich ist
        (Art. 6 Abs. 1 lit. b und Art. 49 Abs. 1 lit. b DSGVO); geben Sie daher bitte keine sensiblen personenbezogenen
        Daten in Ihre Eingaben ein.
      </>
    ),
    agentKept:
      'Der Server speichert jede Anfrage an den Build-Agenten (einschließlich angehängter Dateien, Antworten, durchgeführter Schritte und erzeugter Dateien) 30 Tage lang, damit die Build-Seite und der Editor den Verlauf anzeigen und den Kontext beibehalten können. Hochgeladene, aber nie abgesendete Dateien werden nach einer Stunde gelöscht; beim Löschen der App werden sämtliche zugehörigen Ausführungsdaten mitgelöscht. Administratoren können Anfragen und Anhänge ebenso einsehen wie Server-Logs. Eingaben werden zudem vollständig im Server-Log protokolliert; gekürzte Auszüge sowie die Hostnamen abgerufener Websites erscheinen im Log des Build-Dienstes (beide mit fester Größe). Der Agent fasst Ihre Anfrage außerdem in den Versionsnotizen zusammen. Darüber hinaus speichert die Build-Seite Ihre App-Liste, Editor-Links und den Chatverlauf im lokalen Speicher Ihres Browsers, auf den alle Personen mit Zugriff auf dieses Browserprofil zugreifen können. Wenn Sie Ihren eigenen externen Agenten verbinden (z. B. Claude oder Claude Code), gehen Ihre Eingaben direkt an dessen Anbieter; wir erhalten lediglich den Code und die Metadaten, die Ihr Agent übermittelt.',

    lambdasTitle: 'Verantwortlichkeit für gehostete Lambdas',
    lambdas:
      'Lambdas werden von ihren jeweiligen Inhabern erstellt und betrieben, nicht von uns. Welche Eingaben ein Lambda von seinen Besuchern abfragt und wie diese Daten verwendet werden, liegt in der Verantwortung der Inhaber und ist nicht Gegenstand dieser Datenschutzerklärung (abgesehen von den oben beschriebenen Server-Anfrage-Logs und der optionalen aggregierten Analyse). Unsere Nutzungsbedingungen untersagen es, über Lambdas personenbezogene Daten anderer Personen zu erheben; bitte melden Sie jede App, die dagegen verstößt.',

    mailTitle: 'Anfragen per E-Mail',
    mail: 'Wenn Sie uns per E-Mail schreiben, um Missbrauch zu melden oder eine Frage zu stellen, verwenden wir Ihre E-Mail-Adresse und Ihre Nachricht ausschließlich zur Beantwortung und Bearbeitung Ihres Anliegens und löschen sie, sobald sie dafür nicht mehr benötigt werden (Art. 6 Abs. 1 lit. f DSGVO).',

    storageTitle: 'Cookies und Browser-Speicher',
    storage:
      'Diese Website setzt ein einziges funktionales Cookie namens lang, das die gewählte Sprache für ein Jahr speichert. Im lokalen Speicher Ihres Browsers werden Ihre Darstellungseinstellung (hell/dunkel), Oberflächeneinstellungen, Ihre App-Liste der Build-Seite (einschließlich Editor-Links und Chatverlauf) sowie – für Administratoren – das Admin-Token abgelegt. Keine dieser Daten wird zu Tracking-Zwecken genutzt oder an Dritte weitergegeben: Diese Website verwendet weder externe Analysedienste noch Werbung oder fremde Ressourcen (auch keine Schriftarten). Da diese Speicherung für die von Ihnen gewünschten Funktionen zwingend erforderlich ist, ist kein Einwilligungsbanner nötig (§ 25 Abs. 2 Nr. 2 TDDDG).',

    hostingTitle: 'Speicherort der Daten',
    hosting:
      'Alle auf dieser Seite beschriebenen Plattformdaten werden auf Servern eines Hosting-Anbieters innerhalb der Europäischen Union gespeichert.',

    rightsTitle: 'Ihre Rechte',
    rights: (mailbox) => (
      <>
        Nach der DSGVO haben Sie das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer
        personenbezogenen Daten sowie auf Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen
        (Art. 15 bis 21 DSGVO). Wenden Sie sich dazu an {mailbox}. Da es keine Benutzerkonten gibt, nennen Sie uns bitte
        die verwendete IP-Adresse und den ungefähren Zeitpunkt des Zugriffs oder die Adresse Ihres Lambdas, damit wir die
        zugehörigen Daten auffinden können. Eine automatisierte Entscheidungsfindung mit rechtlicher oder ähnlich
        erheblicher Wirkung findet nicht statt (Art. 22 DSGVO).
      </>
    ),
    complaint:
      'Zudem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde an Ihrem Wohnort oder an unserem Sitz zu beschweren. Die für uns zuständige Aufsichtsbehörde ist der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg (LfDI Baden-Württemberg).',
  },
  change: 'Wir aktualisieren diese Datenschutzerklärung, sobald sich die Website ändert. Es gilt stets die aktuelle Fassung auf dieser Seite.',
  updated: 'Zuletzt aktualisiert am 30. September 2026.',
};
