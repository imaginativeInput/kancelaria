/*
  How the navigation looks in each example. The key is the `theme` prop of SiteNavDesktop and
  SiteNavMobile (p1 = Przykład 1, p2b = Przykład 2b, ...).

  `vars` are CSS custom properties, set on the header and on the menu panel; the nav components
  only ever use these, never a colour or font of their own. Values are copied from each example's
  page CSS. Optional ones fall back as noted.

    --nav-ink, --nav-muted      text; brand subtitle and secondary text
    --nav-line                  border of the outline buttons (menu, close, call to action)
    --nav-rule                  line under the header: a border value, or none
    --nav-font, --nav-font-display
    --nav-focus                 keyboard focus outline
    --nav-underline             hover underline of the menu items (default: text colour)
    --nav-btn-bg                menu button background (default: transparent)
    --nav-phone-line            border of the phone button of the 'centered' phone layout (default: line)
    --nav-radius                corner radius of the call to action buttons (default: 0)
    --nav-btn-radius            corner radius of the icon buttons: menu, close, up (default: 0; up: --nav-radius)
    --nav-cta-ink, --nav-cta-line                         call to action at rest (default: ink, line)
    --nav-cta-hover-bg, --nav-cta-hover-ink, --nav-cta-hover-line   ... on hover (line: hover-bg)
    --nav-brand-font, -weight, -track, -case, -size, -size-m      the name (desktop, phone size)
    --nav-sub-size-m            brand subtitle size on phones (default: 13px)
    --nav-menu-bg, --nav-menu-rule, --nav-menu-link-weight        menu panel
    --nav-menu-cta-bg, --nav-menu-cta-ink, --nav-menu-cta-hover   menu panel call to action

  Layout switches:
    desktop  'bar'      brand left, menu items, then phone, call to action and menu button
             'split'    menu items left and right of a centred brand; the last item goes right
             'halves'   brand and menu items on the left half of the page, the rest on the right half
    mobile   'bar'      brand left, menu button right
             'centered' phone button left, brand centred, menu button right
    sub, subCaps        brand subtitle, and whether it is set in spaced capitals

  The fonts must be loaded by the page (each example imports its own fonts.css).
*/

const SANS = "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Arial, sans-serif";

const FONTS = {
  bodoni: "'Bodoni Moda', 'Bodoni 72', Didot, Georgia, serif",
  hanken: `'Hanken Grotesk', ${SANS}`,
  brygada: "'Brygada 1918', Georgia, 'Times New Roman', serif",
  albert: `'Albert Sans', ${SANS}`,
  poltawski: "'Poltawski Nowy', Georgia, 'Times New Roman', serif",
  schibsted: `'Schibsted Grotesk', ${SANS}`,
  newsreader: "Newsreader, Georgia, 'Times New Roman', serif",
  wix: `'Wix Madefor Text', ${SANS}`,
  notoDisplay: "'Noto Serif Display', Didot, Georgia, serif",
  host: `'Host Grotesk', ${SANS}`,
  mona: `'Mona Sans', ${SANS}`,
  ysabeau: `Ysabeau, ${SANS}`,
  commissioner: `Commissioner, ${SANS}`,
  redaction: "Redaction, Georgia, 'Times New Roman', serif",
  besley: "Besley, Georgia, 'Times New Roman', serif",
  literata: "Literata, Georgia, 'Times New Roman', serif",
  instrument: `'Instrument Sans', ${SANS}`,
  bagnard: "'Bagnard PL', Georgia, 'Times New Roman', serif",
  bona: "'Bona Nova', Georgia, 'Times New Roman', serif",
};

const KANCELARIA = 'Kancelaria Adwokacka';

/* Przykład 2 and 2b share the Biblioteka layout and differ in colour only. */
const biblioteka = {
  '--nav-font': FONTS.albert,
  '--nav-font-display': FONTS.brygada,
  '--nav-brand-font': FONTS.brygada,
  '--nav-brand-weight': '600',
  '--nav-brand-track': '0.16em',
  '--nav-brand-case': 'uppercase',
  '--nav-brand-size': '19px',
  '--nav-brand-size-m': '16px',
  '--nav-sub-size-m': '12px',
  '--nav-menu-link-weight': '500',
};

