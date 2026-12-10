import type { KitMessages } from '../en';

export const buildBox: KitMessages['buildBox'] = {
  placeholder: 'Beschrijf de app die je wilt…',
  password: 'Wachtwoord',
  unlimited:
    'Deze optie vereist het wachtwoord van de site en krijgt ruimere limieten voor tijd en stappen.',
  ideas: [
    'Een aanmeldpagina voor activiteiten van onze club',
    'Een intekenlijst voor een etentje, zodat niemand hetzelfde gerecht meeneemt',
    'Een gastenboek voor onze bruiloft',
    'Een live poll waar mensen stemmen en meteen de uitslag zien',
    'Een ranglijst voor onze wekelijkse quizavond',
    'Een verjaardagspagina waar vrienden felicitaties kunnen achterlaten',
  ],
  ahead: (waiting) =>
    waiting === 1 ? 'Nog 1 app voor je. Je bent als volgende aan de beurt.' : `Nog ${waiting} apps voor je.`,
  starting: 'Starten…',
  online: 'Je app staat online',
  notOnline: 'Je app is gemaakt, maar staat nog niet online.',
  open: 'Je app openen',
  steps: {
    guide: 'Voorbereiden',
    examples: 'Voorbeelden bekijken',
    create: 'Een adres instellen',
    write: 'Je app bouwen',
    improve: 'Je app verfijnen',
    check: 'Controleren op problemen',
    online: 'Online zetten',
    trying: 'Uitproberen',
    looking: 'Je app nakijken',
    forRecords: 'Items instellen',
    forKeys: 'Sleutels en wachtwoorden instellen',
    forFiles: 'Bestandsopslag instellen',
    records: 'Items controleren',
    keys: 'Benodigde sleutels en wachtwoorden controleren',
    addFile: 'Een bestand toevoegen',
    removeFile: 'Een bestand verwijderen',
    files: 'Opgeslagen bestanden controleren',
    services: 'Toegang tot andere diensten aanvragen',
    site: (site) => `${site} lezen`,
    search: 'Zoeken op het web',
    attachment: 'Je bijgevoegde bestand lezen',
    showcase: 'Toevoegen aan de Showcase',
    file: 'Een bestand voor je maken',
  },
  further: 'Je editorlink',
  keep:
    'Bewaar deze link op een veilige plek. Het is de enige manier om je app vanaf een ander apparaat te bewerken, en als je hem kwijtraakt is hij niet meer te herstellen.',
  copyLink: 'Editorlink kopiëren',
  lifetime: (offline, removed) =>
    `Je app blijft online zolang hij gebruikt wordt. Na ${offline} dagen zonder bezoek of wijzigingen gaat hij offline, en na ${removed} dagen wordt hij verwijderd. Je kunt hem hier of in de editor weer online zetten.`,

  failedToStart: 'Het bouwen kon niet worden gestart. Probeer het opnieuw.',
  noAnswer: 'De agent is klaar, maar heeft geen reactie gegeven.',
  failed: 'Er ging iets mis bij het bouwen van je app.',
  profiles: {
    enterprise: {
      placeholder: 'Beschrijf de tool die je team nodig heeft…',
      ideas: [
        'Een formulier voor verlofaanvragen met goedkeuring door de teamleider',
        'Een reserveringskalender voor onze vergaderruimtes',
        'Een inwerkchecklist voor nieuwe collega’s',
        'Een apparatuuroverzicht dat bijhoudt wie wat heeft',
        'Een overzicht van openstaande supportverzoeken en wie ze oppakt',
        'Een feedbackformulier voor onze trainingen',
      ],
    },
  },
};
