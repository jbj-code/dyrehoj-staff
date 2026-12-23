// The sums behind the reports, kept apart from the screens so they are easy to check.
import type { Entry } from './types'
import { iso, minutes } from './dates'

export interface PersonRow { userId: string; minutes: number; days: number; entries: Entry[] }
export interface TaskRow { taskId: string; minutes: number; people: { userId: string; minutes: number }[] }

export const between = (entries: Entry[], from: Date, to: Date) => entries.filter(e => e.end && +new Date(e.start) >= +from && +new Date(e.start) < +to)
export const sum = (entries: Entry[]) => entries.reduce((n, e) => n + minutes(e), 0)

export function byPerson(entries: Entry[]): PersonRow[] {
  return [...new Set(entries.map(e => e.userId))].map(userId => {
    const own = entries.filter(e => e.userId === userId).sort((a, b) => a.start.localeCompare(b.start))
    return { userId, minutes: sum(own), days: new Set(own.map(e => iso(new Date(e.start)))).size, entries: own }
  }).sort((a, b) => b.minutes - a.minutes)
}
/** Time without a task is kept under taskId '' so both reports always add up to the same total. */
export function byTask(entries: Entry[]): TaskRow[] {
  const all = new Map<string, Map<string, number>>()
  const add = (taskId: string, userId: string, m: number) => {
    if (m <= 0) return
    const row = all.get(taskId) ?? new Map<string, number>()
    row.set(userId, (row.get(userId) ?? 0) + m); all.set(taskId, row)
  }
  for (const e of entries) {
    e.tasks.forEach(t => add(t.taskId, e.userId, t.minutes))
    add('', e.userId, minutes(e) - e.tasks.reduce((n, t) => n + t.minutes, 0))
  }
  return [...all].map(([taskId, m]) => {
    const people = [...m].map(([userId, minutes]) => ({ userId, minutes })).sort((a, b) => b.minutes - a.minutes)
    return { taskId, people, minutes: people.reduce((n, p) => n + p.minutes, 0) }
  }).sort((a, b) => b.minutes - a.minutes)
}

export const hours = (m: number) => (m / 60).toFixed(2).replace('.', ',')
/** Semicolons, comma decimals and a BOM so Danish Excel opens it correctly. A leading ' stops cells being read as formulas. */
export function downloadCsv(name: string, rows: string[][]) {
  const cell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? "'" + v : v).replace(/"/g, '""')}"`
  const url = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.map(cell).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' }))
  Object.assign(document.createElement('a'), { href: url, download: `${name}.csv` }).click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
