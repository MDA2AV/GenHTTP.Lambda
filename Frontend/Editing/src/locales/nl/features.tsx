import type { EditorMessages } from '../en';

export const features: EditorMessages['features'] = {
  hint:
    'Met een concept test je wijzigingen via een eigen voorbeeldlink met testdata voordat iemand anders ze ziet. Bezoekers blijven je live app gebruiken totdat je het concept online zet.',
  newFeature: 'Nieuw concept',
  full: (limit) => `Je hebt de limiet van ${limit} actieve concepten bereikt. Zet er eerst een online of verwijder er een.`,
  emptyTitle: 'Geen actieve concepten',
  emptyText:
    'Met concepten kun je wijzigingen veilig bekijken voordat je ze online zet. Zodra de agent wijzigingen klaarzet om te controleren, verschijnen ze hier.',
  start: 'Nieuw concept',
  askAgentNew: 'De agent om een wijziging vragen',
  noChange: 'Nog geen beschrijving van de wijziging',
  behindTitle: 'Je app is gewijzigd sinds dit concept is aangemaakt',
  behind: () => 'verouderd',
  branchTitle: 'Git-branch voor dit concept',
  previewOnline: 'voorvertoning draait',
  previewOutdated: 'voorbeeld verouderd',
  previewOffline: 'voorbeeld offline',
  changed: 'bijgewerkt',
  openPreview: 'Uitproberen',
  openPreviewTitle: 'Voorbeeld openen in een nieuw tabblad',
  count: (open, limit) => `${open} van ${limit} concepten`,
  loading: 'Concept laden…',
  readFailed: 'Kon dit concept niet laden.',

  newTitle: 'Nieuw concept',
  newText:
    'Maakt een aparte voorbeeldkopie van je app met testdata. Test hier vrijuit zonder dat live bezoekers iets merken.',
  newTextFiles:
    'Je niet-opgeslagen bewerkingen worden in dit concept opgeslagen, zodat je ze kunt bekijken voordat je ze online zet.',
  name: 'Naam',
  namePlaceholder: 'Ranglijst',
  wanted: 'Wat moet het doen?',
  wantedPlaceholder: 'Optioneel. Bewaar de tien hoogste scores en toon ze na elk spel.',
  olderBase: (newest) =>
    `Als je vanaf een oudere versie begint, is dit concept meteen verouderd. Wijzigingen tot en met versie ${newest} moeten eerst worden overgenomen voordat het online kan.`,
  create: 'Concept aanmaken',
  createFailed: 'Kon concept niet aanmaken.',
  retry: 'Opnieuw proberen',
  madeNotSaved: (name) =>
    `Concept ‘${name}’ is aangemaakt, maar je bewerkingen konden er nog niet in worden opgeslagen. Probeer het opnieuw, of sluit dit venster en open het concept onder Concepten.`,
  created: (name) => `Concept ‘${name}’ aangemaakt.`,
  cancel: 'Annuleren',

  featureHint:
    'Een voorbeeldkopie van je app met testdata. Live bezoekers zien deze wijzigingen pas als je het concept online zet.',
  askAgent: 'De agent vragen',
  askCatchUp: 'Agent vragen om concept bij te werken',
  catchUp: 'Werk dit concept bij met de nieuwste online wijzigingen, met behoud van de wijzigingen in dit concept.',
  editCode: 'Code bewerken',
  deployPreview: 'Voorbeeld starten',
  updatePreview: 'Voorbeeld bijwerken',
  previewDeployed: 'Het voorbeeld draait.',
  previewFailed: 'Het voorbeeld kon niet worden gestart.',
  previewStopped: 'Het voorbeeld is gestopt.',
  previewRejected: 'Het voorbeeld is niet bijgewerkt',
  previewNotCompiling: 'De code compileert niet, dus het voorbeeld toont nog de laatste versie die wel compileert.',
  started: 'Aangemaakt',
  changes: () => 'Gewijzigde bestanden',
  noChanges: () => 'Nog geen wijzigingen.',
  editNotes: 'Naam en notities',
  what: 'Wat verandert het?',
  whatPlaceholder: 'Voegt een ranglijst toe met de tien hoogste scores',
  missed: () => 'Wijzigingen in je app sinds de start van dit concept',
  missedNothing: 'Geen bestandswijzigingen.',

  behindText: (_base, newest) =>
    `Versie ${newest} is opgeslagen nadat dit concept is gestart. Als je dit concept nu online zet, overschrijf je die wijzigingen. Werk het dus eerst bij (de agent kan dit voor je doen).`,
  moveBase: 'Als bijgewerkt markeren',
  close: 'Sluiten',
  mergeTitle: (name) => `‘${name}’ online zetten`,
  mergeTitleShort: 'Opslaan als nieuwe versie en online zetten',
  leaks: (path, files) =>
    `In ${files} staan directe links naar ${path}, het adres van je live app. In het voorbeeld lezen en wijzigen die links de live gegevens in plaats van de testdata. Vraag de agent om relatieve paden te gebruiken (zoals ‘api/items’).`,
  mergeButton: 'Online zetten',
  saveFirst: 'Sla eerst je wijzigingen op. Zowel het voorbeeld als het online zetten gebruikt de opgeslagen bestanden.',
  mergeAndDeploy: () => 'Online zetten',
  mergeText: (version) =>
    `Slaat dit concept op als versie ${version} en zet het online. De live gegevens van je app blijven ongewijzigd.`,
  deployTooNote: (active) => `Versie ${active} blijft beschikbaar in je versiegeschiedenis.`,
  deployTooOffline: 'Je app staat nu offline; hiermee zet je hem online.',
  notCompiling: 'De code compileert niet en is daarom niet online gezet. Los eerst de fouten in het concept op.',
  mergeFailed: 'Dit concept kon niet online worden gezet.',
  merged: (version) => `Opgeslagen als versie ${version}.`,
  mergedOnline: (version) => `Versie ${version} staat nu online.`,

  notesTitle: 'Naam en notities',
  save: 'Opslaan',
  saveFailed: 'De wijzigingen konden niet worden opgeslagen.',

  baseTitle: 'Concept als bijgewerkt markeren?',
  baseText: () =>
    'Een concept moet alle wijzigingen uit de nieuwste versie bevatten voordat het online kan. Markeer het alleen als bijgewerkt als jij of de agent die wijzigingen al hebben overgenomen.',
  moveTo: () => 'Als bijgewerkt markeren',
  baseWarning: 'Dit wordt niet automatisch gecontroleerd. Als nieuwere wijzigingen niet in dit concept staan, worden ze bij het online zetten overschreven.',

  deleteTitle: (name) => `‘${name}’ verwijderen?`,
  deleteText:
    'De code, het voorbeeld en de testdata worden definitief verwijderd. Je live app en opgeslagen versies blijven onaangetast.',
  keep: 'Concept behouden',
  deleteForGood: 'Definitief verwijderen',
  deleteFailed: 'Het concept kon niet worden verwijderd.',
  deleted: (name) => `Concept ‘${name}’ verwijderd.`,

  all: 'Alle concepten',
  actions: 'Acties voor concept',
  download: 'ZIP downloaden',
  stopPreview: 'Voorbeeld stoppen',
  delete: 'Concept verwijderen',
  viewsLabel: 'Onderdelen van concept',
  views: {
    overview: 'Concept',
    docs: 'Documentatie',
    code: 'Code',
    tests: 'Tests',
    data: 'Testdata',
    logs: 'Logs',
  },
  missingTitle: 'Dit concept bestaat niet meer',
  missingText: 'Het is online gezet of verwijderd. Bekijk je versiegeschiedenis voor doorgevoerde wijzigingen.',
  profiles: {
    enterprise: {
      namePlaceholder: 'Goedkeuringsstap',
      wantedPlaceholder: 'Optioneel. Laat de teamleider elke aanvraag goedkeuren voordat deze definitief wordt.',
      whatPlaceholder: 'Voegt een goedkeuringsstap voor de teamleider toe',
    },
  },
};
