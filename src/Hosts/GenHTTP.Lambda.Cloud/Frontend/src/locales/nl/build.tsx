import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'Maak een website met AI',
  intro:
    'Beschrijf de website of app die je wilt, dan bouwen en hosten wij hem voor je. Binnen een paar minuten krijg je een werkende link om te delen, gratis en zonder account.',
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
      'Kan AI echt gratis een website voor me bouwen?',
      `Ja. Beschrijf wat je wilt, en onze AI bouwt hem, host hem en geeft je een werkende link. Geen account, creditcard of proefperiode nodig. Je site blijft online zolang hij gebruikt wordt: na ${offline} dagen zonder bezoek of wijziging gaat hij offline, en na ${removed} dagen wordt hij verwijderd.`,
    ],
    [
      'Heb ik hosting, een server of een domeinnaam nodig?',
      'Nee. Je website draait op onze servers, inclusief hosting, beveiliging en updates. Je krijgt meteen een link die je kunt delen, dus je hoeft ook geen domeinnaam te kopen.',
    ],
    [
      'Kan ik een app maken zonder te kunnen programmeren?',
      'Ja. Je hoeft zelf niets met code te doen. Beschrijf gewoon wat je website, app of spel moet doen, en de AI regelt de rest.',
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
