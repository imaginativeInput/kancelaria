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
| `/`            | List of the examples: 6–10 (incl. 6b) as posters, 1–5 (incl. 2b) as buttons |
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
| `/przyklad-9`  | H9 · Słowo                                      |
| `/przyklad-10` | H10 · Wyjście                                   |

Słowo and Wyjście were numbers 11 and 12 before; their old addresses now lead to the list. Commit
`8ae5a34` still has the three examples that were removed, under their old numbers 9, 10 and 13.

## Przykład 6 to 10

These five show Jakub Pyszyński as the only lawyer and speak in the first person. They keep text
short: a headline, then a line or two. Each uses three colours, in shares close to 60 / 30 / 10.

| | Idea | Colours | Font |
| --- | --- | --- | --- |
| 6 Toga | "Sprawa ma dwie strony": the page has a white and a black half and he stands on the line. The photos are black and white; only the żabot keeps its green, which also marks what can be pressed. | white, black, `#1E7460` | Mona Sans |
| 7 Nitka | "Po nitce do kłębka": one red thread runs from the full stop of the headline to the contact form, tangled at first, wound into a ball at the end. | `#E3EBE6`, `#17332C`, `#CF4526` | Ysabeau |
| 8 Rozmowa | "Słucham.": the page is a conversation, and he stays opposite the reader while the questions pass. | `#35505E`, `#EEF1EC`, `#F0B45C` (text on light: `#14222A`) | Commissioner |
| 9 Słowo | "Dałem słowo.": the slogan gathers from loose letters, and he stands where a form asks for a signature. Below, the oath he took, marked by hand, with notes on what it means for a client. | `#F6F7F6`, `#14163A`, `#2B3FD0` | Literata |
| 10 Wyjście | "Szukam wyjścia.": he stands in the doorway of a dark room, and the door behind him opens onto the sky. Outside are four doors that the law leaves ajar. | `#C6DFEC`, `#2B1A12`, `#DE6B2F` | Bagnard, Instrument Sans |

Przykład 6b is Przykład 6 with every photo in natural colours. `Przyklad6b.vue` only hands other
`photos` to `Przyklad6.vue`, so a change to the text or layout of 6 shows in both.

Texts are at the top of each view (`SENTENCE`, `RULES`, `STEPS`, `TALK`, `OATH`, `DOORS`, `ROOMS`) or in
its template.
Every page has the heading `<h1>Kancelaria Adwokacka Piaseczno</h1>`, for search engines; the
slogan above it is not a heading.

- **Contact form:** `src/components/contact/ContactForm.vue`, one form for all five. It is a
  preview: it checks the fields, sends nothing and says so. To go live, send the data in
  `submit()` and put a CAPTCHA above the button.
- **Thread:** `src/components/thread`. `ThreadLine.vue` draws one section's stretch from the real
  positions of the elements it passes, and again when the section changes size; `geometry.js` has
  the shapes. Each stretch must start where the one above ended, so when you move a section of
  Przykład 7, check the functions `heroThread` … `contactThread` in the view.
- **Ink:** `src/components/ink`, the loose letters, pen marks and painted edge of Przykład 9, and
  `MarkedLaw.vue`, the provisions in its blog.
- **Sun:** `src/components/sun`, the evening sky in the blog of Przykład 8. `evening.js` turns the
  days of a time limit into the height of the sun and the colour of the sky.
- **Doors:** `src/components/doors`, the opening door, the doors ajar and the rooms of Przykład 10.
  Its clouds are drawn by `scripts/chmury.py`.
- **Motion:** one movement each (the black half slides in, the thread is drawn, the disc rises, the
  letters gather, the door opens). With reduced motion switched on in the system, everything is in
  place at once.

### Law on the pages

Przykład 9 and 10 and the posts of the blog quote the law or sum it up. Before one of them goes
live, the advocate should confirm these lines, and they need another look whenever the law changes.

| Where | What | Text as of |
| --- | --- | --- |
| `OATH` in `Przyklad9.vue` | the oath, art. 5 of Prawo o adwokaturze, word for word | 19 Oct 2026 |
| "Po zatrzymaniu…" in `Przyklad9.vue` | art. 245 § 1 k.p.k. | not noted |
| `DOORS` in `Przyklad10.vue` | art. 367 § 1 and 505 k.p.c., art. 246 § 1 and 444 § 1 k.p.k., art. 1020 k.c. | Nov and Dec 2026 |
| `quote` in `src/components/blog/posts.js` | art. 480² § 2 pkt 1 k.p.c., art. 248 § 1 k.p.k., art. 1015 § 1 k.c., word for word | 9 Dec, 10 Dec and 3 Nov 2026 |

## Blog

Przykład 6 to 10 each have a blog: a list of posts, and each post on its own address. The menu of
these pages has the item "Blog"; on the blog the other items lead back to the main page.

| Path | Page | View |
| --- | --- | --- |
| `/przyklad-6/blog`, `/przyklad-6/blog/<slug>` | "Z drugiej strony": every post lies across the white and the black half | `Przyklad6Blog.vue` |
| `/przyklad-6b/blog`, `/przyklad-6b/blog/<slug>` | the blog of Przykład 6, with links back to 6b | `Przyklad6bBlog.vue` |
| `/przyklad-7/blog`, `/przyklad-7/blog/<slug>` | "Wątki": the thread ties a loop round each time limit and ends in the ball | `Przyklad7Blog.vue` |
| `/przyklad-8/blog`, `/przyklad-8/blog/<slug>` | "Odpowiadam.": a client asks and he answers with the time one has; the less of it, the lower the sun behind the answer | `Przyklad8Blog.vue` |
| `/przyklad-9/blog`, `/przyklad-9/blog/<slug>` | "Swoimi słowami.": the law in print with the time limit circled, and by pen in the margin what it means | `Przyklad9Blog.vue` |
| `/przyklad-10/blog`, `/przyklad-10/blog/<slug>` | "Od progu": every post is a door with the time one has written on it | `Przyklad10Blog.vue` |

The posts are in `src/components/blog/posts.js`, the same for all of them; a new one needs only a
new entry there. The comment at the top of the file lists what goes in it: `ask` and `term.days` are
for Przykład 8 and `quote` is for Przykład 9, the rest is for all. An address of a post that does not
exist leads to the list. **The three posts are samples.** Before a blog goes live, the advocate has to
check or replace them; `law` in each names the provisions to check against.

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

Przykład 6 to 10 use another cut-out of the same photo, with a softer edge, and
pictures made from it: the figure in colour, in black and white with a green żabot, and three
details (the watch also in colour, for 6b). The pages show the figure with a clean edge around
the head (`jakub-smooth.webp`, `jakub-noir-smooth.webp`). `jakub.webp` and `jakub-noir.webp` have
the edge as it was first cut; they are kept, but no page uses them. The source is
`src/assets/team/jakub.png`. After replacing it, or changing the green of Przykład 6, run:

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
Adwokatów" in 2 and 2b. Przykład 6 to 10 have the same sentence in the first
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
| Ślubowanie | `slubowanie` | 9 |
| Kancelaria | `kancelaria` | 1, 3, 4, 5, 6, 6b, 7, 9, 10 |
| Zespół | `zespol` | 1 to 5 |
| Wyjścia | `wyjscia` | 10 |
| Zasady | `zasady` | 6, 6b, 10 |
| Jak pracuję | `przebieg` | 7 |
| Adwokat | `adwokat` | 7 |
| Pytania | `pytania` | 8 |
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
