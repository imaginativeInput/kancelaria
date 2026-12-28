/*
  What the navigation says. It is the same in every example; the look comes from themes.js.

  Menu items point at sections of the page by id (<section id="zespol">). A page lists the
  sections it actually has in the `sections` prop of SiteNavDesktop / SiteNavMobile, so the
  menu never offers a link that leads nowhere.
*/

const NBSP = '\u00a0';
const NO_BREAK = '\u2060'; // word joiner: keeps 05-500 on one line

export const NAV_LINKS = [
  { id: 'slubowanie', label: 'Ślubowanie' },
  { id: 'majatek', label: 'Majątek' },
  { id: 'kancelaria', label: 'Kancelaria' },
  { id: 'zespol', label: 'Zespół' },
  { id: 'wyjscia', label: 'Wyjścia' },
  { id: 'zasady', label: 'Zasady' },
  { id: 'przebieg', label: 'Jak pracuję' },
  { id: 'adwokat', label: 'Adwokat' },
  { id: 'pytania', label: 'Pytania' },
  { id: 'przeklad', label: 'Po polsku' },
  { id: 'warunki', label: 'Mój drobny druk' },
  { id: 'kontakt', label: 'Kontakt' },
];

export const NAV_SECTION_IDS = NAV_LINKS.map((link) => link.id);

/** Prop definition for `sections`: ids from NAV_LINKS; default all of them. */
export const sectionsProp = {
  type: Array,
  default: () => NAV_SECTION_IDS,
  validator: (ids) => ids.every((id) => NAV_SECTION_IDS.includes(id)),
};

/** The menu items for one page: the NAV_LINKS whose ids are in `sectionIds`, in menu order. */
export function navLinks(sectionIds = NAV_SECTION_IDS) {
  return NAV_LINKS.filter((link) => sectionIds.includes(link.id)).map((link) => ({ ...link, href: `#${link.id}` }));
}

export const BRAND = {
  name: 'Jakub Pyszyński',
  href: '#',
  label: 'Kancelaria Adwokacka Jakub Pyszyński, strona główna',
};

export const PHONE = { label: '+48 786 433 302', href: 'tel:+48786433302' };

export const EMAIL = {
  label: 'kancelaria.jakubpyszynski@gmail.com',
  href: 'mailto:kancelaria.jakubpyszynski@gmail.com',
};

export const ADDRESS = {
  label: `ul.${NBSP}Kościuszki${NBSP}33, lokal${NBSP}117, 05-${NO_BREAK}500${NBSP}Piaseczno`,
  href: 'https://www.google.com/maps/search/?api=1&query=ul.%20Ko%C5%9Bciuszki%2033%2C%2005-500%20Piaseczno',
};

export const CTA = { label: 'Umów konsultację', href: '#kontakt' };

/* Back to the main page with the list of examples (part of this showcase, not of the firm's site). */
export const BACK = { label: 'Wróć', title: 'Wróć do listy przykładów', to: { name: 'home' } };

/* The button in the bottom-right corner that scrolls one section up (NavUp.vue). */
export const UP = { label: 'Przewiń o sekcję wyżej' };
