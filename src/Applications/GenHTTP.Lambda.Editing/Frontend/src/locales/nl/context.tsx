import type { EditorMessages } from '../en';

export const context: EditorMessages['context'] = {
  docs: {
    title: 'Documentatie',
    titleSimple: 'Over je app',
    hint: 'Beschrijft wat de app doet, voor wie die is en welke technische beslissingen zijn genomen. Agents werken deze documentatie bij elke wijziging bij en slaan die per versie op, zodat terugzetten altijd klopt.',
    hintSimple: 'Een begrijpelijke samenvatting van wat je app doet, die de agent bij elke wijziging bijwerkt.',
    inDraft: 'Documentatie voor dit concept. Deze vervangt de live documentatie zodra je het concept online zet.',
    pages: { product: 'Product', decisions: 'Beslissingen' },
    emptyTitle: 'Nog geen documentatie',
    emptyText: (code) => (
      <>
        Agents slaan productdocumentatie op in {code('docs/product.md')} en technische beslissingen in{' '}
        {code('decisions.md')}, direct naast je code in elke versie.
      </>
    ),
    emptySimpleTitle: 'Nog geen beschrijving',
    emptySimple: 'Vraag de agent om samen te vatten wat je app doet. De agent werkt deze pagina bij zodra je app verandert.',
    ask: 'Agent documentatie laten schrijven',
    describe: 'Agent laten samenvatten',
    writePrompt: 'Schrijf de documentatie voor deze app: wat de app doet, voor wie die is en de belangrijkste technische beslissingen erachter.',
    describePrompt: 'Schrijf in gewone taal een samenvatting van wat deze app doet voor het onderdeel Over.',
    decisionsPrompt: 'Documenteer de belangrijkste technische beslissingen achter deze app en waarom ze zijn genomen.',
    missingProduct: 'Nog geen productoverzicht',
    missingProductText: 'Legt in gewone taal uit wat de app doet, wie de app gebruikt en wat de belangrijkste functies zijn.',
    missingDecisions: 'Nog geen technische beslissingen vastgelegd',
    missingDecisionsText: 'Legt uit hoe de app is opgebouwd, hoe gegevens worden opgeslagen, wat de belangrijkste afhankelijkheden zijn en welke afwegingen zijn gemaakt voor toekomstige wijzigingen.',
    correctText: 'De agent schrijft en werkt deze samenvatting bij op basis van je verzoeken. Mis je iets of klopt er iets niet?',
    correct: 'Agent vragen bij te werken',
    correctPrompt: 'Werk de app-beschrijving bij: ',
    placeholder: 'Leg uit waarom inzendingen één jaar bewaard blijven',
  },
  tests: {
    title: 'Tests',
    hint: 'Instructies voor automatische controle, scripts en testdata die bij elke versie worden opgeslagen. Agents houden ze bij en voeren ze uit voordat ze wijzigingen afronden.',
    inDraft: 'Tests voor dit concept. Voer ze uit op het voorbeeld van het concept voordat je het online zet.',
    pages: { testing: 'Testhandleiding' },
    emptyTitle: 'Nog geen tests',
    emptyText: (code) => (
      <>
        Testchecklists en commando’s staan in {code('tests/README.md')}, samen met eventuele controlescripts en
        testdata.
      </>
    ),
    ask: 'Agent tests laten schrijven',
    writePrompt: 'Schrijf geautomatiseerde tests voor deze app, inclusief wat moet blijven werken en een testscript dat op het voorbeeld kan draaien.',
    missing: 'Nog geen testhandleiding',
    missingText: 'Legt vast wat moet blijven werken, hoe je dat controleert en hoe je de testscripts uitvoert.',
    placeholder: 'Controleer dat een volle lijst nieuwe inzendingen weigert',
  },
  files: 'Bestanden',
  noFiles: 'Geen extra bestanden.',
  none: 'geen',
  missingPill: 'Nog niet geschreven',
  changedIn: (version) => `Bijgewerkt in versie ${version}`,
  changedInDraft: 'Bijgewerkt in dit concept',
  showChanges: 'Verschillen tonen',
  hideChanges: 'Verschillen verbergen',
  noChanges: 'Geen wijzigingen.',
  edit: 'Bewerken',
  olderVersion: 'Opgeslagen versies zijn alleen-lezen. Bewerk documentatie in de nieuwste versie of in een concept.',
  writeIt: 'Handmatig schrijven',
  askPage: 'Agent laten schrijven',
  editInCode: 'Openen in Code',
  cancel: 'Annuleren',
  save: 'Opslaan',
  write: 'Schrijven',
  preview: 'Voorbeeld',
  writeOrPreview: 'Schrijven of voorbeeld',
  discard: 'Niet-opgeslagen bewerkingen op deze pagina verwerpen?',
  reading: 'Laden…',
  readFailed: 'Kan deze pagina niet laden.',
  saveFailed: 'Kan wijzigingen niet opslaan.',
  savedDraft: 'Opgeslagen in concept.',
  savedVersion: (version) => `Opgeslagen als versie ${version}.`,
  savedOnline: (version) => `Opgeslagen als versie ${version} en gedeployd.`,
  savedNotOnline: (version) => `Opgeslagen als versie ${version}, maar niet gedeployd.`,
  saveTitle: 'Opslaan als nieuwe versie',
  saveText: (newest) =>
    `Versies zijn onveranderlijk, dus bij opslaan wordt een nieuwe versie gemaakt op basis van versie ${newest}, waarbij alleen deze pagina is bijgewerkt.`,
  clash: (version) => `Versie ${version} is opgeslagen nadat je begon met bewerken en heeft deze pagina ook gewijzigd. Opslaan overschrijft die wijzigingen.`,
  alsoOnline: 'Ook als online versie deployen',
  alsoOnlineNote: 'Alleen de documentatie is gewijzigd, dus het live gedrag blijft identiek terwijl de nieuwste versie online staat.',
  skeleton: {
    product: '# App-naam\n\nKorte samenvatting van wat deze app doet.\n\n## Doelgroep\n\n## Belangrijkste workflows\n\n## Belangrijkste functies\n\n## Buiten scope\n',
    decisions: '# Beslissingen\n\n## Titel van beslissing\n\nWat er is besloten, waarom en waar toekomstige wijzigingen rekening mee moeten houden.\n',
    testing: '# Testen\n\nHoe je de tests uitvoert en op welke URL.\n\n## Verwacht gedrag\n\n| Gedrag | Request | Verwacht |\n|---|---|---|\n| | | |\n',
  },
};
