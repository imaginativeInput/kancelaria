/*
  v-slide-in: a lawyer's row glides gently towards the middle as it scrolls into view.

    <article class="lawyer" v-slide-in>…</article>

  The row's photo and its text (name, role, description) wait a little way out towards the side
  they sit on, fully visible, and slide inwards once half of the row is on screen. Each part stays
  inside the screen the whole time:
  - text and framed photos start at most 40 px out (16 px on phones), and always at least 8 px
    from the edge of the screen (so on phones, with 20 px margins, they move 12 px);
  - a cut-out portrait with no room to move (on phones: the photos of Przykład 1, 2, 2b and 4 run
    to the edge of the screen, the arches of Przykład 3 nearly) keeps its place and the figure
    glides inside it (object-position), by less than the transparent margin at the sides of the
    photo, so no part of the figure is ever cut off.
  Each row moves once. Nothing moves for people who ask the system for reduced motion.
*/
import { MOBILE_BREAKPOINT } from '../composables/useIsMobile';

// The parts of a row. Text that holds other text (desktop .lawyer-txt holds the name) moves as one.
const MEDIA = '.lawyer-img, .lawyer-pic, .lawyer-row > img';
const TEXT = '.lawyer-txt, .lawyer-name, .lawyer-row > :not(.lawyer-pic, img)';

const SHIFT = 40; // px, desktop layout
const SHIFT_PHONE = 16; // px, phone layout
const EDGE = 8; // px always left between a part and the edge of the screen
// The portraits are cut-outs with transparent sides; the narrowest side, measured on the WebP files
// in src/assets/team, is 7.4% of the width (left of wiktoria.webp). A portrait with no room to
// move glides by less than that. Check this again when a portrait is replaced.
const CUTOUT_MARGIN = 0.07;
const DURATION = 1400; // ms
const EASE = 'cubic-bezier(0.33, 1, 0.68, 1)'; // ease-out: slows down softly into place
const TEXT_DELAY = 120; // ms, the text follows the photo

const pending = new Map(); // row element -> its parts, for rows that have not moved yet
const timers = new Map(); // row element -> clean-up timer of a row that is moving
let observer = null;
let layoutQueued = false;

function start() {
  observer = new IntersectionObserver(onIntersect, {
    rootMargin: '0px 0px -10% 0px', // the bottom tenth of the screen does not count
    threshold: [0, 0.25, 0.5, 0.75, 1],
  });
  window.addEventListener('resize', queueLayout, { passive: true });
  // Text widths change once the web fonts arrive.
  document.fonts?.ready.then(queueLayout);
}

function onIntersect(entries) {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const rootHeight = entry.rootBounds?.height ?? window.innerHeight;
    // Half of the row is in view (or, for a row taller than that, it fills half the screen).
    if (entry.intersectionRatio >= 0.5 || entry.intersectionRect.height >= rootHeight * 0.5) reveal(entry.target);
  }
}

function queueLayout() {
  if (layoutQueued) return;
  layoutQueued = true;
  requestAnimationFrame(() => {
    layoutQueued = false;
    pending.forEach((parts, row) => layout(row, parts));
  });
}

// Where the text of an element really is: the union of its lines, not its whole block.
function textBox(el) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let left = Infinity;
  let right = -Infinity;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.data.trim()) continue;
    range.selectNodeContents(node);
    for (const r of range.getClientRects()) {
      if (!r.width) continue;
      left = Math.min(left, r.left);
      right = Math.max(right, r.right);
    }
  }
  return left < right ? { left, width: right - left } : el.getBoundingClientRect();
}

function clear(el) {
  const s = el.style;
  s.transition = '';
  s.translate = '';
  s.objectFit = '';
  s.objectPosition = '';
}

