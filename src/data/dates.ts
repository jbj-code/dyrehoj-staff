import type { Entry, Lang } from './types'
const p = (n: number) => String(n).padStart(2, '0')
export const iso = (d: Date) => `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
export const hm = (d: Date) => `${p(d.getHours())}:${p(d.getMinutes())}`
export const at = (date: string, time: string) => new Date(`${date}T${time}:00`)
export const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x }
export const monday = (d: Date) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); return addDays(x, -((x.getDay() + 6) % 7)) }
export const weekNo = (d: Date) => {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
  t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7))
  return Math.ceil(((+t - Date.UTC(t.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7)
}
export const loc = (l: Lang) => (l === 'da' ? 'da-DK' : 'en-GB')
export const fmt = (d: Date, l: Lang, o: Intl.DateTimeFormatOptions) => { const s = new Intl.DateTimeFormat(loc(l), o).format(d); return s[0].toUpperCase() + s.slice(1) }
/** Turns a date + two clock times into timestamps. An end before the start means the next day. */
export const span = (date: string, start: string, end: string) => {
  const s = at(date, start); let e = at(date, end)
  if (e <= s) e = at(iso(addDays(s, 1)), end)
  return [s, e] as const
}
export const minutes = (e: Pick<Entry, 'start' | 'end' | 'breakMin'>, now = new Date()) =>
  Math.max(0, Math.round((+(e.end ? new Date(e.end) : now) - +new Date(e.start)) / 6e4) - e.breakMin)
export const dur = (m: number, l: Lang) => `${Math.floor(m / 60)} ${l === 'da' ? 't' : 'h'} ${p(m % 60)} m`
