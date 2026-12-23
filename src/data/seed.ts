import type { Data, Entry, Shift, TaskTime } from './types'
import { addDays, at, iso, monday } from './dates'
import { seedTasks } from './tasks'
import { seedWines } from './wines'

/** Made-up people and shifts so the draft has something to show. */
export function seed(): Data {
  const now = new Date()
  const mon = monday(now)
  const shifts: Shift[] = [], entries: Entry[] = []
  const plan: [string, number, string, string, string][] = [
    ['freja', 1, '09:30', '17:30', 'Shop'], ['emil', 2, '09:30', '17:30', 'Wine bar'], ['freja', 3, '09:30', '17:30', 'Shop'],
    ['sofie', 3, '11:00', '16:00', 'Tours'], ['emil', 4, '09:30', '17:30', 'Wine bar'], ['freja', 5, '09:30', '17:30', 'Shop'],
    ['emil', 5, '10:00', '17:30', 'Wine bar'], ['sofie', 5, '11:00', '16:00', 'Tours'], ['sofie', 6, '09:30', '17:30', 'Shop'],
    ...[1, 2, 3, 4, 5].map(d => ['mikkel', d, '07:30', '15:30', 'Vineyard'] as [string, number, string, string, string]),
    ...[1, 2, 4].map(d => ['karen', d, '08:00', '14:30', 'Vineyard'] as [string, number, string, string, string]),
  ]
  // What each example person does: the first task gets the time that is left over
  const work = (userId: string, day: number, total: number): TaskTime[] => {
    const split: Record<string, [string, string?, number?]> = {
      freja: ['shop', 'cleaning', 60], emil: ['winebar', 'cleaning', 45], sofie: ['tours'],
      mikkel: day % 2 ? ['pruning', 'maintenance', 120] : ['pruning'], karen: day === 2 ? ['pruning', 'winery', 180] : ['pruning'],
    }
    const [main, extra, m = 0] = split[userId]
    return extra ? [{ taskId: main, minutes: total - m }, { taskId: extra, minutes: m }] : [{ taskId: main, minutes: total }]
  }
  for (const w of [-3, -2, -1, 0, 1]) for (const [userId, day, start, end, area] of plan) {
    const date = iso(addDays(mon, w * 7 + day)), id = `${userId}-${date}`
    shifts.push({ id: `s-${id}`, userId, date, start, end, area })
    const total = (+at(date, end) - +at(date, start)) / 6e4 - 30
    if (date < iso(now)) entries.push({ tasks: work(userId, day, total), id: `e-${id}`, userId, start: at(date, start).toISOString(), end: at(date, end).toISOString(), breakMin: 30, note: '', status: w < 0 ? 'approved' : 'pending' })
  }
  return {
    users: [
      { id: 'owner', name: 'Owner', role: 'manager', job: 'Manager', active: true },
      { id: 'freja', name: 'Freja', role: 'staff', job: 'Shop', active: true },
      { id: 'emil', name: 'Emil', role: 'staff', job: 'Wine bar', active: true },
      { id: 'sofie', name: 'Sofie', role: 'staff', job: 'Tours', active: true },
      { id: 'mikkel', name: 'Mikkel', role: 'staff', job: 'Vineyard', active: true },
      { id: 'karen', name: 'Karen', role: 'staff', job: 'Vineyard', active: true },
    ],
    shifts, entries, wines: seedWines, tasks: seedTasks,
  }
}
