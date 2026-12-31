# Przykłady — Kancelaria Adwokacka Jakub Pyszyński

Vue 3 + Vite app that shows several designs of the firm's main page side by side: five made from
static design exports (H1–H5) and five later ones, made here for the firm of one advocate (H6–H10).

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build
```

## Routes

| Path           | Page                                  |
| -------------- | ------------------------------------- |
| `/`            | List of the examples: 6–13 (incl. 6b) as posters, 1–5 (incl. 2b) as buttons |
| `/przyklad-1`  | H1 · Kolumnada                                  |
| `/przyklad-2`  | H2 · Biblioteka                                 |
| `/przyklad-2b` | H2b · Biblioteka (czerń, zieleń, niebieski)     |
| `/przyklad-3`  | H3 · Gabinet                                    |
| `/przyklad-4`  | H4 · Temida                                     |
| `/przyklad-5`  | H5 · Sygnet                                     |
| `/przyklad-6`  | H6 · Toga                                       |
| `/przyklad-6b` | H6b · Toga (zdjęcia w kolorze)                  |
| `/przyklad-7`  | H7 · Nitka                                      |
| `/przyklad-8`  | H8 · Rozmowa                                    |
| `/przyklad-9`  | H9 · Drobny druk                                |
| `/przyklad-10` | H10 · Kalendarz                                 |

## Przykład 6 to 10

These five show Jakub Pyszyński as the only lawyer and speak in the first person. They keep text
short: a headline, then a line or two. Each uses three colours, in shares close to 60 / 30 / 10.

| | Idea | Colours | Font |
| --- | --- | --- | --- |
| 6 Toga | "Sprawa ma dwie strony": the page has a white and a black half and he stands on the line. The photos are black and white; only the żabot keeps its green, which also marks what can be pressed. | white, black, `#1E7460` | Mona Sans |
| 7 Nitka | "Po nitce do kłębka": one red thread runs from the full stop of the headline to the contact form, tangled at first, wound into a ball at the end. | `#E3EBE6`, `#17332C`, `#CF4526` | Ysabeau |
| 8 Rozmowa | "Słucham.": the page is a conversation, and he stays opposite the reader while the questions pass. | `#35505E`, `#EEF1EC`, `#F0B45C` (text on light: `#14222A`) | Commissioner |
| 9 Drobny druk | "Czytam drobny druk.": the pinstripes of his robe are lines of the Civil Code. A magnifying glass follows the mouse or finger and rests on a marked phrase; below, three provisions stand next to their meaning in plain Polish. | `#EFD2CB`, `#151113`, `#E9EE62` | Redaction |
| 10 Kalendarz | "Prawo liczy dni.": he stands in front of a tear-off calendar that shows today. Pick the letter you got, and the sheets fall down to the last day of the deadline. On Sundays and holidays the sheet is red. | `#F1D795`, `#17110D`, `#B5261A` | Besley |

Przykład 6b is Przykład 6 with every photo in natural colours. `Przyklad6b.vue` only hands other
`photos` to `Przyklad6.vue`, so a change to the text or layout of 6 shows in both.

Texts are at the top of each view (`SENTENCE`, `RULES`, `STEPS`, `TALK`, `PLAIN`, `LETTERS`) or in its
template.
Every page has the heading `<h1>Kancelaria Adwokacka Piaseczno</h1>`, for search engines; the
slogan above it is not a heading.

- **Contact form:** `src/components/contact/ContactForm.vue`, one form for all five. It is a
  preview: it checks the fields, sends nothing and says so. To go live, send the data in
  `submit()` and put a CAPTCHA above the button.
- **Thread:** `src/components/thread`. `ThreadLine.vue` draws one section's stretch from the real
  positions of the elements it passes, and again when the section changes size; `geometry.js` has
  the shapes. Each stretch must start where the one above ended, so when you move a section of
  Przykład 7, check the functions `heroThread` … `contactThread` in the view.
- **Printed robe:** `src/components/print`. `PrintedRobe.vue` lays the text of `code.js` over the
  photo as graphics; the photo itself is not changed. `stripes.js` runs the lines along outlines
  measured on this photo, so a new photo needs new outlines. `MARKS` lists the marked phrases and
  where they lie.
- **Calendar:** `src/components/calendar`. `CalendarSheets.vue` shows a date and tears the sheets
  off; `dates.js` knows the days off and counts the deadlines. The same rules give the day by which
  he answers ("Ja też mam termin."). The calculator only works out a date: nothing is sent or saved.
