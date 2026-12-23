import { useState } from 'react'
import { ChevronLeft, ChevronRight, Copy, Plus } from 'lucide-react'
import type { Shift } from '../data/types'
import { addDays, at, fmt, iso, monday, span, weekNo } from '../data/dates'
import { newId, useApp } from '../data/store'
import { Dialog, Field } from '../ui'

export default function Schedule() {
  const { me, isManager, shifts, users, saveShift, nameOf, tr, lang } = useApp()
  const [week, setWeek] = useState(() => monday(new Date()))
  const [mine, setMine] = useState(false)
  const [form, setForm] = useState<{ shift?: Shift; date: string } | null>(null)
  const days = Array.from({ length: 7 }, (_, i) => addDays(week, i))
  const inWeek = (start: Date) => shifts.filter(s => s.date >= iso(start) && s.date < iso(addDays(start, 7)))
  const here = inWeek(week)
  const active = new Set(users.filter(u => u.active).map(u => u.id))
  const prev = inWeek(addDays(week, -7)).filter(s => active.has(s.userId))
  const copy = () => prev.forEach(s => saveShift({ ...s, id: newId(), date: iso(addDays(at(s.date, '12:00'), 7)) }))
  return (
    <>
      <h1>{tr('Schedule', 'Vagtplan')}</h1>
      <div className="weekbar">
        <button className="icon-btn" onClick={() => setWeek(addDays(week, -7))} aria-label={tr('Previous week', 'Forrige uge')}><ChevronLeft /></button>
        <h2>{tr('Week', 'Uge')} {weekNo(week)}</h2>
        <button className="icon-btn" onClick={() => setWeek(addDays(week, 7))} aria-label={tr('Next week', 'Næste uge')}><ChevronRight /></button>
        {iso(week) !== iso(monday(new Date())) && <button className="text-link" onClick={() => setWeek(monday(new Date()))}>{tr('This week', 'Denne uge')}</button>}
        <label className="check push"><input type="checkbox" checked={mine} onChange={e => setMine(e.target.checked)} />{tr('Only mine', 'Kun mine')}</label>
      </div>
      {isManager && here.length === 0 && prev.length > 0 && <button className="btn outline" onClick={copy}><Copy size={17} />{tr('Copy last week’s shifts', 'Kopiér sidste uges vagter')}</button>}
      <div className="days">{days.map(d => {
        const date = iso(d), list = here.filter(s => s.date === date && (!mine || s.userId === me!.id)).sort((a, b) => a.start.localeCompare(b.start))
        return (
          <section key={date} className={date === iso(new Date()) ? 'day today' : 'day'}>
            <h3>{fmt(d, lang, { weekday: 'short' })}<span>{fmt(d, lang, { day: 'numeric', month: 'short' })}</span></h3>
            <div className="shifts">
              {list.map(s => {
                const body = <><strong>{nameOf(s.userId)}</strong><span>{s.start}–{s.end}</span>{s.area && <small>{s.area}</small>}</>
                const cls = s.userId === me!.id ? 'shift me' : 'shift'
                return isManager ? <button key={s.id} className={cls} onClick={() => setForm({ shift: s, date })}>{body}</button> : <div key={s.id} className={cls}>{body}</div>
              })}
              {list.length === 0 && <p className="muted">{d.getDay() === 1 ? tr('Shop closed', 'Butikken er lukket') : tr('No shifts', 'Ingen vagter')}</p>}
            </div>
            {isManager && <button className="icon-btn" onClick={() => setForm({ date })} aria-label={`${tr('Add shift', 'Tilføj vagt')} ${fmt(d, lang, { weekday: 'long' })}`}><Plus size={20} /></button>}
          </section>)
      })}</div>
      {form && <ShiftForm {...form} onClose={() => setForm(null)} />}
    </>
  )
}

function ShiftForm({ shift, date: d0, onClose }: { shift?: Shift; date: string; onClose: () => void }) {
  const { users, shifts, saveShift, removeShift, tr } = useApp()
  const people = users.filter(u => u.active || u.id === shift?.userId)
  const [s, setS] = useState<Shift>(shift ?? { id: newId(), userId: people.find(u => u.role === 'staff')?.id ?? people[0].id, date: d0, start: '09:30', end: '17:30', area: '' })
  const [error, setError] = useState('')
  const put = (k: keyof Shift) => (e: { target: { value: string } }) => setS({ ...s, [k]: e.target.value })
  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const [a, b] = span(s.date, s.start, s.end)
    if (s.start === s.end || +b - +a > 16 * 36e5) return setError(tr('Check the start and end time.', 'Tjek start- og sluttidspunkt.'))
    if (shifts.some(x => { if (x.id === s.id || x.userId !== s.userId) return false; const [c, e] = span(x.date, x.start, x.end); return +a < +e && +b > +c }))
      return setError(tr('This person already has a shift at that time.', 'Personen har allerede en vagt på det tidspunkt.'))
    saveShift({ ...s, area: s.area.trim() }); onClose()
  }
  return (
    <Dialog title={shift ? tr('Change shift', 'Ret vagt') : tr('Add shift', 'Tilføj vagt')} onClose={onClose}>
      <form onSubmit={submit}>
        <Field label={tr('Who', 'Hvem')}><select value={s.userId} onChange={put('userId')}>{people.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}</select></Field>
        <Field label={tr('Date', 'Dato')}><input type="date" required value={s.date} onChange={put('date')} /></Field>
        <div className="row"><Field label={tr('From', 'Fra')}><input type="time" required value={s.start} onChange={put('start')} /></Field><Field label={tr('To', 'Til')}><input type="time" required value={s.end} onChange={put('end')} /></Field></div>
        <Field label={tr('Where or what (optional)', 'Hvor eller hvad (valgfrit)')}><input value={s.area} maxLength={40} list="areas" onChange={put('area')} /></Field>
        <datalist id="areas">{[...new Set(shifts.map(x => x.area).filter(Boolean))].map(a => <option key={a} value={a} />)}</datalist>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="actions"><button className="btn">{tr('Save shift', 'Gem vagt')}</button>{shift && <button type="button" className="btn quiet danger" onClick={() => { if (confirm(tr('Delete this shift?', 'Slet denne vagt?'))) { removeShift(shift.id); onClose() } }}>{tr('Delete', 'Slet')}</button>}</div>
      </form>
    </Dialog>
  )
}
