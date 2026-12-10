import type { EditorMessages } from '../en';

export const domain: EditorMessages['domain'] = {
  readFailed: 'Domain-Einstellungen konnten nicht geladen werden.',
  reaching: (domain) => `Anfragen an ${domain} werden jetzt an dieses Lambda geleitet.`,
  saveFailed: 'Domain konnte nicht gespeichert werden.',
  removed: 'Eigene Domain entfernt. Dieses Lambda antwortet jetzt wieder unter seiner Standardadresse.',
  removeFailed: 'Domain konnte nicht entfernt werden.',
  hint:
    'Ihr Tarif unterstützt eine eigene Domain für dieses Lambda. Richten Sie zuerst die DNS-Einträge auf diesen Server ein und tragen Sie die Domain dann unten ein. Anfragen an die bisherige Adresse werden automatisch weitergeleitet.',
  loading: 'Lädt …',
  example: 'ihre-domain.de',
  open: (domain) => `${domain} öffnen`,
  label: 'Eigene Domain',
  serving: (domain) => <>Aktiv unter {domain}. Die Standardadresse leitet automatisch hierher weiter.</>,
  none: 'Keine eigene Domain eingerichtet. Geben Sie eine Subdomain (shop.example.com) oder eine Hauptdomain (example.com) ein.',
  change: 'Ändern',
  use: 'Domain speichern',
  remove: 'Entfernen',
  confirm: 'Eigene Domain entfernen?',
  keep: 'Domain behalten',
  confirmText: (domain) => (
    <>
      Anfragen an {domain} werden sofort nicht mehr an dieses Lambda geleitet, und die Standardadresse liefert es wieder
      direkt aus. Ihre DNS-Einträge bei Ihrem Anbieter bleiben unverändert.
    </>
  ),
  point: 'Domain auf diesen Server richten',
  check: 'DNS erneut prüfen',
  records:
    'Fügen Sie diese DNS-Einträge bei Ihrem Domain-Anbieter hinzu. Wenn Sie kein IPv6 benötigen, können Sie die AAAA-Einträge weglassen.',
  www: (www, domain) => (
    <>
      Anfragen an {www} werden auf {domain} weitergeleitet, damit Suchmaschinen nur eine kanonische URL indexieren. Die
      www-Einträge sind optional.
    </>
  ),
  noTarget:
    'Für diese Installation ist noch kein öffentliches DNS-Ziel konfiguriert. Fragen Sie den Betreiber, worauf Ihre Domain zeigen soll.',
  type: 'Typ',
  name: 'Name',
  value: 'Wert',
  pointsHere: (domain) => <>{domain} zeigt auf diesen Server.</>,
  alsoElsewhere: (addresses) =>
    ` Die Domain löst außerdem zu ${addresses} auf, was zu einem anderen Server gehört – Besucher, die dorthin geleitet werden, erreichen dieses Lambda nicht.`,
  elsewhere: (addresses) => `Löst derzeit zu ${addresses} auf – das entspricht noch nicht diesem Server.`,
  wait: 'Bis DNS-Änderungen weltweit übernommen sind, kann es etwas dauern – höchstens so lange wie die TTL des bisherigen Eintrags.',
  cname: 'Stattdessen einen CNAME-Eintrag verwenden',
  cnameText: (target) => (
    <>
      Für eine Subdomain können Sie einen CNAME-Eintrag auf {target} setzen, sodass sie bei Änderungen der Server-IP
      automatisch folgt. Beachten Sie dabei einige Einschränkungen:
    </>
  ),
  cnameRoot: (example) => (
    <>
      CNAME-Einträge sind für die Root-Domain ({example}) neben den regulären Standardeinträgen nicht zulässig. Manche
      DNS-Anbieter bieten stattdessen ALIAS, ANAME oder CNAME-Flattening an.
    </>
  ),
  cnameAlone: 'Ein Hostname mit einem CNAME-Eintrag kann keine weiteren Einträge wie MX (E-Mail) oder TXT (Verifizierung) enthalten.',
  cnameLookup: 'Clients führen beim Verbindungsaufbau eine zusätzliche DNS-Abfrage aus.',
  copy: 'Kopieren',
  copyValue: (value) => `${value} kopieren`,
};
