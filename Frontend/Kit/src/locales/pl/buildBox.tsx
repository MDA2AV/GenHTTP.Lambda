import type { KitMessages } from '../en';

export const buildBox: KitMessages['buildBox'] = {
  placeholder: 'Opisz aplikację, jaką chcesz stworzyć…',
  password: 'Hasło',
  unlimited:
    'Ta opcja wymaga hasła strony i działa z wydłużonymi limitami czasu oraz kroków.',
  ideas: [
    'Strona zapisów na wydarzenia dla naszego klubu',
    'Lista zapisów na imprezę składkową, żeby nikt nie przyniósł tego samego dania',
    'Księga gości na nasze wesele',
    'Ankieta na żywo, w której ludzie głosują i widzą wyniki',
    'Tabela wyników na nasz cotygodniowy quiz',
    'Strona urodzinowa, na której znajomi mogą zostawiać życzenia',
  ],
  ahead: (waiting) =>
    waiting === 1
      ? 'Przed twoją aplikacją jest jeszcze 1. Następna jest twoja.'
      : waiting % 10 >= 2 && waiting % 10 <= 4 && (waiting % 100 < 12 || waiting % 100 > 14)
        ? `Przed twoją są jeszcze ${waiting} aplikacje.`
        : `Przed twoją jest jeszcze ${waiting} aplikacji.`,
  starting: 'Zaczynamy…',
  online: 'Twoja aplikacja jest online',
  notOnline: 'Twoja aplikacja została utworzona, ale nie jest jeszcze online.',
  open: 'Otwórz swoją aplikację',
  steps: {
    guide: 'Przygotowania',
    examples: 'Przeglądanie przykładów',
    create: 'Ustawianie adresu',
    write: 'Tworzenie twojej aplikacji',
    improve: 'Dopracowywanie twojej aplikacji',
    check: 'Sprawdzanie pod kątem problemów',
    online: 'Publikowanie online',
    trying: 'Testowanie działania',
    looking: 'Przeglądanie twojej aplikacji',
    forRecords: 'Przygotowywanie wpisów',
    forKeys: 'Przygotowywanie kluczy i haseł',
    forFiles: 'Przygotowywanie miejsca na pliki',
    records: 'Sprawdzanie wpisów',
    keys: 'Sprawdzanie potrzebnych kluczy i haseł',
    addFile: 'Dodawanie pliku',
    removeFile: 'Usuwanie pliku',
    files: 'Sprawdzanie zapisanych plików',
    services: 'Prośba o dostęp do innych usług',
    site: (site) => `Czytanie strony ${site}`,
    search: 'Przeszukiwanie internetu',
    attachment: 'Czytanie załączonego pliku',
    showcase: 'Dodawanie do galerii',
    file: 'Tworzenie pliku dla ciebie',
  },
  further: 'Twój link do edytora',
  keep:
    'Zapisz ten link w bezpiecznym miejscu. To jedyny sposób, żeby edytować aplikację z innego urządzenia – jeśli go zgubisz, nie da się go odzyskać.',
  copyLink: 'Skopiuj link do edytora',
  lifetime: (offline, removed) =>
    `Twoja aplikacja działa online tak długo, jak ktoś z niej korzysta. Po ${offline} dniach bez odwiedzin ani zmian zostaje wyłączona, a po ${removed} dniach usunięta. Możesz ją ponownie udostępnić tutaj albo w edytorze.`,

  failedToStart: 'Nie udało się rozpocząć budowania. Spróbuj ponownie.',
  noAnswer: 'Agent zakończył pracę bez odpowiedzi.',
  failed: 'Coś poszło nie tak podczas budowania aplikacji.',
  profiles: {
    enterprise: {
      placeholder: 'Opisz narzędzie, którego potrzebuje twój zespół…',
      ideas: [
        'Formularz wniosku urlopowego z akceptacją przełożonego',
        'Kalendarz rezerwacji naszych sal konferencyjnych',
        'Lista kontrolna wdrożenia nowych osób w zespole',
        'Spis sprzętu z informacją, kto aktualnie go używa',
        'Lista otwartych zgłoszeń wsparcia i osób przypisanych',
        'Formularz opinii o naszych szkoleniach',
      ],
    },
  },
};
