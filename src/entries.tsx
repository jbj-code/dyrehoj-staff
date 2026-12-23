import { useState } from 'react'
import type { Entry } from './data/types'
import { dur, fmt, hm, iso, minutes, span } from './data/dates'
import { newId, useApp, useNow } from './data/store'
import { mainTaskFor, taskError, TaskSplit, toSplit, toTasks, type Split } from './tasks'
import { Dialog, Field } from './ui'

const MAX = 16 * 60

/** Add or correct a time entry. */
export function EntryForm({ entry, onClose }: { entry?: Entry; onClose: () => void }) {
  const app = useApp()
  const { me, entries, saveEntry, removeEntry, tr, lang } = app
  const [date, setDate] = useState(entry ? iso(new Date(entry.start)) : iso(new Date()))
  const [start, setStart] = useState(entry ? hm(new Date(entry.start)) : '10:00')
  const [end, setEnd] = useState(entry?.end ? hm(new Date(entry.end)) : '')
  const [brk, setBrk] = useState(String(entry?.breakMin ?? 30))
  const [note, setNote] = useState(entry?.note ?? '')
  const [error, setError] = useState('')
  const userId = entry?.userId ?? me!.id
  const [split, setSplit] = useState<Split>(() => entry?.tasks.length ? toSplit(entry.tasks) : { main: mainTaskFor(app, userId), extra: [] })
  const times = date && start && end ? span(date, start, end) : null
  const total = times ? Math.round((+times[1] - +times[0]) / 6e4) - Number(brk) : null

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!times || total === null) return
    const [s, e] = times
    if (total <= 0) return setError(tr('The break is longer than the shift.', 'Pausen er længere end vagten.'))
    if (total + Number(brk) > MAX) return setError(tr('That is more than 16 hours. Check the times.', 'Det er mere end 16 timer. Tjek tiderne.'))
    if (+e > Date.now()) return setError(tr('The end time is in the future.', 'Sluttidspunktet ligger i fremtiden.'))
    if (entries.some(x => x.userId === userId && x.id !== entry?.id && +new Date(x.start) < +e && +(x.end ? new Date(x.end) : new Date()) > +s))
      return setError(tr('This overlaps with hours already registered.', 'Det overlapper med timer, der allerede er registreret.'))
    const bad = taskError(split, total, tr)
    if (bad) return setError(bad)
    saveEntry({ tasks: toTasks(split, total), id: entry?.id ?? newId(), userId, start: s.toISOString(), end: e.toISOString(), breakMin: Number(brk), note: note.trim(), status: 'pending' })
    onClose()
  }
  return (
    <Dialog title={entry ? tr('Correct hours', 'Ret timer') : tr('Add hours', 'Tilføj timer')} onClose={onClose}>
      <form onSubmit={submit}>
        <Field label={tr('Date', 'Dato')}><input type="date" required max={iso(new Date())} value={date} onChange={e => setDate(e.target.value)} /></Field>
        <div className="row">
          <Field label={tr('From', 'Fra')}><input type="time" required value={start} onChange={e => setStart(e.target.value)} /></Field>
          <Field label={tr('To', 'Til')}><input type="time" required value={end} onChange={e => setEnd(e.target.value)} /></Field>
        </div>
        <BreakPicker value={brk} onChange={setBrk} />
        <TaskSplit value={split} onChange={setSplit} total={total} />
        <Field label={tr('Note (optional)', 'Note (valgfri)')}><input value={note} maxLength={140} onChange={e => setNote(e.target.value)} /></Field>
        {total !== null && total > 0 && <p className="total">{tr('Total', 'I alt')} <strong>{dur(total, lang)}</strong></p>}
        {entry?.status === 'approved' && <p className="draft">{tr('If you save a change, these hours need approving again.', 'Hvis du gemmer en ændring, skal timerne godkendes igen.')}</p>}
        {error && <p className="error" role="alert">{error}</p>}
        <div className="actions">
          <button className="btn">{tr('Save hours', 'Gem timer')}</button>
          {entry && <button type="button" className="btn quiet danger" onClick={() => { if (confirm(tr('Delete these hours?', 'Slet disse timer?'))) { removeEntry(entry.id); onClose() } }}>{tr('Delete', 'Slet')}</button>}
        </div>
      </form>
    </Dialog>
  )
}

function BreakPicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const { tr } = useApp()
  const opts = [...new Set(['0', '15', '30', '45', '60', value])].sort((a, b) => +a - +b)
  return <Field label={tr('Break', 'Pause')}><select value={value} onChange={e => onChange(e.target.value)}>{opts.map(o => <option key={o} value={o}>{o === '0' ? tr('No break', 'Ingen pause') : `${o} min`}</option>)}</select></Field>
}

export function ClockCard() {
  const app = useApp()
  const { me, entries, saveEntry, tr, lang } = app
  const now = useNow()
  const [closing, setClosing] = useState(false)
  const [stop, setStop] = useState(now)
  const [split, setSplit] = useState<Split>({ main: '', extra: [] })
  const [error, setError] = useState('')
  const [brk, setBrk] = useState('30')
  const open = entries.find(e => e.userId === me!.id && !e.end)
  const gone = open ? minutes(open, now) : 0
  if (open && gone > MAX) return (
    <section className="clock on">
      <p>{tr('Did you forget to clock out?', 'Glemte du at stemple ud?')}</p>
      <p className="clock-time small">{fmt(new Date(open.start), lang, { weekday: 'long', hour: '2-digit', minute: '2-digit' })}</p>
      <button className="btn gold" onClick={() => setClosing(true)}>{tr('Set the end time', 'Angiv sluttidspunkt')}</button>
      {closing && <EntryForm entry={open} onClose={() => setClosing(false)} />}
    </section>
  )
  // The clock stops when "Clock out" is pressed, so choosing tasks doesn't add time
  const gross = open ? minutes({ ...open, end: stop.toISOString(), breakMin: 0 }) : 0
  const breakMin = Math.min(Number(brk), gross), total = gross - breakMin
  const finish = (ev: React.FormEvent) => {
    ev.preventDefault()
    const bad = taskError(split, total, tr)
    if (bad) return setError(bad)
    saveEntry({ ...open!, end: stop.toISOString(), breakMin, tasks: toTasks(split, total) })
    setClosing(false)
  }
  return (
    <section className={open ? 'clock on' : 'clock'}>
      <p>{open ? tr(`Working since ${hm(new Date(open.start))}`, `På arbejde siden ${hm(new Date(open.start))}`) : tr('You’re not clocked in', 'Du er ikke stemplet ind')}</p>
      <p className="clock-time">{open ? dur(gone, lang) : hm(now)}</p>
      {open
        ? <button className="btn gold" onClick={() => { setBrk(gone >= 240 ? '30' : '0'); setStop(new Date()); setSplit({ main: mainTaskFor(app, me!.id), extra: [] }); setError(''); setClosing(true) }}>{tr('Clock out', 'Stempl ud')}</button>
        : <button className="btn gold" onClick={() => saveEntry({ id: newId(), userId: me!.id, start: new Date().toISOString(), end: null, breakMin: 0, note: '', status: 'pending', tasks: [] })}>{tr('Clock in', 'Stempl ind')}</button>}
      {closing && open && (
        <Dialog title={tr('Clock out', 'Stempl ud')} onClose={() => setClosing(false)}>
          <form onSubmit={finish}>
            <p>{fmt(new Date(open.start), lang, { weekday: 'long' })}, {hm(new Date(open.start))}–{hm(stop)}</p>
            <BreakPicker value={brk} onChange={setBrk} />
            <TaskSplit value={split} onChange={setSplit} total={total} />
            {error && <p className="error" role="alert">{error}</p>}
            <div className="actions"><button className="btn">{tr('Clock out', 'Stempl ud')}</button></div>
          </form>
        </Dialog>
      )}
    </section>
  )
}
