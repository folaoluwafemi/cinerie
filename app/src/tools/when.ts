/**
 * Turns what a person remembers ("September", "2019", "3 years ago", "March 3, 2024")
 * into a date range plus how precise it was. See context/features/watches-and-fuzzy-dates.md.
 */
export type Precision = 'day' | 'month' | 'year';
export type When = { from: string; to: string; precision: Precision };

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const iso = (y: number, m: number, d: number) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
const lastDay = (y: number, m: number) => new Date(Date.UTC(y, m + 1, 0)).getUTCDate();

const year = (y: number): When => ({ from: iso(y, 0, 1), to: iso(y, 11, 31), precision: 'year' });
const month = (y: number, m: number): When => ({ from: iso(y, m, 1), to: iso(y, m, lastDay(y, m)), precision: 'month' });
const day = (y: number, m: number, d: number): When => ({ from: iso(y, m, d), to: iso(y, m, d), precision: 'day' });

export function parseWhen(input: string, now = new Date()): When | null {
  const text = input.trim().toLowerCase().replace(/,/g, ' ').replace(/\s+/g, ' ');
  if (!text) return null;
  const thisYear = now.getFullYear();
  const thisMonth = now.getMonth();

  let m = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return day(+m[1], +m[2] - 1, +m[3]);

  m = text.match(/^(\d{4})$/);
  if (m) return +m[1] >= 1900 && +m[1] <= thisYear ? year(+m[1]) : null;

  if (text === 'today') return day(thisYear, thisMonth, now.getDate());
  if (text === 'this year') return year(thisYear);
  if (text === 'last year') return year(thisYear - 1);

  m = text.match(/^(?:about |around |roughly )?(\d+) (year|month)s? ago$/);
  if (m) {
    const n = +m[1];
    if (m[2] === 'year') return year(thisYear - n);
    const d = new Date(thisYear, thisMonth - n, 1);
    return month(d.getFullYear(), d.getMonth());
  }

  const monthIndex = (w: string) => MONTHS.indexOf(w.slice(0, 3));
  // "september", "sep 2023", "march 3 2024", "3 march 2024"
  m = text.match(/^([a-z]{3,9})(?: (\d{1,2}))?(?: (\d{4}))?$/) ?? null;
  if (m && monthIndex(m[1]) >= 0) {
    const mi = monthIndex(m[1]);
    const y = m[3] ? +m[3] : mi <= thisMonth ? thisYear : thisYear - 1; // no year: most recent past one
    return m[2] ? day(y, mi, +m[2]) : month(y, mi);
  }
  m = text.match(/^(\d{1,2}) ([a-z]{3,9})(?: (\d{4}))?$/);
  if (m && monthIndex(m[2]) >= 0) {
    const mi = monthIndex(m[2]);
    return day(m[3] ? +m[3] : mi <= thisMonth ? thisYear : thisYear - 1, mi, +m[1]);
  }
  return null;
}

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** Shows the date the way the person would say it, based on its precision. */
export function formatWhen(w: { from: string | null; precision: Precision | null }): string {
  if (!w.from) return 'Date unknown';
  const [y, mo, d] = w.from.slice(0, 10).split('-').map(Number);
  if (w.precision === 'year') return String(y);
  if (w.precision === 'month') return `${MONTH_NAMES[mo - 1]} ${y}`;
  return `${MONTH_NAMES[mo - 1]} ${d}, ${y}`;
}
