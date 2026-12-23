import { useState } from 'react'
import { Plus } from 'lucide-react'
import type { Entry, Task, User } from '../data/types'
import { dur, fmt, hm, minutes } from '../data/dates'
import { newId, useApp } from '../data/store'
import { EntryForm } from '../entries'
import { TaskLine } from '../tasks'
import { Dialog, Field } from '../ui'

export default function Team() {
  const { entries, users, tasks, taskName, saveEntry, nameOf, tr, lang, reset } = useApp()
  const [task, setTask] = useState<Task | 'new' | null>(null)
  const [edit, setEdit] = useState<Entry | null>(null)
  const [person, setPerson] = useState<User | 'new' | null>(null)
  const done = entries.filter(e => e.end)
  const pending = done.filter(e => e.status === 'pending').sort((a, b) => a.start.localeCompare(b.start))
  return (
    <>
      <h1>Team</h1>
      <section className="block"><div className="head"><h2>{tr('Hours to approve', 'Timer til godkendelse')}</h2>{pending.length > 1 && <button className="text-link" onClick={() => pending.forEach(e => saveEntry({ ...e, status: 'approved' }))}>{tr('Approve all', 'Godkend alle')} ({pending.length})</button>}</div>
        {pending.length === 0 && <p className="empty">{tr('All caught up.', 'Alt er godkendt.')}</p>}
        <ul className="list">{pending.map(e => <li key={e.id} className="split"><button onClick={() => setEdit(e)}><span><strong>{nameOf(e.userId)}</strong><small>{fmt(new Date(e.start), lang, { weekday: 'short', day: 'numeric', month: 'short' })}, {hm(new Date(e.start))}–{hm(new Date(e.end!))}{e.note && `. ${e.note}`}</small><TaskLine entry={e} /></span><strong>{dur(minutes(e), lang)}</strong></button><button className="btn small" onClick={() => saveEntry({ ...e, status: 'approved' })}>{tr('Approve', 'Godkend')}</button></li>)}</ul>
      </section>
      <section className="block"><h2>{tr('People', 'Personer')}</h2>
        <ul className="list">{users.map(u => <li key={u.id}><button onClick={() => setPerson(u)}><span><strong>{u.name}</strong><small>{u.job}</small></span><small>{!u.active ? tr('Not active', 'Ikke aktiv') : u.role === 'manager' ? tr('Manager', 'Leder') : ''}</small></button></li>)}</ul>
        <button className="btn outline" onClick={() => setPerson('new')}><Plus size={18} />{tr('Add person', 'Tilføj person')}</button>
      </section>
      <section className="block"><h2>{tr('Tasks', 'Opgaver')}</h2>
        <p className="muted">{tr('Staff choose from this list when they register hours.', 'Personalet vælger fra listen, når de registrerer timer.')}</p>
        <ul className="list">{[...tasks].sort((a, b) => Number(b.active) - Number(a.active)).map(t => <li key={t.id}><button onClick={() => setTask(t)}><strong>{taskName(t.id)}</strong><small>{!t.active && tr('Not in use', 'Ikke i brug')}</small></button></li>)}</ul>
        <button className="btn outline" onClick={() => setTask('new')}><Plus size={18} />{tr('Add task', 'Tilføj opgave')}</button>
      </section>
      <p className="muted">{tr('This draft saves everything on this device only.', 'Udkastet gemmer kun på denne enhed.')} <button className="text-link" onClick={() => { if (confirm(tr('Erase everything on this device and bring back the example data?', 'Slet alt på denne enhed og hent eksempeldata igen?'))) reset() }}>{tr('Start over with example data', 'Start forfra med eksempeldata')}</button></p>
      {edit && <EntryForm entry={edit} onClose={() => setEdit(null)} />}
      {task && <TaskForm task={task === 'new' ? undefined : task} onClose={() => setTask(null)} />}
      {person && <PersonForm user={person === 'new' ? undefined : person} onClose={() => setPerson(null)} />}
    </>
  )
}

function PersonForm({ user, onClose }: { user?: User; onClose: () => void }) {
  const { users, saveUser, tr } = useApp()
  const [u, setU] = useState<User>(user ?? { id: newId(), name: '', role: 'staff', job: '', active: true })
  const last = user?.role === 'manager' && user.active && users.filter(x => x.role === 'manager' && x.active).length === 1
  return (
    <Dialog title={user ? user.name : tr('Add person', 'Tilføj person')} onClose={onClose}>
      <form onSubmit={e => { e.preventDefault(); if (!u.name.trim()) return; saveUser({ ...u, name: u.name.trim(), job: u.job.trim() }); onClose() }}>
        <Field label={tr('Name', 'Navn')}><input required value={u.name} onChange={e => setU({ ...u, name: e.target.value })} /></Field>
        <Field label={tr('Job', 'Job')}><input value={u.job} onChange={e => setU({ ...u, job: e.target.value })} /></Field>
        <Field label={tr('Access', 'Adgang')} hint={last ? tr('There has to be at least one manager.', 'Der skal være mindst én leder.') : undefined}><select disabled={last} value={u.role} onChange={e => setU({ ...u, role: e.target.value as User['role'] })}><option value="staff">{tr('Staff', 'Medarbejder')}</option><option value="manager">{tr('Manager', 'Leder')}</option></select></Field>
        {user && !last && <label className="check"><input type="checkbox" checked={u.active} onChange={e => setU({ ...u, active: e.target.checked })} />{tr('Works here now', 'Arbejder her nu')}</label>}
        <div className="actions"><button className="btn">{tr('Save person', 'Gem person')}</button></div>
      </form>
    </Dialog>
  )
}

function TaskForm({ task, onClose }: { task?: Task; onClose: () => void }) {
  const { tasks, saveTask, tr } = useApp()
  const [t, setT] = useState<Task>(task ?? { id: newId(), name: { en: '', da: '' }, active: true })
  const [error, setError] = useState('')
  const last = !!task?.active && tasks.filter(x => x.active).length === 1
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const name = { en: t.name.en.trim(), da: t.name.da.trim() }
    if (!name.en && !name.da) return setError(tr('Give the task a name in at least one language.', 'Giv opgaven et navn på mindst ét sprog.'))
    const same = (a: string, b: string) => a !== '' && a.toLowerCase() === b.toLowerCase()
    if (tasks.some(x => x.id !== t.id && (same(name.en, x.name.en) || same(name.da, x.name.da)))) return setError(tr('That task is already on the list.', 'Opgaven er allerede på listen.'))
    saveTask({ ...t, name }); onClose()
  }
  return (
    <Dialog title={task ? tr('Change task', 'Ret opgave') : tr('Add task', 'Tilføj opgave')} onClose={onClose}>
      <form onSubmit={submit}>
        <Field label={tr('Name in Danish', 'Navn på dansk')}><input maxLength={40} value={t.name.da} onChange={e => setT({ ...t, name: { ...t.name, da: e.target.value } })} /></Field>
        <Field label={tr('Name in English', 'Navn på engelsk')}><input maxLength={40} value={t.name.en} onChange={e => setT({ ...t, name: { ...t.name, en: e.target.value } })} /></Field>
        {task && <label className="check"><input type="checkbox" disabled={last} checked={t.active} onChange={e => setT({ ...t, active: e.target.checked })} />{tr('Staff can choose this task', 'Personalet kan vælge opgaven')}</label>}
        {error && <p className="error" role="alert">{error}</p>}
        <div className="actions"><button className="btn">{tr('Save task', 'Gem opgave')}</button></div>
      </form>
    </Dialog>
  )
}
