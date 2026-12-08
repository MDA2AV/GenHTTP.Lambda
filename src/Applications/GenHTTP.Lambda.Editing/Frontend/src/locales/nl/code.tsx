import type { EditorMessages } from '../en';

export const code: EditorMessages['code'] = {
  title: 'Code',
  version: (version) => `versie ${version}`,
  edited: ', bewerkt',
  loadFailed: 'Kon deze versie niet laden.',
  compiles: 'Compileert foutloos.',
  notYet: 'Compileert nog niet.',
  checkFailed: 'Kon de code niet controleren.',
  saved: (version) => `Opgeslagen als versie ${version}.`,
  featureSaved: 'Opgeslagen in concept.',
  featureLoadFailed: 'Kon dit concept niet laden.',
  previewOnline: 'Opgeslagen. Voorbeeld bijgewerkt.',
  previewRefused: 'Opgeslagen, maar de code compileert nog niet. Het voorbeeld toont nog de laatste compilerende versie; bekijk de compileruitvoer hieronder.',
  isOnline: (version) => `Versie ${version} staat nu online.`,
  notOnline: 'Kon niet deployen. Bekijk de compileruitvoer hieronder.',
  failed: 'Er is iets misgegaan.',
  unchanged: 'Geen wijzigingen sinds de laatste keer opslaan.',
  demo: 'Alleen-lezen demo. Maak je eigen kopie om wijzigingen aan te brengen.',
  hint: (b) => (
    <>
      Bestanden in deze versie. {b('Code')} bevat de C#-bestanden (gecompileerd vanuit elke map) en ondersteunende
      bestanden zoals documentatie, tests of frontendbronnen die bij de versie worden bewaard zonder te worden
      gecompileerd of geserveerd. {b('Resources')} bevat geserveerde bestanden en migraties (HTML, scripts, stijlen,
      afbeeldingen, SQL-migraties). Opslaan maakt een nieuwe versie aan zonder invloed op wat er online staat; gebruik
      een concept om wijzigingen eerst te testen. Druk op Ctrl-S om op te slaan of op F12 om naar een definitie te
      springen.
    </>
  ),
  hintFeature: (b) => (
    <>
      Bestanden in dit concept: {b('Code')} (C#-bestanden gecompileerd vanuit elke map, plus bewaarde documentatie en
      tests) en {b('Resources')} (geserveerde bestanden en migraties). Opslaan werkt het concept en de voorbeeldlink
      bij zonder invloed op live bezoekers.
    </>
  ),
  inFeature: (name) => `in ‘${name}’`,
  changedElsewhere: 'Dit concept is ergens anders bijgewerkt (bijvoorbeeld door een agent) sinds je het opende. Laad de nieuwste versie opnieuw voordat je opslaat om te voorkomen dat je wijzigingen overschrijft.',
  readAgain: 'Opgeslagen versie opnieuw laden',
  newer: (version) => `Versie ${version} is nieuwer dan de versie die nu openstaat.`,
  check: 'Controleren',
  save: 'Opslaan',
  deploy: 'Deployen',
  deployPreviewTitle: 'Opslaan en het conceptvoorbeeld bijwerken',
  binary: (size) => `Binair bestand kan hier niet worden bewerkt (${size}).`,
  saveAndDeploy: 'Opslaan en deployen',
  saveVersion: 'Nieuwe versie opslaan',
  fromOlder: (version, newest) =>
    `Je bewerkt versie ${version}, terwijl versie ${newest} nieuwer is. Opslaan maakt een nieuwe nieuwste versie zonder de wijzigingen die na versie ${version} zijn toegevoegd.`,
  featureInstead: (start) => (
    <>
      Eerst testen? {start('Sla het op als concept')} voor een aparte voorbeeldlink voordat je iets online zet.
    </>
  ),
  cancel: 'Annuleren',
  what: 'Wat is er gewijzigd? Optioneel; komt in de versiegeschiedenis.',
  placeholder: 'Contactformulier toevoegen',
  goToDefinition: 'Naar definitie',
  versionLabel: 'Versie',
  shown: (version, online, newest) =>
    `Versie ${version}${online ? ', online' : newest ? ', nieuwste' : ''}`,
  optionOnline: ' (online)',
  switchUnsaved: 'Je hebt niet-opgeslagen wijzigingen. Toch van versie wisselen?',
  noVersion: 'Nog geen versies beschikbaar.',
  label: 'Bestanden',
  codeGroup: 'Code',
  codeWhy: 'Niet openbaar geserveerd. Alle .cs-bestanden worden gecompileerd; andere bestanden worden bij de versie bewaard.',
  resources: 'Resources',
  resourcesPublic: 'Openbaar: door deze versie geserveerd via Resources.',
  resourcesPrivate: 'Opgenomen in deze versie, maar niet rechtstreeks geserveerd.',
  noResources: 'Geen resources in deze versie.',
  count: (files) => (files === 1 ? '1 bestand' : `${files} bestanden`),
  groupUsage: (files, size) => `${files}, ${size}`,
  usage: (used, of) => `${used} van de ${of} voor deze versie in gebruik (code en resources samen).`,
  scope: (database, workspace, secrets) => (
    <>
      Runtimegegevens ({database('database')}, {workspace('workspace')} en {secrets('secrets')}) worden gedeeld tussen
      alle versies.
    </>
  ),
  download: 'Downloaden',
  newIn: (group) => `Nieuw bestand in ${group}`,
  uploadIn: (group) => `Uploaden naar ${group}`,
  pick: 'Selecteer een bestand om het te bekijken of te bewerken.',
};
