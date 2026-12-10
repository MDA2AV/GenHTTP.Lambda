import type { Messages } from '../en';

export const privacy: Messages['privacy'] = {
  title: 'Privacybeleid',
  binding: (english) => (
    <>Deze vertaling is alleen ter informatie. Juridisch geldt de {english('Engelse versie')}.</>
  ),
  intro:
    'Dit privacybeleid legt uit welke gegevens deze site verzamelt, hoe ze worden gebruikt, hoe lang ze worden bewaard en wie ze ontvangt. Kort gezegd: er zijn geen gebruikersaccounts, geen advertenties en geen tracking door derden. De server logt verzoeken om de dienst draaiende te houden en misbruik te voorkomen, en opdrachten aan de ingebouwde bouwagent worden verwerkt door Anthropic.',
  sections: {
    whoTitle: 'Verwerkingsverantwoordelijke',
    who: 'De onderstaande persoon beheert deze site en is verwerkingsverantwoordelijke voor de verwerking van persoonsgegevens onder de Algemene verordening gegevensbescherming (AVG/GDPR). Neem voor vragen over privacy contact op via dit adres:',

    requestsTitle: 'Serverlogs van verzoeken',
    requests: [
      'Elk verzoek aan deze site en aan gehoste lambda’s wordt vastgelegd in het serverlog: bron-IP-adres, doorgestuurde IP-header (indien aanwezig), user-agent, opgevraagde URL, tijdstip en antwoordstatus. De server bepaalt ook het land, de stad en het netwerk van het IP-adres via een lokale database, zonder externe diensten te raadplegen.',
      'We gebruiken deze logs om fouten op te sporen, overbelasting tegen te gaan en meldingen van misbruik te onderzoeken. IP-adressen worden ook in het geheugen gebruikt om limieten voor verzoeken en builds af te dwingen. Het verwerken van deze gegevens is nodig om verzoeken te beantwoorden en de dienst veilig te laten draaien (art. 6 lid 1 sub f AVG).',
      'Beheerders kunnen de volledige verzoeklogs inzien. De eigenaar van een lambda ziet alleen het land en de browser van verzoeken aan zijn lambda, nooit het IP-adres van de bezoeker.',
      'IP-adressen waarmee een lambda via zijn editorlink wordt aangemaakt of aangepast, worden 30 dagen na de laatste wijziging vanaf dat adres bij die lambda in de database bewaard. Als een lambda onze voorwaarden overtreedt, kunnen beheerders hem blokkeren en verzoeken vanaf die IP-adressen twee weken lang op de hele site weigeren, waarna het geblokkeerde adres wordt verwijderd. Interne servernetwerkadressen die de bouwagent gebruikt, worden hiervoor nooit opgeslagen. De rechtsgrond is ons gerechtvaardigd belang om de dienst veilig te houden (art. 6 lid 1 sub f AVG).',
    ],
    analyticsTitle: 'Optionele bezoekersanalytics voor lambda-eigenaren',
    analytics: [
      'De eigenaar van een lambda kan analytics voor zijn app inschakelen. Als dat aanstaat, legt de server dagelijks geaggregeerde aantallen vast: verzoeken, paginaweergaven, opgevraagde paden, verwijzende domeinen (alleen de domeinnaam, niet de volledige URL), landen van bezoekers en categorieën voor apparaat, browser en besturingssysteem. Alleen deze geaggregeerde aantallen worden één jaar lang in de serverdatabase bewaard; er worden geen IP-adressen of identificerende gegevens opgeslagen. De eigenaar van de lambda kan ze in de editor bekijken en beheerders hebben er toegang toe.',
      'Om unieke bezoekers per dag te tellen, worden het IP-adres en de user-agent omgezet in een onomkeerbare hash met behulp van een willekeurige salt die dagelijks per lambda wordt aangemaakt. Hashes en salts bestaan alleen in het geheugen en worden na één dag weggegooid. Er worden geen cookies geplaatst en er wordt niets opgeslagen in de browser van de bezoeker. Als een verzoek aangeeft afkomstig te zijn van crawlers van Google, Bing, OpenAI, Apple of Perplexity, wordt het IP-adres in het geheugen gecontroleerd aan de hand van hun gepubliceerde IP-reeksen. De server ververst één keer per dag een openbare lijst met crawlers en die IP-reeksen, zonder ergens bezoekersgegevens naartoe te sturen. De rechtsgrond is het gerechtvaardigd belang van de eigenaar om te begrijpen hoe zijn lambda wordt gebruikt (art. 6 lid 1 sub f AVG).',
    ],

    logsTitle: 'Bewaartermijn van logs',
    logs: 'Serverlogs staan in twee buffers met een vaste grootte: in het servergeheugen (wordt gewist bij een herstart) en in de console-uitvoer van de server (wordt gewist bij een update). Zodra ze vol zijn, worden oudere regels overschreven door nieuwe, waardoor de bewaartermijn afhangt van het verkeer op de site. Logs worden niet gearchiveerd.',

    contentTitle: 'Gehoste apps en inhoud',
    content: (days) =>
      `Een lambda bestaat uit zijn code, bestanden, instellingen en versienotities. Deze gegevens worden op de server opgeslagen zodat de app kan draaien en bewerkt kan worden. Sandbox-lambda’s en al hun versies worden ongeveer ${days} dagen na het laatste bezoek of de laatste wijziging verwijderd, of meteen bij verwijdering via de editorlink. Iedereen met de editorlink kan de lambda bekijken en bewerken, vermeldingen in de Showcase zijn openbaar, en beheerders kunnen een lambda inzien als dat nodig is om meldingen van misbruik af te handelen of het platform te beschermen. De rechtsgrond is het leveren van de gevraagde dienst (art. 6 lid 1 sub b AVG).`,

    agentTitle: 'Gebruik van de ingebouwde bouwagent',
    agent: (policy) => (
      <>
        Opdrachten die je invoert op de bouwpagina of in het onderdeel ‘Aanpassen’ van de editor, samen met bijgevoegde
        bestanden en de recente gespreksgeschiedenis van die app, worden verstuurd naar Anthropic PBC in de Verenigde
        Staten, de aanbieder van de Claude-modellen. Om vragen te beantwoorden of wijzigingen door te voeren, kan de
        agent ook de code, versienotities en logs van je lambda lezen (zonder IP-adressen van bezoekers) en, wanneer dat
        relevant is voor je verzoek, de items en bezoekersstatistieken. De agent kan ook op het web zoeken via de
        zoekdienst van Anthropic of webpagina’s ophalen die je noemt of die hij vindt vanaf onze server (zodat externe
        sites het IP-adres van onze server zien, niet dat van jou), en ook die inhoud naar Anthropic sturen. De
        verwerking door Anthropic valt onder {policy('het privacybeleid van Anthropic')}. De Verenigde Staten bieden geen
        beschermingsniveau voor persoonsgegevens dat gelijkwaardig is aan dat van de EU. Je verzoek wordt doorgegeven
        omdat dit nodig is om uit te voeren wat je hebt gevraagd (art. 6 lid 1 sub b en art. 49 lid 1 sub b AVG); neem
        dus geen gevoelige persoonsgegevens op in je opdrachten.
      </>
    ),
    agentKept:
      'De server bewaart elk verzoek aan de bouwagent (inclusief bijgevoegde bestanden, antwoorden, gezette stappen en gegenereerde bestanden) 30 dagen lang, zodat de bouwpagina en de editor de geschiedenis kunnen tonen en context kunnen behouden. Geüploade bestanden die nooit worden verstuurd, worden na één uur verwijderd, en alle uitvoeringsgegevens verdwijnen als de app wordt verwijderd. Beheerders kunnen verzoeken en bijlagen inzien, net als serverlogs. Opdrachten worden ook volledig vastgelegd in het serverlog, en ingekorte fragmenten plus bezochte hostnamen van websites verschijnen in het log van de bouwdienst (beide met een vaste grootte). De agent vat je verzoek ook samen in de versienotities. Daarnaast slaat de bouwpagina je lijst met apps, editorlinks en chatgeschiedenis op in de lokale opslag van je browser, die toegankelijk is voor iedereen die dat browserprofiel gebruikt. Als je je eigen externe agent aansluit (zoals Claude of Claude Code), gaan je opdrachten rechtstreeks naar die aanbieder en ontvangen wij alleen de code en metadata die je agent stuurt.',

    lambdasTitle: 'Verantwoordelijkheid voor gehoste lambda’s',
    lambdas:
      'Lambda’s worden gemaakt en beheerd door hun eigenaren, niet door ons. Wat een lambda bezoekers vraagt in te vullen en hoe die gegevens worden gebruikt, valt onder de verantwoordelijkheid van de eigenaar en valt buiten dit privacybeleid (met uitzondering van de hierboven beschreven serververzoeklogs en optionele geaggregeerde analytics). Onze voorwaarden verbieden het om lambda’s te gebruiken om persoonsgegevens van anderen te verzamelen; meld elke app die dat wel doet.',

    mailTitle: 'Vragen per e-mail',
    mail: 'Als je ons mailt om misbruik te melden of een vraag te stellen, gebruiken we je adres en bericht uitsluitend om te reageren en de zaak af te handelen, en verwijderen we ze zodra ze niet meer nodig zijn (art. 6 lid 1 sub f AVG).',

    storageTitle: 'Cookies en browseropslag',
    storage:
      'Deze site plaatst één functionele cookie, lang, die je gekozen taal één jaar lang onthoudt. De lokale browseropslag bewaart je themavoorkeur, interface-instellingen, de lijst met apps op je bouwpagina (inclusief editorlinks en chatgeschiedenis) en (voor beheerders) het beheerderstoken. Niets van deze gegevens wordt gebruikt om je te volgen of gedeeld met derden: deze site gebruikt geen analytics van derden, geen advertenties en geen externe bronnen (ook geen lettertypen). Omdat deze opslag strikt noodzakelijk is voor functies waar je zelf om vraagt, is er geen toestemmingsbanner vereist (§ 25 lid 2 nr. 2 TDDDG).',

    hostingTitle: 'Gegevenslocatie',
    hosting:
      'Alle platformgegevens die op deze pagina worden beschreven, worden opgeslagen op servers van een hostingprovider binnen de Europese Unie.',

    rightsTitle: 'Je rechten',
    rights: (mailbox) => (
      <>
        Op grond van de AVG heb je het recht om je persoonsgegevens in te zien, te laten corrigeren, te laten verwijderen
        of de verwerking ervan te laten beperken, en om bezwaar te maken tegen verwerking op basis van gerechtvaardigd
        belang (art. 15 tot en met 21 AVG). Neem hiervoor contact op via {mailbox}. Omdat er geen gebruikersaccounts zijn,
        vermeld dan het gebruikte IP-adres en het globale tijdstip van toegang, of het adres van je lambda, zodat we de
        relevante gegevens kunnen terugvinden. Wij passen geen geautomatiseerde besluitvorming toe met rechtsgevolgen of
        vergelijkbare ingrijpende gevolgen (art. 22 AVG).
      </>
    ),
    complaint:
      'Je hebt ook het recht om een klacht in te dienen bij een toezichthoudende autoriteit voor gegevensbescherming waar je woont of waar wij actief zijn. Onze toezichthouder is de toezichthouder voor gegevensbescherming en informatievrijheid van de deelstaat Baden-Württemberg (LfDI Baden-Württemberg).',
  },
  change: 'We werken dit beleid bij zodra de site verandert. De huidige versie op deze pagina is altijd van toepassing.',
  updated: 'Laatst bijgewerkt op 30 september 2026.',
};
