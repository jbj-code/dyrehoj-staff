// All data goes through this file. Today it is saved in the browser (localStorage).
// When Supabase is connected, this is the file that changes; the pages can stay as they are.
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Data, Entry, Lang, Shift, Task, Text, User, Wine } from './types'
import { seed } from './seed'
import { seedTasks } from './tasks'

const KEY = 'dyrehoj-data-v1', ME = 'dyrehoj-me', LANG = 'dyrehoj-lang'
const get = (k: string) => { try { return localStorage.getItem(k) } catch { return null } }
const set = (k: string, v: string | null) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v) } catch { /* storage blocked: keep working in memory */ } }
const parse = (s: string | null): Data | null => { try { const d = s && JSON.parse(s); return d && d.users && d.shifts && d.entries && d.wines ? { ...d, tasks: d.tasks ?? seedTasks, entries: d.entries.map((e: Entry) => ({ ...e, tasks: e.tasks ?? [] })) } : null } catch { return null } }
export const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`

const upsert = <T extends { id: string }>(list: T[], item: T) => list.some(x => x.id === item.id) ? list.map(x => (x.id === item.id ? item : x)) : [...list, item]

function useStore() {
  const [data, setData] = useState<Data>(() => parse(get(KEY)) ?? seed())
  const [meId, setMeId] = useState(() => get(ME))
  const [lang, setLang] = useState<Lang>(() => (get(LANG) as Lang) || (navigator.language.startsWith('da') ? 'da' : 'en'))

  useEffect(() => set(KEY, JSON.stringify(data)), [data])
  useEffect(() => set(ME, meId), [meId])
  useEffect(() => { set(LANG, lang); document.documentElement.lang = lang }, [lang])
  useEffect(() => {
    const h = (e: StorageEvent) => { if (e.key === KEY) { const d = parse(e.newValue); if (d) setData(d) } }
    addEventListener('storage', h); return () => removeEventListener('storage', h)
  }, [])

  const actions = useMemo(() => {
    const save = <K extends keyof Data>(k: K) => (item: Data[K][number]) => setData(d => ({ ...d, [k]: upsert(d[k] as { id: string }[], item) }))
    const remove = (k: keyof Data) => (id: string) => setData(d => ({ ...d, [k]: (d[k] as { id: string }[]).filter(x => x.id !== id) }))
    return {
      saveUser: save('users') as (u: User) => void,
      saveShift: save('shifts') as (s: Shift) => void, removeShift: remove('shifts'),
      saveEntry: save('entries') as (e: Entry) => void, removeEntry: remove('entries'),
      saveWine: save('wines') as (w: Wine) => void, removeWine: remove('wines'),
      saveTask: save('tasks') as (t: Task) => void,
      reset: () => setData(seed()),
    }
  }, [])

  const me = data.users.find(u => u.id === meId && u.active) ?? null
  return {
    ...data, ...actions, me, isManager: me?.role === 'manager', signIn: setMeId, signOut: () => setMeId(null), lang, setLang,
    tr: (en: string, da: string) => (lang === 'da' ? da : en),
    tx: (t: Text) => t[lang] || t.en || t.da,
    taskName: (id: string) => { const t = data.tasks.find(x => x.id === id)?.name; return t ? t[lang] || t.en || t.da : lang === 'da' ? 'Ingen opgave angivet' : 'No task given' },
    nameOf: (id: string) => data.users.find(u => u.id === id)?.name ?? '?',
  }
}
const Ctx = createContext<ReturnType<typeof useStore> | null>(null)
export const AppProvider = ({ children }: { children: ReactNode }) => <Ctx.Provider value={useStore()}>{children}</Ctx.Provider>
export const useApp = () => { const c = useContext(Ctx); if (!c) throw new Error('useApp outside AppProvider'); return c }
export const useNow = () => { const [n, s] = useState(() => new Date()); useEffect(() => { const t = setInterval(() => s(new Date()), 15000); return () => clearInterval(t) }, []); return n }
