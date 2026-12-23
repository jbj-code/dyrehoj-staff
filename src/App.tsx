import { useEffect } from 'react'
import { NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { CalendarDays, ChartNoAxesColumn, Clock, House, LogOut, Users, Wine } from 'lucide-react'
import { useApp } from './data/store'
import { LangSwitch } from './ui'
import Home from './pages/Home'
import Schedule from './pages/Schedule'
import Hours from './pages/Hours'
import Wines from './pages/Wines'
import WineDetail from './pages/WineDetail'
import WineEdit from './pages/WineEdit'
import Team from './pages/Team'
import Reports from './pages/Reports'

function SignIn() {
  const { users, signIn, tr } = useApp()
  return (
    <main className="signin">
      <img src="logo.png" alt="Dyrehøj" width="220" />
      <h1>{tr('Who’s working?', 'Hvem er på arbejde?')}</h1>
      <ul>{users.filter(u => u.active).map(u => <li key={u.id}><button onClick={() => signIn(u.id)}><strong>{u.name}</strong><span>{u.job}</span></button></li>)}</ul>
      <p className="muted">{tr('Draft version with example people. Real logins come later.', 'Udkast med eksempelpersoner. Rigtige logins kommer senere.')}</p>
      <LangSwitch />
    </main>
  )
}

export default function App() {
  const { me, isManager, signOut, tr } = useApp()
  const { pathname } = useLocation()
  useEffect(() => { scrollTo(0, 0) }, [pathname])
  if (!me) return <SignIn />
  const links = [
    { to: '/', icon: House, label: tr('Home', 'Hjem') },
    { to: '/schedule', icon: CalendarDays, label: tr('Schedule', 'Vagtplan') },
    { to: '/hours', icon: Clock, label: tr('Hours', 'Timer') },
    { to: '/wine', icon: Wine, label: tr('Wine', 'Vin') },
    ...(isManager ? [{ to: '/team', icon: Users, label: 'Team' }, { to: '/reports', icon: ChartNoAxesColumn, label: tr('Reports', 'Rapporter') }] : []),
  ]
  return (
    <div className="shell">
      <header className="top">
        <img src="logo.png" alt="Dyrehøj" width="112" />
        <div className="top-end"><LangSwitch /><button className="icon-btn" onClick={signOut} aria-label={tr('Switch person', 'Skift person')} title={tr('Switch person', 'Skift person')}><LogOut size={19} /></button></div>
      </header>
      <nav aria-label={tr('Main', 'Hovedmenu')}>{links.map(({ to, icon: I, label }) => <NavLink key={to} to={to} end={to === '/'}><I size={21} strokeWidth={1.7} /><span>{label}</span></NavLink>)}</nav>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/hours" element={<Hours />} />
          <Route path="/wine" element={<Wines />} />
          {isManager && <Route path="/wine/new" element={<WineEdit />} />}
          {isManager && <Route path="/wine/:id/edit" element={<WineEdit />} />}
          <Route path="/wine/:id" element={<WineDetail />} />
          {isManager && <Route path="/team" element={<Team />} />}
          {isManager && <Route path="/reports" element={<Reports />} />}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}
