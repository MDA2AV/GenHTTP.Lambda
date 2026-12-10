import type { Messages } from '../en';

export const terms: Messages['terms'] = {
  title: 'Regulamin',
  binding: (english) => (
    <>To tłumaczenie ma charakter wyłącznie informacyjny. Wiążąca jest {english('wersja angielska')}.</>
  ),
  intro:
    'To darmowa platforma do tworzenia i testowania aplikacji webowych na wspólnej infrastrukturze. Aby pozostawała otwarta i niezawodna, każdy musi przestrzegać kilku prostych zasad.',
  sections: {
    forbiddenTitle: 'Niedozwolone użycie',
    forbidden: [
      'Nie hostuj złośliwego oprogramowania, stron phishingowych ani koparek kryptowalut. Nie uruchamiaj niczego, co atakuje, skanuje, zalewa ruchem lub zakłóca działanie innych systemów, nęka innych ludzi ani nie wykorzystuje kodu, tekstów, obrazów lub znaków towarowych, do których publikacji nie masz prawa.',
      'Nie używaj lambdy do zbierania, przechowywania ani przekazywania danych osobowych innych osób. Publiczne linki nie są prywatne, a ta platforma nie jest przystosowana do ochrony danych osobowych.',
    ],
    actionTitle: 'Egzekwowanie zasad',
    action:
      'Możemy wyłączyć lub usunąć każdą lambdę w dowolnym momencie, bez uprzedzenia i bez podawania przyczyny. W praktyce dzieje się tak, gdy aplikacja łamie powyższe zasady, zagraża stabilności wspólnej infrastruktury albo wpłynie na nią potwierdzone zgłoszenie nadużycia. Możemy też zablokować lambdę – pozostanie wtedy wyłączona i dostępna tylko do odczytu – oraz zablokować w całym serwisie na dwa tygodnie adresy IP używane do jej modyfikowania.',
    lastingTitle: 'Czas przechowywania i dostępność',
    lasting: (hours, days) =>
      `Wdrożenie pozostaje aktywne przez około ${hours} godzin bez ruchu, a nieużywana lambda wraz ze wszystkimi wersjami zostaje usunięta po około ${days} dniach od ostatnich odwiedzin lub edycji. Zapisanie lub wdrożenie zeruje ten licznik. Ta platforma nie jest usługą kopii zapasowych, dlatego zawsze przechowuj własną kopię kodu, na którym ci zależy.`,
    keyTitle: 'Link do edytora to twój klucz dostępu',
    key: 'Każdy, kto ma link do edytora lambdy, może ją przeglądać i zmieniać – nie ma tu osobnego konta ani hasła. Traktuj ten link jak hasło: jeśli udostępnisz go publicznie, każdy będzie mógł edytować twoją aplikację, a zgubionego linku nie da się odzyskać.',
    warrantyTitle: 'Brak gwarancji',
    warranty:
      'Usługa jest świadczona w stanie takim, w jakim się znajduje („as is”), bez jakichkolwiek gwarancji dotyczących czasu działania, funkcjonalności czy zachowania danych. Może zostać w dowolnym momencie zrestartowana, zmieniona lub wyłączona. Nie polegaj na niej przy krytycznych ani wrażliwych zastosowaniach.',
    reportTitle: 'Zgłaszanie nadużyć',
    report: (mailbox, front) => (
      <>
        Jeśli hostowana tu lambda narusza ten regulamin, napisz na {mailbox} i podaj jej adres. Na {front('stronie głównej')}{' '}
        sprawdzisz, jakie informacje warto dołączyć.
      </>
    ),
  },
  change: 'Możemy aktualizować ten regulamin w dowolnym momencie. Obowiązuje aktualna wersja opublikowana na tej stronie.',
};
