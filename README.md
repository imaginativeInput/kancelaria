# Przykłady — Kancelaria Adwokacka Jakub Pyszyński

Vue 3 + Vite app combining the five static design exports (H1–H5) into one site.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build
```

## Routes

| Path           | Page                                  |
| -------------- | ------------------------------------- |
| `/`            | Main page with buttons Przykład 1–5 (incl. 2b) |
| `/przyklad-1`  | H1 · Kolumnada                                  |
| `/przyklad-2`  | H2 · Biblioteka                                 |
| `/przyklad-2b` | H2b · Biblioteka (czerń, zieleń, niebieski)     |
| `/przyklad-3`  | H3 · Gabinet                                    |
| `/przyklad-4`  | H4 · Temida                                     |
| `/przyklad-5`  | H5 · Sygnet                                     |

## Responsiveness

Each `src/views/PrzykladN.vue` contains both the desktop (1440) and phone (390)
markup of its design. `useIsMobile()` (`src/composables/useIsMobile.js`) switches
between them with `v-if` at **768px**: below it the phone design is shown, above
it the desktop design (which keeps its own fluid rules for tablets and scales to
Full HD). The CSS of each variant is scoped under `.pN-d` / `.pN-m`, so the two
never conflict.

Fonts are self-hosted per example (`src/assets/hN/fonts`), images live in
`src/assets/hN`.

## Zespół Adwokatów

Every example, in both layouts, has a team section (`id="zespol"`, linked from the
"Zespół" menu item). It shows the group photo, then one block per lawyer, with
text and portrait on alternating sides. Each design puts its own backdrop behind
the photos in CSS. To change the names or descriptions, edit both the desktop
and the phone markup of every `PrzykladN.vue`.

The photos are transparent cut-outs shared by all examples. The pages load the
WebP files in `src/assets/team` (about 350 kB in total). They are made from PNG
originals, which are not part of the build: `src/assets/team/wiktoria.png` and
the others in `src/assets/h2`. The script cuts every portrait to the same 5:7
frame, keeping the top. After replacing an original, run:

```bash
python3 scripts/team-photos.py   # needs Pillow: python3 -m pip install Pillow
```

## Specjalizacje

The firm's fields of law are named in one sentence of its introduction, for
search engines: "Zajmujemy się prawem rodzinnym, karnym, cywilnym i spadkowym
oraz sprawami dotyczącymi nieruchomości." It is in the "Kancelaria" section of
Przykład 1, 3, 4 and 5, and at the start of "Zespół Adwokatów" in 2 and 2b.
There is no section, list or menu item for them, and no numbered lists
(01, 02… or I, II…) anywhere on the site.

All "Umów konsultację" buttons lead to the contact form (`#kontakt`).

## Navigation

All examples use one navigation, in `src/components/nav`:

| File | What it is |
| ---- | ---------- |
| `SiteNavDesktop.vue` | Header of the desktop layout. Below 1180px the menu items move behind a menu button. |
| `SiteNavMobile.vue` | Header of the phone layout: the brand and a menu button. |
| `NavBack.vue` | The "Wróć" button on a row above both headers, back to the main page with the list of examples. |
| `NavMenu.vue` | The menu panel both buttons open: a modal `<dialog>`, full screen on phones and a side panel on wider screens. |
| `NavBrand.vue`, `NavMenuButton.vue`, `NavIcon.vue` | Parts used by the above. |
| `content.js` | What the menu says: items, phone, e-mail, address, the "Umów konsultację" button, "Wróć". |
| `themes.js` | How it looks in each example: colours, fonts and layout as CSS custom properties (`--nav-*`). |

A page uses it like this:

```vue
<SiteNavDesktop theme="p1" :sections="NAV_SECTIONS" />  <!-- desktop markup -->
<SiteNavMobile theme="p1" :sections="NAV_SECTIONS" />   <!-- phone markup -->
```

- `theme` is a key of `NAV_THEMES` in `themes.js` (`p1`, `p2`, `p2b`, `p3`, `p4`, `p5`).
- `sections` lists the ids of the page's sections the menu should link to. A page
  gets a menu item only for a section it actually has.

| Item | Section id | Examples that have it |
| ---- | ---------- | --------------------- |
| Kancelaria | `kancelaria` | 1, 3, 4, 5 |
| Zespół | `zespol` | all |
| Kontakt | `kontakt` | all |

The menu panel closes on Escape, on a click outside it, and when a menu item is
chosen. While it is open, the page behind it cannot be scrolled.

To make a new look, add an entry to `NAV_THEMES`. The list of properties is at
the top of `themes.js`.

> The app uses HTML5 history routing (`/przyklad-1`). When hosting the `dist/`
> folder, configure the server to fall back to `index.html` for unknown paths.
# kancelaria adwokacka
