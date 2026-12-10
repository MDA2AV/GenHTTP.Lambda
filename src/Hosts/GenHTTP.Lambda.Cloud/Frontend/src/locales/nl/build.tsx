import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Maak een website met AI',
  intro:
    'Beschrijf de website of app die je wilt, dan bouwt en host onze AI hem voor je. Binnen een paar minuten krijg je een link om te delen, gratis en zonder account.',
  points: [
    {
      title: 'Zonder programmeren',
      text: 'Beschrijf in gewone taal wat je website moet doen. Onze AI bouwt hem voor je, zonder dat je iets technisch hoeft in te stellen.',
    },
    {
      title: 'Gratis hosting inbegrepen',
      text: 'Je website draait op onze servers, en beveiliging en updates worden automatisch geregeld. Je hebt geen hostingpakket, server of domeinnaam nodig.',
    },
    {
      title: 'Binnen enkele minuten online',
      text: 'Deel je link meteen. Je website bewaart wat bezoekers invullen, zoals aanmeldingen, stemmen, berichten en scores, zodat iedereen steeds dezelfde actuele gegevens ziet.',
    },
  ],

  questionsTitle: 'Voor je begint',
  questions: (offline, removed) => [
    [
      'Kan AI gratis een website voor me maken?',
      'Ja. Beschrijf wat je wilt, en onze AI bouwt hem, host hem en geeft je een werkende link. Geen account, creditcard of proefperiode nodig.',
    ],
    [
      'Wat voor website kan ik maken?',
      'Interactieve websites en tools die mensen echt kunnen gebruiken: een boekingspagina voor banen of ruimtes, een poll, een inschrijflijst, een quiz, een ranglijst, een evenementpagina of een spel om met vrienden te spelen. Beschrijf gewoon in je eigen woorden wat je wilt.',
    ],
    [
      'Kan ik een app maken zonder te kunnen programmeren?',
      'Ja. Je hoeft zelf niets met code te doen. Beschrijf gewoon wat je website, app of spel moet doen, en de AI regelt de rest.',
    ],
    [
      'Heb ik hosting, een server of een domeinnaam nodig?',
      'Nee. Je website draait op onze servers, inclusief hosting, beveiliging en updates. Je krijgt meteen een link die je kunt delen, dus je hoeft ook geen domeinnaam te kopen.',
    ],
    [
      'Is het voor altijd gratis?',
      `Hij blijft gratis en online zolang hij gebruikt wordt. Na ${offline} dagen zonder bezoek of wijziging gaat hij offline, en na ${removed} dagen wordt hij verwijderd. Non-profitorganisaties, zoals clubs, verenigingen en open source-projecten, kunnen ons vragen hun website permanent online te houden, ook zonder regelmatig bezoek, en hem te laten draaien op een eigen domein dat ze zelf meebrengen en instellen.`,
    ],
    [
      'Kan ik mijn eigen domein gebruiken?',
      'Je website begint met een eigen link onder ons domein. Een eigen domein is op aanvraag beschikbaar voor non-profitorganisaties, zoals verenigingen en open source-projecten, en voor bedrijven in overleg.',
    ],
    [
      'Toont mijn website advertenties?',
      'Nee, we tonen geen advertenties. De AI zet onderaan een kleine vermelding waarin staat waar de website is gemaakt, en verwijdert die als je erom vraagt.',
    ],
    [
      'Kunnen bezoekers aanmeldingen, stemmen of berichten insturen?',
      'Ja. Je website bewaart wat mensen invullen, zodat iedereen die de link opent dezelfde inzendingen, stemmen en scores ziet.',
    ],
    [
      'Hoe openen anderen hem?',
      'Stuur ze gewoon de link. Hij opent in elke browser op een telefoon of computer, zonder iets te installeren en zonder app store.',
    ],
    [
      'Hoe pas ik hem later aan?',
      'Je website blijft in je lijst op deze pagina staan, dus je kunt hier meteen om aanpassingen vragen of kijken hoe hij draait. Op een ander apparaat gebruik je je editorlink. Bevalt een wijziging niet, dan kun je op elk moment terugschakelen naar een eerdere versie.',
    ],
  ],

};
