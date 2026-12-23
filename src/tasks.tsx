import { Plus, X } from 'lucide-react'
import type { Entry, TaskTime } from './data/types'
import { dur } from './data/dates'
import { useApp } from './data/store'
import { Field } from './ui'

/** The main task always gets the time that is left, so the tasks add up to the day's hours by themselves. */
export interface Split { main: string; extra: { taskId: string; h: string; m: string }[] }
type App = ReturnType<typeof useApp>
const mins = (x: Split['extra'][number]) => Number(x.h || 0) * 60 + Number(x.m)
const rest = (s: Split, total: number) => total - s.extra.reduce((n, x) => n + mins(x), 0)

export const toSplit = ([first, ...more]: TaskTime[]): Split => ({ main: first.taskId, extra: more.map(x => ({ taskId: x.taskId, h: String(Math.floor(x.minutes / 60)), m: String(x.minutes % 60) })) })
export const toTasks = (s: Split, total: number): TaskTime[] => [{ taskId: s.main, minutes: rest(s, total) }, ...s.extra.map(x => ({ taskId: x.taskId, minutes: mins(x) }))]
export const taskError = (s: Split, total: number, tr: App['tr']) => {
  const ids = [s.main, ...s.extra.map(x => x.taskId)]
  if (ids.some(i => !i)) return tr('Choose a task on every line.', 'Vælg en opgave på hver linje.')
  if (new Set(ids).size < ids.length) return tr('The same task is there twice.', 'Den samme opgave står der to gange.')
  if (s.extra.some(x => mins(x) <= 0)) return tr('Enter how long you spent on each extra task.', 'Angiv, hvor lang tid du brugte på hver ekstra opgave.')
  if (s.extra.length && rest(s, total) <= 0) return tr('The extra tasks take up more time than you worked.', 'De ekstra opgaver fylder mere tid, end du har arbejdet.')
  return ''
}
/** Suggest what this person did last time, since many do the same work for weeks. */
export const mainTaskFor = ({ entries, tasks }: App, userId: string) => {
  const last = entries.filter(e => e.userId === userId && e.tasks.length).sort((a, b) => b.start.localeCompare(a.start))[0]?.tasks[0].taskId
  return tasks.some(t => t.id === last && t.active) ? last! : ''
}

export function TaskSplit({ value, onChange, total }: { value: Split; onChange: (s: Split) => void; total: number | null }) {
  const { tasks, taskName, tr, lang } = useApp()
  const used = [value.main, ...value.extra.map(x => x.taskId)]
  const options = (own: string) => <>
    <option value="" disabled>{tr('Choose a task', 'Vælg en opgave')}</option>
    {tasks.filter(t => t.id === own || (t.active && !used.includes(t.id))).map(t => <option key={t.id} value={t.id}>{taskName(t.id)}</option>)}
  </>
  const put = (i: number, p: Partial<Split['extra'][number]>) => onChange({ ...value, extra: value.extra.map((x, n) => (n === i ? { ...x, ...p } : x)) })
  const left = total === null ? null : rest(value, total)
  return (
    <div className="tasks">
      <Field label={tr('What did you work on?', 'Hvad arbejdede du med?')}><select required value={value.main} onChange={e => onChange({ ...value, main: e.target.value })}>{options(value.main)}</select></Field>
      {value.extra.length > 0 && left !== null && <p className="muted">{left > 0 ? `${dur(left, lang)} ${tr('left for this task', 'tilbage til denne opgave')}` : tr('No time left for this task', 'Ingen tid tilbage til denne opgave')}</p>}
      {value.extra.map((x, i) => (
        <fieldset key={i} className="extra">
          <legend>{tr('Also worked on', 'Arbejdede også med')}</legend>
          <select required aria-label={tr('Task', 'Opgave')} value={x.taskId} onChange={e => put(i, { taskId: e.target.value })}>{options(x.taskId)}</select>
          <label><input type="number" inputMode="numeric" min="0" max="16" step="1" placeholder="0" value={x.h} onChange={e => put(i, { h: e.target.value })} />{tr('hours', 'timer')}</label>
          <label><select value={x.m} onChange={e => put(i, { m: e.target.value })}>{[...new Set(['0', '15', '30', '45', x.m])].sort((a, b) => +a - +b).map(m => <option key={m}>{m}</option>)}</select>min</label>
          <button type="button" className="icon-btn" aria-label={tr('Remove this task', 'Fjern opgaven')} onClick={() => onChange({ ...value, extra: value.extra.filter((_, n) => n !== i) })}><X size={18} /></button>
        </fieldset>
      ))}
      <button type="button" className="text-link add" onClick={() => onChange({ ...value, extra: [...value.extra, { taskId: '', h: '', m: '0' }] })}><Plus size={16} />{tr('Add another task', 'Tilføj en opgave mere')}</button>
    </div>
  )
}

export function TaskLine({ entry }: { entry: Entry }) {
  const { taskName, lang } = useApp()
  return <small className="taskline">{entry.tasks.length === 0 ? taskName('') : entry.tasks.length === 1 ? taskName(entry.tasks[0].taskId) : entry.tasks.map(t => `${taskName(t.taskId)} ${dur(t.minutes, lang)}`).join(', ')}</small>
}