- **Motion:** one movement each (the black half slides in, the thread is drawn, the disc rises, the
  headline gets sharp like a better and better copy, yesterday's sheet is torn off). With reduced
  motion switched on in the system, everything is in place at once.

### Law on the pages

Przykład 9 and 10 quote the law and count with it. The texts were compared with the unified texts
published by the Sejm. Before one of them goes live, the advocate should confirm the lines in plain
Polish and the deadlines, and they need another look whenever the codes change.

| Where | What | Text as of |
| --- | --- | --- |
| `print/code.js` | 29 articles of the Civil Code (k.c.), word for word | 3 Nov 2026 |
| `PLAIN` in `Przyklad9.vue` | art. 394 § 1 and 1015 § 2 k.c., art. 175 § 1 k.p.k. | 3 Nov and 10 Dec 2026 |
| `LETTERS` in `Przyklad10.vue` | payment order: art. 480² § 2 k.p.c.; penal order: art. 506 § 1 k.p.k.; inheritance: art. 1015 § 1 k.c. | 9 Dec, 10 Dec and 3 Nov 2026 |
| `calendar/dates.js` | how a deadline is counted: art. 111, 112, 115 k.c. and art. 123 k.p.k.; days off: act of 18 January 1951 | as above |
| "Najwyżej 48" in `Przyklad10.vue` | art. 41 (3) of the Constitution, art. 248 k.p.k. | as above |

For a payment order the page counts two weeks, the term in "postępowanie upominawcze"; in
"postępowanie nakazowe" it is a month, and the page says so.

## Blog

Przykład 6, 6b, 7 and 12 have a blog: a list of posts, and each post on its own address. The menu of
these pages has the item "Blog"; on the blog the other items lead back to the main page.

| Path | Page | View |
| --- | --- | --- |
| `/przyklad-6/blog`, `/przyklad-6/blog/<slug>` | "Z drugiej strony": every post lies across the white and the black half | `Przyklad6Blog.vue` |
| `/przyklad-6b/blog`, `/przyklad-6b/blog/<slug>` | the blog of Przykład 6, with links back to 6b | `Przyklad6bBlog.vue` |
| `/przyklad-7/blog`, `/przyklad-7/blog/<slug>` | "Wątki": the thread ties a loop round each time limit and ends in the ball | `Przyklad7Blog.vue` |
| `/przyklad-12/blog`, `/przyklad-12/blog/<slug>` | "Od progu": every post is a door with the time one has written on it | `Przyklad12Blog.vue` |

The posts are in `src/components/blog/posts.js`, the same for all of them; a new one needs only a
new entry there. An address of a post that does not exist leads to the list. **The three posts are
samples.** Before a blog goes live, the advocate has to check or replace them; `law` in each names
the provisions to check against.

To give another example a blog: add it to `BLOG_SITES` (`src/components/blog/sites.js`), pass
`:blog="SITE.blog"` to the navigation of its page, write its view and name it as `blog` in
`examples` (`src/router.js`).

## Responsiveness

Przykład 6 to 10 have one markup for all widths; only the header is switched. In 1 to 5,
each `src/views/PrzykladN.vue` contains both the desktop (1440) and phone (390)
markup of its design. `useIsMobile()` (`src/composables/useIsMobile.js`) switches
between them with `v-if` at **768px**: below it the phone design is shown, above
it the desktop design (which keeps its own fluid rules for tablets and scales to
Full HD). The CSS of each variant is scoped under `.pN-d` / `.pN-m`, so the two
never conflict.

Fonts are self-hosted per example (`src/assets/hN/fonts`), images live in
`src/assets/hN`.

## Zespół Adwokatów

Przykład 1 to 5, in both layouts, have a team section (`id="zespol"`, linked from the
"Zespół" menu item). It still shows the earlier team of three: the group photo, then
one block per lawyer, with text and portrait on alternating sides. Each design puts its own backdrop behind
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

Przykład 6 to 13 use another cut-out of the same photo, with a softer edge, and
pictures made from it: the figure in colour, in black and white with a green żabot, three
details (the watch also in colour, for 6b), a mask of the cloth of the robe, which keeps the
print of Przykład 9 off the collar, the żabot and the hands, and the tones for the engraving of
Przykład 13. The pages show the figure with a clean edge around the head (`jakub-smooth.webp`,
`jakub-noir-smooth.webp`). `jakub.webp` and `jakub-noir.webp` have the edge as it was first cut;
they are kept, but no page uses them. The source is `src/assets/team/jakub.png`. After replacing
it, or changing the green of Przykład 6, run:

```bash
python3 scripts/jakub-photos.py   # needs Pillow and numpy
```

On desktop, a lawyer's text sits against the middle of the row, on whichever
side it is, so the gap to the portrait stays the same in every row and does not
grow on wide screens (`.lawyer:not(.lawyer--flip) .lawyer-txt{justify-self:end}`
in each view).

Each lawyer's block has `v-slide-in` (`src/directives/slideIn.js`). As a block
scrolls into view, its portrait and text glide gently towards the middle: 40 px
on desktop, 12 px on phones. They are visible the whole time and never come from
beyond the edge of the screen. A portrait that touches the screen edge (phone
layouts of 1, 2, 2b, 4) or nearly does (the arches of 3) stays in place, and the
figure glides inside it instead. Each block moves once. Nothing moves when the
system asks for reduced motion. To remove the effect from a block, delete
`v-slide-in` from its `<article>`. The comment at the top of the file lists the
distances and timing.

## Specjalizacje

The firm's fields of law are named in one sentence of its introduction, for
search engines: "Zajmujemy się prawem karnym, cywilnym, spadkowym i rodzinnym
oraz sprawami dotyczącymi nieruchomości." Criminal law comes first, because it is
his main field; family law comes last and stays for search engines. The "Rodzaj
sprawy" list in the contact forms keeps the same order. The sentence is in the
"Kancelaria" section of Przykład 1, 3, 4 and 5, and at the start of "Zespół
Adwokatów" in 2 and 2b. Przykład 6 to 13 have the same sentence in the first
person ("Zajmuję się prawem…"). In 6 and 6b each field in it can be pressed, and one
line below says what it covers.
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
| `NavUp.vue` | The button in the bottom-right corner that scrolls one section up. It appears after half a screen of scrolling. |
| `NavMenu.vue` | The menu panel both buttons open: a modal `<dialog>`, full screen on phones and a side panel on wider screens. |
| `NavLink.vue` | A link that is a route of the app or an anchor on the page. |
| `NavBrand.vue`, `NavMenuButton.vue`, `NavIcon.vue` | Parts used by the above. |
| `content.js` | What the menu says: items, phone, e-mail, address, the "Umów konsultację" button, "Wróć". |
| `themes.js` | How it looks in each example: colours, fonts and layout as CSS custom properties (`--nav-*`). |

A page uses it like this:

```vue
<SiteNavDesktop theme="p1" :sections="NAV_SECTIONS" />  <!-- desktop markup -->
<SiteNavMobile theme="p1" :sections="NAV_SECTIONS" />   <!-- phone markup -->
```

`blog` (the address of the example's blog) adds the item "Blog" before "Kontakt". On the blog, `home`
(the address of the main page) makes the section items, the brand and "Umów konsultację" lead back.

- `theme` is a key of `NAV_THEMES` in `themes.js` (`p1`, `p2`, `p2b`, `p3` … `p10`).
- `sections` lists the ids of the page's sections the menu should link to. A page
  gets a menu item only for a section it actually has.

| Item | Section id | Examples that have it |
| ---- | ---------- | --------------------- |
| Kancelaria | `kancelaria` | 1, 3, 4, 5, 6, 6b, 7, 9, 10 |
| Zespół | `zespol` | 1 to 5 |
| Zasady | `zasady` | 6, 6b |
| Jak pracuję | `przebieg` | 7, 10 |
| Adwokat | `adwokat` | 7 |
| Pytania | `pytania` | 8 |
| Po polsku | `przeklad` | 9 |
| Mój drobny druk | `warunki` | 9 |
| Kontakt | `kontakt` | all |

The menu panel closes on Escape, on a click outside it, and when a menu item is
chosen. While it is open, the page behind it cannot be scrolled.

Links to sections of the page (menu items, "Umów konsultację") and the up button
glide there: `scroll-behavior: smooth` in `src/global.css`, which is turned off
when the system asks for reduced motion. A new page and back/forward still jump
at once (`scrollBehavior` in `src/router.js`).

The up button goes to the nearest start of a section above the top of the
screen. In the middle of a section, that is the start of that section; pressed
again, it is the start of the one before. Pressed in the first section, it goes
to the very top. On phones, each contact section has 48 px of extra space below
the form, so the button never covers "Wyślij zgłoszenie".

To make a new look, add an entry to `NAV_THEMES`. The list of properties is at
the top of `themes.js`.

> The app uses HTML5 history routing (`/przyklad-1`). When hosting the `dist/`
> folder, configure the server to fall back to `index.html` for unknown paths.
# kancelaria adwokacka
