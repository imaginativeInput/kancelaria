/*
  The posts of the blog, the same in every example that has one. They are samples, written to show
  the designs: the advocate has to check every one of them before any goes live.

  Newest first. A post:
    slug    its address: /przyklad-6/blog/<slug>
    field, date, title, lead
    term    the time limit the post is about, which every design brings out: n, unit, note; and
            days, how many days that is, for the sun of Przykład 8
    ask     the question of a client that the term answers (Przykład 8)
    quote   the provision that sets the term, word for word: its text before the term, the term
            itself and the text after it; from says where it stands (Przykład 9)
    body    blocks of text: { h } a heading, { p } a paragraph, { list } a list
    law     where it comes from
*/

const SAMPLES = [
  {
    slug: 'nakaz-zaplaty',
    field: 'Prawo cywilne',
    date: '2026-12-21',
    title: 'Nakaz zapłaty w skrzynce. Co teraz?',
    lead: 'To jeszcze nie wyrok. Od doręczenia biegnie jednak termin, a po nim nakaz działa jak wyrok.',
    term: { n: '2', unit: 'tygodnie', note: 'na sprzeciw, licząc od doręczenia', days: 14 },
    ask: 'Przyszedł nakaz zapłaty. Ile mam czasu?',
    quote: {
      text: [
        'Termin, o którym mowa w § 1, wynosi: 1)\u00a0',
        'dwa tygodnie',
        ' od dnia doręczenia nakazu w przypadku nakazu zapłaty wydanego w postępowaniu upominawczym, gdy doręczenie nakazu pozwanemu ma mieć miejsce w kraju […]',
      ],
      from: 'art. 480² § 2 pkt 1 k.p.c.',
    },
    body: [
      { p: 'Nakaz zapłaty sąd wydaje bez rozprawy i bez wysłuchania pozwanego. Dlatego pozwany ma czas, żeby się z nim nie zgodzić.' },
      { h: 'Ile jest czasu' },
      { p: 'W postępowaniu upominawczym na sprzeciw są dwa tygodnie od doręczenia. W innych trybach i przy doręczeniu za granicę termin bywa inny, dlatego proszę przeczytać pouczenie dołączone do nakazu.' },
      { h: 'Co napisać w sprzeciwie' },
      {
        list: [
          'Czy zaskarżają Państwo cały nakaz, czy jego część.',
          'Zarzuty, na przykład że dług jest przedawniony albo już zapłacony.',
          'Dowody, które to potwierdzają.',
        ],
      },
      { p: 'Po prawidłowo wniesionym sprzeciwie nakaz traci moc w zaskarżonej części, a sprawę rozpozna sąd.' },
    ],
    law: 'art. 480² § 2 i 4, art. 480³ § 2 i art. 505 k.p.c.',
  },
  {
    slug: 'zatrzymanie',
    field: 'Prawo karne',
    date: '2026-12-08',
    title: 'Zatrzymanie. O czym pamiętać w pierwszych godzinach',
    lead: 'Pierwsze godziny są najtrudniejsze i często ważą na całej sprawie. Warto wiedzieć, co wolno.',
    term: { n: '48', unit: 'godzin', note: 'najdłużej, zanim trzeba zwolnić albo przekazać sądowi', days: 2 },
    ask: 'Zatrzymali mi brata. Jak długo mogą go trzymać?',
    quote: {
      text: [
        'Zatrzymanego należy natychmiast zwolnić, gdy ustanie przyczyna zatrzymania, a także jeżeli w ciągu ',
        '48 godzin',
        ' od chwili zatrzymania przez uprawniony organ nie zostanie on przekazany do dyspozycji sądu wraz z wnioskiem o zastosowanie tymczasowego aresztowania […]',
      ],
      from: 'art. 248 § 1 k.p.k.',
    },
    body: [
      { h: 'Można żądać adwokata' },
      { p: 'Na żądanie zatrzymanego trzeba mu niezwłocznie umożliwić kontakt z adwokatem i bezpośrednią z nim rozmowę.' },
      { h: 'Można milczeć' },
      { p: 'Podejrzany może odmówić odpowiedzi na pytania albo w ogóle odmówić składania wyjaśnień. Nie musi mówić dlaczego.' },
      { h: 'Można złożyć zażalenie' },
      { p: 'Sąd zbada, czy zatrzymanie było zasadne, legalne i prawidłowo przeprowadzone.' },
      { p: 'Po 48 godzinach zatrzymany wychodzi na wolność, chyba że trafi do sądu z wnioskiem o areszt. Sąd ma wtedy 24 godziny, żeby doręczyć postanowienie.' },
    ],
    law: 'art. 175 § 1, art. 245 § 1, art. 246 § 1 i art. 248 k.p.k.',
  },
  {
    slug: 'dlugi-w-spadku',
    field: 'Prawo spadkowe',
    date: '2026-11-24',
    title: 'Długi w spadku. Jest czas na decyzję',
    lead: 'Spadek to czasem nie tylko mieszkanie po rodzicach, ale też ich kredyt. Można go odrzucić, byle w terminie.',
    term: { n: '6', unit: 'miesięcy', note: 'od dnia, w którym dowiedzą się Państwo, że dziedziczą', days: 182 },
    ask: 'Po ojcu zostały tylko długi. Do kiedy mogę odrzucić spadek?',
    quote: {
      text: [
        'Oświadczenie o przyjęciu lub o odrzuceniu spadku może być złożone w ciągu ',
        'sześciu miesięcy',
        ' od dnia, w którym spadkobierca dowiedział się o tytule swego powołania.',
      ],
      from: 'art. 1015 § 1 k.c.',
    },
    body: [
      { h: 'Trzy możliwości' },
      {
        list: [
          'Przyjąć spadek wprost i odpowiadać za długi bez ograniczenia.',
          'Przyjąć z dobrodziejstwem inwentarza i odpowiadać za długi tylko do wartości tego, co się dostało.',
          'Odrzucić i nie dziedziczyć ani majątku, ani długów.',
        ],
      },
      { h: 'Jeżeli nic się nie zrobi' },
      { p: 'Brak oświadczenia w ciągu sześciu miesięcy oznacza przyjęcie spadku z dobrodziejstwem inwentarza.' },
      { h: 'Uwaga na dzieci' },
      { p: 'Po odrzuceniu spadek przechodzi na kolejne osoby, często na dzieci odrzucającego. Dla nich też biegnie termin, a przy małoletnich obowiązują dodatkowe zasady.' },
    ],
    law: 'art. 1012, art. 1015, art. 1020 i art. 1031 § 2 k.c.',
  },
];

/* No line should end with a single letter ("i", "w", "z"), nor break "art. 5 § 2 pkt 1 k.c.". */
const bind = (text) =>
  text.replace(/(?<=^|[\s(])([aiouwz]|art\.|§|pkt) /giu, '$1\u00a0').replace(/(?<=[\d²³]) (?=§|pkt|k\.)/gu, '\u00a0');
const bound = (value) => {
  if (typeof value === 'number') return value;
  if (typeof value === 'string') return bind(value);
  if (Array.isArray(value)) return value.map(bound);
  return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, bound(inner)]));
};

export const POSTS = bound(SAMPLES);

export const DISCLAIMER = bind('To informacje ogólne, a nie porada w Państwa sprawie.');

export const findPost = (slug) => POSTS.find((post) => post.slug === slug);

const DATE = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
/** '2026-12-21' as "21 grudnia 2026". */
export const formatDate = (iso) => DATE.format(new Date(`${iso}T12:00`));