export const NAV_THEMES = {
  // Przykład 1 · Kolumnada
  p1: {
    desktop: 'bar',
    mobile: 'bar',
    sub: KANCELARIA,
    vars: {
      '--nav-ink': '#141210',
      '--nav-muted': '#55524D',
      '--nav-line': '#141210',
      '--nav-rule': 'none',
      '--nav-font': FONTS.hanken,
      '--nav-font-display': FONTS.bodoni,
      '--nav-focus': '#141210',
      '--nav-cta-hover-bg': '#141210',
      '--nav-cta-hover-ink': '#EDECE8',
      '--nav-brand-font': FONTS.bodoni,
      '--nav-brand-weight': '500',
      '--nav-brand-track': '-0.01em',
      '--nav-brand-case': 'none',
      '--nav-brand-size': '27px',
      '--nav-brand-size-m': '23px',
      '--nav-menu-bg': '#EDECE8',
      '--nav-menu-rule': 'rgba(20, 18, 16, 0.16)',
      '--nav-menu-link-weight': '500',
      '--nav-menu-cta-bg': '#141210',
      '--nav-menu-cta-ink': '#EDECE8',
      '--nav-menu-cta-hover': '#34322F',
    },
  },

  // Przykład 2 · Biblioteka
  p2: {
    desktop: 'bar',
    mobile: 'bar',
    sub: KANCELARIA,
    vars: {
      ...biblioteka,
      '--nav-ink': '#F3EDE3',
      '--nav-muted': '#CFC7BB',
      '--nav-line': 'rgba(243, 237, 227, 0.7)',
      '--nav-rule': '1px solid rgba(243, 237, 227, 0.18)',
      '--nav-focus': '#F3EDE3',
      '--nav-cta-hover-bg': '#F3EDE3',
      '--nav-cta-hover-ink': '#14110E',
      '--nav-menu-bg': '#12100D',
      '--nav-menu-rule': 'rgba(243, 237, 227, 0.16)',
      '--nav-menu-cta-bg': '#F3EDE3',
      '--nav-menu-cta-ink': '#14110E',
      '--nav-menu-cta-hover': '#FFFFFF',
    },
  },

  // Przykład 2b · Biblioteka · żabot (green of the advocate's jabot, blue accents)
  p2b: {
    desktop: 'bar',
    mobile: 'bar',
    sub: KANCELARIA,
    vars: {
      ...biblioteka,
      '--nav-ink': '#F1F3F2',
      '--nav-muted': '#BCC4C1',
      '--nav-line': 'rgba(241, 243, 242, 0.7)',
      '--nav-rule': '1px solid rgba(241, 243, 242, 0.18)',
      '--nav-focus': '#7AA5F0',
      '--nav-underline': 'rgba(122, 165, 240, 0.75)',
      '--nav-cta-hover-bg': '#0F7543',
      '--nav-cta-hover-ink': '#F6F8F7',
      '--nav-menu-bg': '#0B0D0E',
      '--nav-menu-rule': 'rgba(241, 243, 242, 0.16)',
      '--nav-menu-cta-bg': '#0F7543',
      '--nav-menu-cta-ink': '#F6F8F7',
      '--nav-menu-cta-hover': '#0C6338',
    },
  },

  // Przykład 3 · Gabinet
  p3: {
    desktop: 'bar',
    mobile: 'bar',
    sub: KANCELARIA,
    vars: {
      '--nav-ink': '#1D1416',
      '--nav-muted': '#5E5357',
      '--nav-line': '#1D1416',
      '--nav-rule': 'none',
      '--nav-font': FONTS.schibsted,
      '--nav-font-display': FONTS.poltawski,
      '--nav-focus': '#6A1E28',
      '--nav-btn-bg': '#F4F1EC',
      '--nav-radius': '2px',
      '--nav-cta-ink': '#6A1E28',
      '--nav-cta-line': '#6A1E28',
      '--nav-cta-hover-bg': '#6A1E28',
      '--nav-cta-hover-ink': '#F4F1EC',
      '--nav-brand-font': FONTS.poltawski,
      '--nav-brand-weight': '600',
      '--nav-brand-track': '-0.005em',
      '--nav-brand-case': 'none',
      '--nav-brand-size': '27px',
      '--nav-brand-size-m': '23px',
      '--nav-menu-bg': '#F4F1EC',
      '--nav-menu-rule': 'rgba(29, 20, 22, 0.14)',
      '--nav-menu-link-weight': '500',
      '--nav-menu-cta-bg': '#6A1E28',
      '--nav-menu-cta-ink': '#F4F1EC',
      '--nav-menu-cta-hover': '#561720',
    },
  },

  // Przykład 4 · Temida
  p4: {
    desktop: 'split',
    mobile: 'centered',
    sub: 'Piaseczno',
    subCaps: true,
    vars: {
      '--nav-ink': '#1B1815',
      '--nav-muted': '#4A433D',
      '--nav-line': '#1B1815',
      '--nav-phone-line': 'rgba(27, 24, 21, 0.4)',
      '--nav-rule': '1px solid rgba(27, 24, 21, 0.3)',
      '--nav-font': FONTS.wix,
      '--nav-font-display': FONTS.newsreader,
      '--nav-focus': '#1B1815',
      '--nav-cta-hover-bg': '#1B1815',
      '--nav-cta-hover-ink': '#EAE5DE',
      '--nav-brand-font': FONTS.newsreader,
      '--nav-brand-weight': '400',
      '--nav-brand-track': '-0.01em',
      '--nav-brand-case': 'none',
      '--nav-brand-size': '29px',
      '--nav-brand-size-m': '24px',
      '--nav-menu-bg': '#E3DED7',
      '--nav-menu-rule': 'rgba(27, 24, 21, 0.2)',
      '--nav-menu-link-weight': '400',
      '--nav-menu-cta-bg': '#1B1815',
      '--nav-menu-cta-ink': '#EAE5DE',
      '--nav-menu-cta-hover': '#34302B',
    },
  },

  // Przykład 5 · Sygnet
  p5: {
    desktop: 'bar',
    mobile: 'bar',
    sub: KANCELARIA,
    vars: {
      '--nav-ink': '#F2F0EB',
      '--nav-muted': '#AEB6C0',
      '--nav-line': 'rgba(242, 240, 235, 0.65)',
      '--nav-rule': '1px solid rgba(242, 240, 235, 0.14)',
      '--nav-font': FONTS.host,
      '--nav-font-display': FONTS.notoDisplay,
      '--nav-focus': '#F2F0EB',
      '--nav-cta-hover-bg': 'transparent',
      '--nav-cta-hover-line': '#F2F0EB',
      '--nav-cta-hover-ink': '#F2F0EB',
      '--nav-brand-font': FONTS.host,
      '--nav-brand-weight': '600',
      '--nav-brand-track': '0.24em',
      '--nav-brand-case': 'uppercase',
      '--nav-brand-size': '12.5px',
      '--nav-brand-size-m': '12px',
      '--nav-sub-size-m': '12px',
      '--nav-menu-bg': '#0D1826',
      '--nav-menu-rule': 'rgba(242, 240, 235, 0.14)',
      '--nav-menu-link-weight': '400',
      '--nav-menu-cta-bg': '#F2F0EB',
      '--nav-menu-cta-ink': '#0D1826',
      '--nav-menu-cta-hover': '#FFFFFF',
    },
  },

  // Przykład 6 and 6b · Toga. The header lies across the white and the black half of the page. It is
  // written in white and blended with `difference` (Przyklad6.vue), so it turns black on white.
  p6: {
    desktop: 'halves',
    mobile: 'bar',
    sub: KANCELARIA,
    vars: {
      '--nav-ink': '#FFFFFF',
      '--nav-muted': '#B0B0B0',
      '--nav-line': '#FFFFFF',
      '--nav-rule': 'none',
      '--nav-font': FONTS.mona,
      '--nav-font-display': FONTS.mona,
      '--nav-focus': '#FFFFFF',
      '--nav-cta-hover-bg': '#FFFFFF',
      '--nav-cta-hover-ink': '#000000',
      '--nav-brand-font': FONTS.mona,
      '--nav-brand-weight': '600',
      '--nav-brand-track': '-0.02em',
      '--nav-brand-case': 'none',
      '--nav-brand-size': '21px',
      '--nav-brand-size-m': '19px',
      '--nav-menu-bg': '#000000',
      '--nav-menu-rule': 'rgba(255, 255, 255, 0.2)',
      '--nav-menu-link-weight': '600',
      '--nav-menu-cta-bg': '#1E7460',
      '--nav-menu-cta-ink': '#FFFFFF',
      '--nav-menu-cta-hover': '#185F4F',
    },
  },

  // Przykład 7 · Nitka
  p7: {
    desktop: 'bar',
    mobile: 'bar',
    sub: KANCELARIA,
    vars: {
      'font-variant-numeric': 'lining-nums', // Ysabeau's own digits hang below the line
      '--nav-ink': '#17332C',
      '--nav-muted': '#48625A',
      '--nav-line': 'rgba(23, 51, 44, 0.55)',
      '--nav-rule': 'none',
      '--nav-font': FONTS.ysabeau,
      '--nav-font-display': FONTS.ysabeau,
      '--nav-focus': '#17332C',
      '--nav-radius': '999px',
      '--nav-btn-radius': '50%',
      '--nav-cta-hover-bg': '#17332C',
      '--nav-cta-hover-ink': '#E3EBE6',
      '--nav-brand-font': FONTS.ysabeau,
      '--nav-brand-weight': '500',
      '--nav-brand-track': '0',
      '--nav-brand-case': 'none',
      '--nav-brand-size': '27px',
      '--nav-brand-size-m': '24px',
      '--nav-menu-bg': '#E3EBE6',
      '--nav-menu-rule': 'rgba(23, 51, 44, 0.2)',
      '--nav-menu-link-weight': '400',
      '--nav-menu-cta-bg': '#CF4526',
      '--nav-menu-cta-ink': '#FFFFFF',
      '--nav-menu-cta-hover': '#B23A1E',
    },
  },

  // Przykład 8 · Rozmowa
  p8: {
    desktop: 'bar',
    mobile: 'bar',
    sub: KANCELARIA,
    vars: {
      '--nav-ink': '#EEF1EC',
      '--nav-muted': '#C2CFD2',
      '--nav-line': 'rgba(238, 241, 236, 0.6)',
      '--nav-rule': 'none',
      '--nav-font': FONTS.commissioner,
      '--nav-font-display': FONTS.commissioner,
      '--nav-focus': '#F0B45C',
      '--nav-radius': '14px 14px 14px 0',
      '--nav-btn-radius': '14px',
      '--nav-cta-hover-bg': '#EEF1EC',
      '--nav-cta-hover-ink': '#14222A',
      '--nav-brand-font': FONTS.commissioner,
      '--nav-brand-weight': '600',
      '--nav-brand-track': '-0.01em',
      '--nav-brand-case': 'none',
      '--nav-brand-size': '22px',
      '--nav-brand-size-m': '20px',
      '--nav-menu-bg': '#2C4552',
      '--nav-menu-rule': 'rgba(238, 241, 236, 0.18)',
      '--nav-menu-link-weight': '500',
      '--nav-menu-cta-bg': '#F0B45C',
      '--nav-menu-cta-ink': '#14222A',
      '--nav-menu-cta-hover': '#F6C780',
    },
  },

  // Przykład 9 · Drobny druk
  p9: {
    desktop: 'bar',
    mobile: 'bar',
    sub: KANCELARIA,
    vars: {
      '--nav-ink': '#151113',
      '--nav-muted': '#5C4643',
      '--nav-line': '#151113',
      '--nav-rule': 'none',
      '--nav-font': FONTS.redaction,
      '--nav-font-display': FONTS.redaction,
      '--nav-focus': '#151113',
      '--nav-cta-hover-bg': '#151113',
      '--nav-cta-hover-ink': '#E9EE62',
      '--nav-brand-font': FONTS.redaction,
      '--nav-brand-weight': '700',
      '--nav-brand-track': '-0.01em',
      '--nav-brand-case': 'none',
      '--nav-brand-size': '24px',
      '--nav-brand-size-m': '22px',
      '--nav-menu-bg': '#EFD2CB',
      '--nav-menu-rule': 'rgba(21, 17, 19, 0.2)',
      '--nav-menu-link-weight': '400',
      '--nav-menu-cta-bg': '#E9EE62',
      '--nav-menu-cta-ink': '#151113',
      '--nav-menu-cta-hover': '#DFE54A',
    },
  },

  // Przykład 10 · Kalendarz. On Sundays and holidays the page behind the header is red; the page
  // then sets --p10-ink and the like. The menu panel, outside the page, keeps the plain colours.
  p10: {
    desktop: 'bar',
    mobile: 'bar',
    sub: KANCELARIA,
    vars: {
      '--nav-ink': 'var(--p10-ink, #17110D)',
      '--nav-muted': 'var(--p10-muted, #5B4628)',
      '--nav-line': 'var(--p10-ink, #17110D)',
      '--nav-rule': 'none',
      '--nav-font': FONTS.besley,
      '--nav-font-display': FONTS.besley,
      '--nav-focus': 'var(--p10-ink, #17110D)',
      '--nav-cta-hover-bg': 'var(--p10-ink, #17110D)',
      '--nav-cta-hover-ink': 'var(--p10-sheet, #F1D795)',
      '--nav-brand-font': FONTS.besley,
      '--nav-brand-weight': '700',
      '--nav-brand-track': '-0.02em',
      '--nav-brand-case': 'none',
      '--nav-brand-size': '22px',
      '--nav-brand-size-m': '20px',
      '--nav-menu-bg': '#F1D795',
      '--nav-menu-rule': 'rgba(23, 17, 13, 0.2)',
      '--nav-menu-link-weight': '600',
      '--nav-menu-cta-bg': '#B5261A',
      '--nav-menu-cta-ink': '#FFF3D6',
      '--nav-menu-cta-hover': '#961E14',
    },
  },

  // Przykład 11 · Słowo
  p11: {
    desktop: 'bar',
    mobile: 'bar',
    sub: KANCELARIA,
    vars: {
      'font-variant-numeric': 'lining-nums', // Literata's own digits hang below the line
      '--nav-ink': '#14163A',
      '--nav-muted': '#555770',
      '--nav-line': '#14163A',
      '--nav-rule': 'none',
      '--nav-font': FONTS.literata,
      '--nav-font-display': FONTS.literata,
      '--nav-focus': '#2B3FD0',
      '--nav-cta-hover-bg': '#14163A',
      '--nav-cta-hover-ink': '#F6F7F6',
      '--nav-brand-font': FONTS.literata,
      '--nav-brand-weight': '500',
      '--nav-brand-track': '-0.01em',
      '--nav-brand-case': 'none',
      '--nav-brand-size': '23px',
      '--nav-brand-size-m': '21px',
      '--nav-menu-bg': '#F6F7F6',
      '--nav-menu-rule': 'rgba(20, 22, 58, 0.18)',
      '--nav-menu-link-weight': '400',
      '--nav-menu-cta-bg': '#2B3FD0',
      '--nav-menu-cta-ink': '#FFFFFF',
      '--nav-menu-cta-hover': '#14163A',
    },
  },

  // Przykład 12 · Wyjście. The header stands in the dark room.
  p12: {
    desktop: 'bar',
    mobile: 'bar',
    sub: KANCELARIA,
    vars: {
      '--nav-ink': '#C6DFEC',
      '--nav-muted': '#A9BFCA',
      '--nav-line': '#C6DFEC',
      '--nav-rule': 'none',
      '--nav-font': FONTS.instrument,
      '--nav-font-display': FONTS.bagnard,
      '--nav-focus': '#DE6B2F',
      '--nav-cta-hover-bg': '#C6DFEC',
      '--nav-cta-hover-ink': '#2B1A12',
      '--nav-brand-font': FONTS.bagnard,
      '--nav-brand-weight': '400',
      '--nav-brand-track': '0',
      '--nav-brand-case': 'none',
      '--nav-brand-size': '25px',
      '--nav-brand-size-m': '22px',
      '--nav-menu-bg': '#2B1A12',
      '--nav-menu-rule': 'rgba(198, 223, 236, 0.22)',
      '--nav-menu-link-weight': '400',
      '--nav-menu-cta-bg': '#DE6B2F',
      '--nav-menu-cta-ink': '#2B1A12',
      '--nav-menu-cta-hover': '#C6DFEC',
    },
  },

  // Przykład 13 · Fortuna
  p13: {
    desktop: 'bar',
    mobile: 'bar',
    sub: KANCELARIA,
    vars: {
      'font-variant-numeric': 'lining-nums', // Bona Nova's own digits hang below the line
      '--nav-ink': '#2A1233',
      '--nav-muted': '#5D4866',
      '--nav-line': '#2A1233',
      '--nav-rule': 'none',
      '--nav-font': FONTS.bona,
      '--nav-font-display': FONTS.bona,
      '--nav-focus': '#2A1233',
      '--nav-cta-hover-bg': '#2A1233',
      '--nav-cta-hover-ink': '#EAE4EC',
      '--nav-brand-font': FONTS.bona,
      '--nav-brand-weight': '700',
      '--nav-brand-track': '-0.01em',
      '--nav-brand-case': 'none',
      '--nav-brand-size': '25px',
      '--nav-brand-size-m': '22px',
      '--nav-menu-bg': '#EAE4EC',
      '--nav-menu-rule': 'rgba(42, 18, 51, 0.2)',
      '--nav-menu-link-weight': '400',
      '--nav-menu-cta-bg': '#2A1233',
      '--nav-menu-cta-ink': '#EAE4EC',
      '--nav-menu-cta-hover': '#44214F',
    },
  },
};

/** Prop definition for `theme`, shared by the nav components. */
export const themeProp = {
  type: String,
  required: true,
  validator: (name) => Object.hasOwn(NAV_THEMES, name),
};
