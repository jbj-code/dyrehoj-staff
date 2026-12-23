import { useState } from 'react'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import type { Entry } from '../data/types'
import { addDays, dur, fmt, hm, minutes, monday, weekNo } from '../data/dates'
import { useApp, useNow } from '../data/store'
import { ClockCard, EntryForm } from '../entries'
import { TaskLine } from '../tasks'

export default function Hours() {
  const { me, entries, tr, lang } = useApp()
  const now = useNow()
  const [week, setWeek] = useState(() => monday(new Date()))
  const [form, setForm] = useState<Entry | 'new' | null>(null)
  const end = addDays(week, 7)
  const list = entries.filter(e => e.userId === me!.id && +new Date(e.start) >= +week && +new Date(e.start) < +end).sort((a, b) => b.start.localeCompare(a.start))
  const total = list.reduce((n, e) => n + minutes(e, now), 0)
  return (
    <>
      <h1>{tr('Your hours', 'Dine timer')}</h1>
      <ClockCard />
      <div className="weekbar">
        <button className="icon-btn" onClick={() => setWeek(addDays(week, -7))} aria-label={tr('Previous week', 'Forrige uge')}><ChevronLeft /></button>
        <h2>{tr('Week', 'Uge')} {weekNo(week)}</h2>
        <button className="icon-btn" onClick={() => setWeek(end)} disabled={+end > +now} aria-label={tr('Next week', 'Næste uge')}><ChevronRight /></button>
        <strong className="push">{dur(total, lang)}</strong>
      </div>
      {list.length === 0 && <p className="empty">{tr('No hours this week. Clock in above, or add them by hand.', 'Ingen timer i denne uge. Stempl ind ovenfor, eller tilføj dem manuelt.')}</p>}
      <ul className="list">{list.map(e => (
        <li key={e.id}><button disabled={e.status === 'approved' || !e.end} onClick={() => setForm(e)}>
          <span><strong>{fmt(new Date(e.start), lang, { weekday: 'long', day: 'numeric', month: 'short' })}</strong>
            <small>{hm(new Date(e.start))}–{e.end ? hm(new Date(e.end)) : tr('now', 'nu')}{e.breakMin > 0 && `, ${e.breakMin} min ${tr('break', 'pause')}`}{e.note && `. ${e.note}`}</small>{e.end && <TaskLine entry={e} />}</span>
          <span className="end"><strong>{dur(minutes(e, now), lang)}</strong><small className={e.status}>{!e.end ? tr('Working', 'I gang') : e.status === 'approved' ? tr('Approved', 'Godkendt') : tr('Waiting', 'Afventer')}</small></span>
        </button></li>))}</ul>
      <button className="btn outline" onClick={() => setForm('new')}><Plus size={18} />{tr('Add hours by hand', 'Tilføj timer manuelt')}</button>
      {form && <EntryForm entry={form === 'new' ? undefined : form} onClose={() => setForm(null)} />}
    </>
  )
}