// Decides for every part of a row which way it comes from and how far, and puts it there.
function layout(row, parts) {
  parts.forEach((p) => clear(p.el)); // measure where the parts really sit
  const vw = document.documentElement.clientWidth;
  const max = vw < MOBILE_BREAKPOINT ? SHIFT_PHONE : SHIFT;
  const rowBox = row.getBoundingClientRect();
  const middle = rowBox.left + rowBox.width / 2;
  const sideOf = (box) => {
    const offset = box.left + box.width / 2 - middle;
    return Math.abs(offset) < rowBox.width * 0.02 ? 0 : Math.sign(offset);
  };
  const boxes = parts.map((p) => p.el.getBoundingClientRect());
  const mediaSide = sideOf(boxes[parts.findIndex((p) => p.media)] ?? rowBox);

  parts.forEach((p, i) => {
    const box = boxes[i];
    // The side a part sits on, -1 left or 1 right; it comes in from there. Text in the middle
    // (a name across the whole row) takes the side opposite the photo.
    p.side = p.media ? mediaSide : sideOf(textBox(p.el)) || -mediaSide;
    // An outline (the arches of Przykład 3) is drawn outside the box and counts too.
    const css = getComputedStyle(p.el);
    const outline = css.outlineStyle === 'none' ? 0 : parseFloat(css.outlineWidth) + parseFloat(css.outlineOffset);
    const room = (p.side < 0 ? box.left : vw - box.right) - Math.max(0, outline);
    const movable = Math.max(0, Math.min(max, room - EDGE));
    if (!p.side) {
      p.mode = null;
    } else if (p.media && p.el.tagName === 'IMG' && movable < max / 2) {
      // a portrait (nearly) at the edge of the screen
      p.mode = 'inside';
      p.shift = Math.min(max, box.width * CUTOUT_MARGIN);
      p.fit = css.objectFit;
      p.position = css.objectPosition.split(' '); // [x, y], usually ['50%', '50%']
    } else {
      p.mode = 'move';
      p.shift = movable;
    }
  });

  for (const p of parts) {
    if (!p.mode || !p.shift) continue;
    const s = p.el.style;
    s.transition = 'none';
    if (p.mode === 'move') {
      s.translate = `${p.side * p.shift}px 0`;
    } else {
      // The box keeps the picture's proportions (height: auto), so "cover" draws it exactly as
      // "fill" does, but lets object-position move the figure inside the box.
      if (p.fit === 'fill') s.objectFit = 'cover';
      const [x, y] = p.position;
      s.objectPosition = `calc(${x} ${p.side < 0 ? '-' : '+'} ${p.shift}px) ${y}`;
    }
  }
}

function reveal(row) {
  const parts = pending.get(row);
  if (!parts) return;
  pending.delete(row);
  observer.unobserve(row);
  row.getBoundingClientRect(); // the starting positions are in place before anything moves
  for (const p of parts) {
    if (!p.mode || !p.shift) continue;
    const s = p.el.style;
    const delay = p.media ? 0 : TEXT_DELAY;
    if (p.mode === 'move') {
      s.transition = `translate ${DURATION}ms ${EASE} ${delay}ms`;
      s.translate = '0px 0';
    } else {
      s.transition = `object-position ${DURATION}ms ${EASE} ${delay}ms`;
      s.objectPosition = p.position.join(' ');
    }
  }
  timers.set(row, setTimeout(() => {
    timers.delete(row);
    parts.forEach((p) => clear(p.el));
  }, DURATION + TEXT_DELAY + 100));
}

export const vSlideIn = {
  mounted(row) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const found = [
      ...[...row.querySelectorAll(MEDIA)].map((el) => ({ el, media: true })),
      ...[...row.querySelectorAll(TEXT)].map((el) => ({ el, media: false })),
    ];
    const parts = found.filter((p, i) => !found.some((q, j) => j !== i && (q.el === p.el ? j < i : q.el.contains(p.el))));
    if (!parts.length) return;
    if (!observer) start();
    pending.set(row, parts);
    layout(row, parts);
    observer.observe(row);
  },
  unmounted(row) {
    const parts = pending.get(row);
    if (parts) {
      pending.delete(row);
      observer.unobserve(row);
    }
    clearTimeout(timers.get(row));
    timers.delete(row);
  },
};
