import type { SourceMessages } from '../en/source';

/** De teksten van de pagina's met gepubliceerde code, /source en elk project daaronder, in het Nederlands. */
export const source: SourceMessages = {
  shell: {
    section: 'Open source',
    home: (platform) => `${platform}, startpagina`,
  },

  lambda: {
    label: 'Wat is een lambda?',
    text: (platform) =>
      `Een webapp gehost op ${platform}: beschrijf wat je wilt, een AI-agent schrijft hem in C# en binnen een paar minuten staat hij live op een eigen URL, met volledige versiegeschiedenis.`,
    build: 'Maak er zelf een',
  },

  catalog: {
    eyebrow: 'Open source',
    title: 'Ontdek open source-apps',
    intro:
      'Apps waarvan de eigenaars de broncode hebben gepubliceerd, compleet met versiegeschiedenis, documentatie en tests. Bekijk de code online of download een zelfstandig .NET-project.',
    searchLabel: 'Projecten zoeken',
    searchPlaceholder: 'Zoek op naam of beschrijving',
    orderLabel: 'Sorteren op',
    orders: {
      stars: 'Meeste sterren',
      updated: 'Onlangs bijgewerkt',
      published: 'Nieuw gepubliceerd',
    },
    counted: (total) => (total === 1 ? '1 project' : `${total} projecten`),
    failed: 'Kon de projecten niet laden.',
    loadingMore: 'Meer laden…',
    showMore: 'Meer tonen',
    nothingTitle: 'Nog geen gepubliceerde projecten',
    nothing: (tab) => (
      <>
        Iets gebouwd waar anderen van kunnen leren? Open de editor van je app, ga naar {tab('Open source')}, kies een
        licentie en publiceer de code hier.
      </>
    ),
    noMatchTitle: 'Geen overeenkomende projecten',
    noMatch: (query) => `Geen gepubliceerde projecten komen overeen met ‘${query}’.`,
    clear: 'Alle projecten tonen',
    yoursTitle: 'Publiceer je project',
    yours: (tab) => (
      <>
        Open de editor van je app en ga naar {tab('Open source')}, of vraag je agent om hem te publiceren. Alleen
        iemand met de editorsleutel kan publiceren onder de gekozen licentie, en appgegevens (items, bestanden en
        secrets) worden nooit meegenomen.
      </>
    ),
    build: 'Maak een app',
    online: 'Online',
    offline: 'Offline',
    changed: (ago) => `bijgewerkt ${ago}`,
    stars: (count) => (count === 1 ? '1 ster' : `${count} sterren`),
  },

  project: {
    loading: 'Broncode laden…',
    failed: 'De broncode kon niet worden geladen.',
    missingTitle: 'Geen gepubliceerde broncode gevonden',
    missing: 'De eigenaar heeft de publicatie mogelijk ingetrokken, of er bestaat geen lambda op dit adres.',
    all: 'Alle projecten',
    by: (name) => `door ${name}`,
    versions: (count) => (count === 1 ? '1 versie' : `${count} versies`),
    onlineAt: (address) => <>Online op {address}</>,
    offline: 'Momenteel offline',
    openApp: 'App openen',
    opens: (address) => `Opent ${address} in een nieuw tabblad`,
    published: (ago) => `Gepubliceerd ${ago}`,
    changed: (ago) => `Bijgewerkt ${ago}`,
    picture: (name) => `Schermafbeelding van ${name}`,
    tabsLabel: 'Projectonderdelen',
    tabs: {
      code: 'Code',
      docs: 'Documentatie',
      tests: 'Tests',
      changes: 'Wijzigingen',
    },
  },

  versions: {
    label: 'Versie',
    choose: 'Versie wisselen',
    newest: 'nieuwste',
    online: 'online',
    older: (version, ago, newest) =>
      `Je bekijkt versie ${version}, opgeslagen ${ago}. De nieuwste is versie ${newest}.`,
    toNewest: 'Nieuwste bekijken',
    noChange: 'Geen wijzigingsnotitie opgegeven',
  },

  star: {
    star: 'Ster',
    add: 'Geef dit project een ster',
    remove: 'Ster verwijderen',
    count: (count) => (count === 1 ? '1 ster' : `${count} sterren`),
    failed: 'De ster kon niet worden bijgewerkt.',
  },
  clone: {
    button: 'Code',
    title: 'Klonen met Git',
    what: (oldest, newest) =>
      oldest === newest
        ? `Bevat de huidige versie op main, met tag v${newest}.`
        : `Bevat elke versie op main, met tags v${oldest} tot en met v${newest}, waarbij main op de nieuwste versie staat.`,
    readOnly:
      'Alleen-lezen repository. Om erop voort te bouwen, maak je een eigen lambda aan en kopieer je deze bestanden (zie AGENTS.md in de repo en controleer de licentie).',
  },

  download: {
    title: (version) => `Versie ${version} downloaden`,
    what:
      'Een zelfstandig .NET 10-project met een Dockerfile, documentatie, tests en licentie. Appgegevens (items, opgeslagen bestanden en secrets) zijn nooit inbegrepen.',
    zip: 'ZIP downloaden',
    preparing: 'Download voorbereiden…',
    slow: 'De eerste download van een versie wordt direct ingepakt en kan even duren.',
    failed: 'De projectdownload kon niet worden voorbereid. Probeer het opnieuw.',
    run: 'Lokaal uitvoeren',
    local: 'Met de .NET 10 SDK:',
    container: 'Of met Docker:',
    agent: 'Of open de map met je codeeragent om er onder de licentie op voort te bouwen.',
    copy: 'Kopiëren',
    copied: 'Gekopieerd',
  },

  tree: {
    label: 'Bestanden',
    files: (count) => (count === 1 ? '1 bestand' : `${count} bestanden`),
    packing: 'Bestanden van versie laden…',
    packingSlow: 'De eerste keer dat een versie wordt geopend, wordt deze direct ingepakt. Bij grotere projecten kan dat even duren.',
    failed: 'De bestanden voor deze versie konden niet worden geladen.',
    legend: 'Bestandscategorieën',
    kinds: {
      code: 'De C#-code van de lambda en ondersteunende bronbestanden',
      resource: 'Geserveerde resources en migraties: pagina’s, scripts, stijlen, afbeeldingen en databasemigraties',
      docs: 'Productoverzicht en ontwerpkeuzes',
      tests: 'Testdocumentatie en -scripts',
      platform: 'Lokale platform-shims voor zelfstandige uitvoering',
      project: 'Startpunt van de host, projectbestand, Dockerfile en licentie',
    },
    short: {
      code: 'Code',
      resource: 'Resources',
      docs: 'Docs',
      tests: 'Tests',
      platform: 'Platform',
      project: 'Project',
    },
  },

  file: {
    loading: 'Laden…',
    failed: 'Dit bestand kon niet worden geladen.',
    missing: (path) => `${path} bestaat niet in deze versie.`,
    binary: 'Binair bestand kan niet worden weergegeven.',
    tooLarge: 'Dit bestand is te groot om hier weer te geven.',
    download: 'Downloaden',
    raw: 'Onbewerkt',
    rawTitle: 'Onbewerkt bestand openen',
    copy: 'Kopiëren',
    copied: 'Gekopieerd',
    lines: (count) => (count === 1 ? '1 regel' : `${count} regels`),
    plain: 'Syntaxiskleuring uitgeschakeld voor grote bestanden.',
    line: (line) => `Regel ${line}`,
  },

  docs: {
    pages: "Pagina's",
    product: 'Overzicht',
    decisions: 'Beslissingen',
    loading: 'Laden…',
    failed: 'Deze pagina kon niet worden geladen.',
    noneTitle: 'Geen documentatie in deze versie',
    none: 'Documentatie staat in docs/ en legt uit wat de app doet, voor wie hij bedoeld is en welke ontwerpkeuzes zijn gemaakt.',
  },

  tests: {
    files: 'Scripts en data',
    noneTitle: 'Geen testnotities in deze versie',
    none: 'Testinstructies staan in tests/README.md, samen met eventuele testscripts.',
  },

  changes: {
    title: 'Versiegeschiedenis',
    intro: 'Opgeslagen versies zijn onveranderlijk. Elke vermelding beschrijft wat er in die versie is gewijzigd.',
    agent: 'Gebouwd door een agent',
    online: 'online',
    browse: 'Code bekijken',
    noChange: 'Geen notitie',
  },
};
