import { useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, Download } from 'lucide-react'
import type { Entry } from '../data/types'
import { dur, fmt, hm, iso, minutes } from '../data/dates'
import { between, byPerson, byTask, downloadCsv, hours, sum } from '../data/report'
import { useApp } from '../data/store'
import { EntryForm } from '../entries'
import { TaskLine } from '../tasks'

export default function Reports() {
  const { entries, nameOf, taskName, tr, lang } = useApp()
  const [unit, setUnit] = useState<'month' | 'year'>('month')
  const [day, setDay] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1) })
  const [view, setView] = useState<'people' | 'tasks'>('people')
  const [approvedOnly, setApprovedOnly] = useState(true)
  const [edit, setEdit] = useState<Entry | null>(null)
  const year = unit === 'year', y = day.getFullYear(), mo = day.getMonth()
  const from = year ? new Date(y, 0, 1) : day, to = year ? new Date(y + 1, 0, 1) : new Date(y, mo + 1, 1)
  const step = (n: number) => setDay(year ? new Date(y + n, mo, 1) : new Date(y, mo + n, 1))
  const all = between(entries, from, to)
  const list = approvedOnly ? all.filter(e => e.status === 'approved') : all
  const waiting = sum(all.filter(e => e.status === 'pending'))
  const total = sum(list), people = byPerson(list), tasks = byTask(list)
  const max = tasks[0]?.minutes ?? 1
  const file = year ? String(y) : iso(from).slice(0, 7)
  const head = { name: tr('Name', 'Navn'), hours: tr('Hours', 'Timer'), task: tr('Task', 'Opgave'), days: tr('Days worked', 'Arbejdsdage') }

  const csvTotals = () => {
    const months = year ? Array.from({ length: 12 }, (_, i) => new Date(y, i, 1)) : []
    downloadCsv(`dyrehoj-${tr('employees', 'medarbejdere')}-${file}`, [
      [head.name, head.days, head.hours, ...months.map(m => fmt(m, lang, { month: 'long' }))],
      ...people.map(p => [nameOf(p.userId), String(p.days), hours(p.minutes), ...months.map((m, i) => hours(sum(between(p.entries, m, new Date(y, i + 1, 1)))))]),
    ])
  }
  const csvDays = () => downloadCsv(`dyrehoj-${tr('days', 'dage')}-${file}`, [
    [head.name, tr('Date', 'Dato'), tr('From', 'Fra'), tr('To', 'Til'), tr('Break (min)', 'Pause (min)'), head.hours, tr('Tasks', 'Opgaver'), 'Note', 'Status'],
    ...people.flatMap(p => p.entries.map(e => [nameOf(e.userId), iso(new Date(e.start)), hm(new Date(e.start)), hm(new Date(e.end!)), String(e.breakMin), hours(minutes(e)),
      e.tasks.map(t => `${taskName(t.taskId)} ${hours(t.minutes)}`).join(' + ') || taskName(''), e.note, e.status === 'approved' ? tr('Approved', 'Godkendt') : tr('Waiting', 'Afventer')])),
  ])
  const csvTasks = () => downloadCsv(`dyrehoj-${tr('tasks', 'opgaver')}-${file}`, [
    [head.task, head.name, head.hours], ...tasks.flatMap(t => t.people.map(p => [taskName(t.taskId), nameOf(p.userId), hours(p.minutes)])),
  ])
  const count = (n: number) => `${n} ${tr(n === 1 ? 'person' : 'people', n === 1 ? 'person' : 'personer')}`

  return (
    <>
      <h1>{tr('Reports', 'Rapporter')}</h1>
      <div className="tabs" role="group" aria-label={tr('Report', 'Rapport')}>
        <button aria-pressed={view === 'people'} onClick={() => setView('people')}>{tr('Hours per employee', 'Timer pr. medarbejder')}</button>
        <button aria-pressed={view === 'tasks'} onClick={() => setView('tasks')}>{tr('Time per task', 'Tid pr. opgave')}</button>
      </div>
      <div className="weekbar">
        <button className="icon-btn" onClick={() => step(-1)} aria-label={tr('Previous', 'Forrige')}><ChevronLeft /></button>
        <h2>{year ? y : fmt(day, lang, { month: 'long', year: 'numeric' })}</h2>
        <button className="icon-btn" disabled={+to > Date.now()} onClick={() => step(1)} aria-label={tr('Next', 'Næste')}><ChevronRight /></button>
        <div className="lang push" role="group" aria-label={tr('Period', 'Periode')}>
          <button aria-pressed={!year} onClick={() => { setUnit('month'); if (+day > Date.now()) setDay(new Date(new Date().getFullYear(), new Date().getMonth(), 1)) }}>{tr('Month', 'Måned')}</button>
          <button aria-pressed={year} onClick={() => setUnit('year')}>{tr('Year', 'År')}</button>
        </div>
      </div>
      <p className="sumline"><strong>{dur(total, lang)}</strong><span>{view === 'people' ? count(people.length) : `${tasks.filter(t => t.taskId).length} ${tr('tasks', 'opgaver')}`}</span></p>
      <label className="check"><input type="checkbox" checked={approvedOnly} onChange={e => setApprovedOnly(e.target.checked)} />{tr('Only approved hours', 'Kun godkendte timer')}</label>
      {waiting > 0 && <p className="draft">{approvedOnly ? tr(`${dur(waiting, lang)} waiting for approval are not counted.`, `${dur(waiting, lang)} afventer godkendelse og er ikke talt med.`) : tr(`Includes ${dur(waiting, lang)} waiting for approval.`, `Inkluderer ${dur(waiting, lang)}, der afventer godkendelse.`)}</p>}
      {list.length === 0 && <p className="empty">{tr('No hours in this period.', 'Ingen timer i denne periode.')}</p>}

      <div className="report">
        {view === 'people' ? people.map(p => (
          <details key={p.userId}>
            <summary><span><strong>{nameOf(p.userId)}</strong><small>{p.days} {tr(p.days === 1 ? 'day' : 'days', p.days === 1 ? 'dag' : 'dage')}</small></span><b>{dur(p.minutes, lang)}</b><ChevronDown size={18} /></summary>
            <h3>{tr('By task', 'Fordelt på opgaver')}</h3>
            <ul>{byTask(p.entries).map(t => <li key={t.taskId}><span>{taskName(t.taskId)}</span><span>{dur(t.minutes, lang)}</span></li>)}</ul>
            <h3>{tr('By day', 'Dag for dag')}</h3>
            <ul>{p.entries.map(e => <li key={e.id}><button onClick={() => setEdit(e)}><span>{fmt(new Date(e.start), lang, { weekday: 'short', day: 'numeric', month: 'short' })}<TaskLine entry={e} /></span><span>{dur(minutes(e), lang)}</span></button></li>)}</ul>
          </details>
        )) : tasks.map(t => (
          <details key={t.taskId}>
            <summary><span><strong>{taskName(t.taskId)}</strong><small>{count(t.people.length)}, {Math.round(t.minutes / total * 100)}% {tr('of all hours', 'af alle timer')}</small></span><b>{dur(t.minutes, lang)}</b><ChevronDown size={18} /><i className="bar" style={{ width: `${t.minutes / max * 100}%` }} /></summary>
            <ul>{t.people.map(p => <li key={p.userId}><span>{nameOf(p.userId)}</span><span>{dur(p.minutes, lang)}</span></li>)}</ul>
          </details>
        ))}
      </div>
      {list.length > 0 && <div className="actions">{view === 'people' ? <>
        <button className="btn outline" onClick={csvTotals}><Download size={17} />{tr('Totals for Excel', 'Totaler til Excel')}</button>
        <button className="btn outline" onClick={csvDays}><Download size={17} />{tr('Every day for Excel', 'Alle dage til Excel')}</button>
      </> : <button className="btn outline" onClick={csvTasks}><Download size={17} />{tr('Task report for Excel', 'Opgaverapport til Excel')}</button>}</div>}
      {edit && <EntryForm entry={edit} onClose={() => setEdit(null)} />}
    </>
  )
}
