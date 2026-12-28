/*
  Days, holidays and deadlines for Przykład 10. A date is a Date at noon of that day, local time,
  so that the change to summer time never moves it to another day.

  How a deadline is counted (Kodeks cywilny, art. 111, 112 and 115; Kodeks postępowania karnego,
  art. 123 counts the same way):
    - the day of the event itself is not counted;
    - weeks end on the same day of the week, months on the same day of the month, or on the last
      day of a month that has no such day;
    - a deadline that ends on a Saturday, a Sunday or a public holiday moves to the next day that
      is none of these.
*/

const DAY = 24 * 60 * 60 * 1000;

const WEEKDAYS = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];
const WEEKDAYS_UNTIL = ['niedzieli', 'poniedziałku', 'wtorku', 'środy', 'czwartku', 'piątku', 'soboty']; // do …
const WEEKDAYS_ON = ['w niedzielę', 'w poniedziałek', 'we wtorek', 'w środę', 'w czwartek', 'w piątek', 'w sobotę'];
const MONTHS = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];
const MONTHS_OF = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];

export const day = (year, month, date) => new Date(year, month - 1, date, 12);
export const today = () => day(new Date().getFullYear(), new Date().getMonth() + 1, new Date().getDate());
export const addDays = (date, count) => day(date.getFullYear(), date.getMonth() + 1, date.getDate() + count);
export const daysBetween = (from, to) => Math.round((to - from) / DAY);

function addMonths(date, count) {
  const [year, month] = [date.getFullYear(), date.getMonth() + 1 + count];
  const last = day(year, month + 1, 0).getDate(); // day 0 of the next month
  return day(year, month, Math.min(date.getDate(), last));
}

/* ── Words ── */
export const weekday = (date) => WEEKDAYS[date.getDay()];
export const weekdayUntil = (date) => WEEKDAYS_UNTIL[date.getDay()];
export const weekdayOn = (date) => WEEKDAYS_ON[date.getDay()];
export const monthYear = (date) => `${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
export const dayMonth = (date) => `${date.getDate()}\u00a0${MONTHS_OF[date.getMonth()]}`;

/** The value of <input type="date">, and back. */
export const toInput = (date) => [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
export const fromInput = (value) => {
  const [, year, month, date] = /^(\d{4})-(\d\d)-(\d\d)$/.exec(value) ?? [];
  return year ? day(+year, +month, +date) : null;
};

/* ── Days off ── */
/** Easter Sunday (the Gregorian rule, "Meeus/Jones/Butcher"). */
export function easter(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const e = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - d - (c % 4)) % 7;
  const f = d + e - 7 * Math.floor((a + 11 * d + 22 * e) / 451) + 114;
  return day(year, Math.floor(f / 31), (f % 31) + 1);
}

// Ustawa z dnia 18 stycznia 1951 r. o dniach wolnych od pracy, art. 1 (24 December since 2025).
const FIXED = ['1-1', '1-6', '5-1', '5-3', '8-15', '11-1', '11-11', '12-24', '12-25', '12-26'];
const AFTER_EASTER = [0, 1, 49, 60]; // Easter Sunday and Monday, Pentecost, Corpus Christi

function isHoliday(date) {
  return FIXED.includes(`${date.getMonth() + 1}-${date.getDate()}`) || AFTER_EASTER.includes(daysBetween(easter(date.getFullYear()), date));
}
/** Printed in red in a paper calendar. */
export const isRedDay = (date) => date.getDay() === 0 || isHoliday(date);
/** Neither a deadline nor a working day falls on it. */
export const isDayOff = (date) => date.getDay() === 6 || isRedDay(date);

/* ── Counting ── */
/**
 * The last day of a term of { days }, { weeks } or { months } that began with an event on `from`:
 * `counted` as it falls, `date` after the move from a day off.
 */
export function deadline(from, { days = 0, weeks = 0, months = 0 }) {
  const counted = months ? addMonths(from, months) : addDays(from, days + 7 * weeks);
  let date = counted;
  while (isDayOff(date)) date = addDays(date, 1);
  return { counted, date };
}

/** The last day of `count` working days after `from`. */
export function addWorkingDays(from, count) {
  let date = from;
  for (let left = count; left > 0; ) {
    date = addDays(date, 1);
    if (!isDayOff(date)) left -= 1;
  }
  return date;
}
