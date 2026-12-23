import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { useApp, useNow } from '../data/store'
import { at, fmt, iso, span } from '../data/dates'
import { ClockCard } from '../entries'
import { Glass } from '../ui'

export default function Home() {
  const { me, shifts, entries, wines, isManager, tr, tx, lang } = useApp()
  const now = useNow()
  const next = shifts.filter(s => s.userId === me!.id && +span(s.date, s.start, s.end)[1] > +now).sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start))[0]
  const pending = entries.filter(e => e.end && e.status === 'pending').length
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5)
  const wine = wines.length ? wines[day % wines.length] : null
  const today = shifts.filter(s => s.date === iso(now)).length
  return (
    <>
      <h1>{tr('Hi', 'Hej')} {me!.name}</h1>
      <p className="muted lead">{fmt(now, lang, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      <ClockCard />
      <Link className="line-link" to="/schedule">
        <span><small>{tr('Your next shift', 'Din næste vagt')}</small>
          {next ? <strong>{fmt(at(next.date, next.start), lang, { weekday: 'long', day: 'numeric', month: 'short' })}, {next.start}–{next.end}</strong> : <strong>{tr('Nothing planned yet', 'Intet planlagt endnu')}</strong>}
          {next?.area && <em>{next.area}</em>}</span><ChevronRight size={20} />
      </Link>
      {isManager && <Link className="line-link" to="/team"><span><small>{tr('For you to approve', 'Til godkendelse')}</small><strong>{pending} {tr(pending === 1 ? 'time entry' : 'time entries', pending === 1 ? 'registrering' : 'registreringer')}</strong><em>{today} {tr('on shift today', 'på vagt i dag')}</em></span><ChevronRight size={20} /></Link>}
      {wine && <section className="daily">
        <Glass kind={wine.kind} color={wine.glass} size={76} />
        <div><p className="muted">{tr('Learn one wine today', 'Lær én vin i dag')}</p><h2>{wine.name}</h2><p>{tx(wine.pitch)}</p><Link className="text-link" to={`/wine/${wine.id}`}>{tr('Read about it', 'Læs om den')}</Link></div>
      </section>}
      <Install />
    </>
  )
}

type PromptEvent = Event & { prompt: () => Promise<void> }
let saved: PromptEvent | null = null
addEventListener('beforeinstallprompt', e => { e.preventDefault(); saved = e as PromptEvent; dispatchEvent(new Event('can-install')) })

function Install() {
  const { tr } = useApp()
  const [ev, setEv] = useState(saved)
  useEffect(() => { const h = () => setEv(saved); addEventListener('can-install', h); return () => removeEventListener('can-install', h) }, [])
  if (matchMedia('(display-mode: standalone)').matches) return null
  return (
    <details className="install"><summary>{tr('Put this app on your phone', 'Læg appen på din telefon')}</summary>
      {ev && <button className="btn" onClick={async () => { await ev.prompt(); saved = null; setEv(null) }}>{tr('Install', 'Installér')}</button>}
      <p><strong>iPhone:</strong> {tr('open this page in Safari, tap Share, then Add to Home Screen.', 'åbn siden i Safari, tryk på Del og derefter Føj til hjemmeskærm.')}</p>
      <p><strong>Android:</strong> {tr('open this page in Chrome, tap the ⋮ menu, then Add to Home screen or Install app.', 'åbn siden i Chrome, tryk på menuen ⋮ og derefter Føj til startskærm eller Installer app.')}</p>
    </details>
  )
}
