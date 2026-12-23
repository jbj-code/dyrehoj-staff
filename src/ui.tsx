import { useEffect, useId, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import type { Kind } from './data/types'
import { useApp } from './data/store'

export function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null), id = useId(), { tr } = useApp()
  useEffect(() => { const d = ref.current!; if (!d.open) d.showModal(); return () => d.close() }, [])
  return (
    <dialog ref={ref} aria-labelledby={id} onCancel={e => { e.preventDefault(); onClose() }} onClick={e => { if (e.target === ref.current) onClose() }}>
      <div className="dialog-body">
        <header><h2 id={id}>{title}</h2><button type="button" className="icon-btn" onClick={onClose} aria-label={tr('Close', 'Luk')}><X size={20} /></button></header>
        {children}
      </div>
    </dialog>
  )
}

export const Field = ({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) => (
  <label className="field"><span>{label}</span>{children}{hint && <small>{hint}</small>}</label>
)

/** A small glass filled with the wine's own colour. Sparkling wines get a flute and bubbles. */
export function Glass({ kind, color, size = 44 }: { kind: Kind; color: string; size?: number }) {
  const flute = kind !== 'white', id = useId()
  const bowl = flute ? 'M16 4 L15 26 Q15 36 22 36 Q29 36 29 26 L28 4 Z' : 'M12 5 Q9 30 22 31 Q35 30 32 5 Z'
  return (
    <svg className="glass" width={size} height={size * 1.27} viewBox="0 0 44 56" aria-hidden="true">
      <clipPath id={id}><path d={bowl} /></clipPath>
      <rect x="0" y={flute ? 11 : 15} width="44" height="30" fill={color} clipPath={`url(#${id})`} />
      {flute && [[20, 30, 1], [24, 25, 1.2], [21, 20, .9], [23.5, 15, 1]].map(([x, y, r]) => <circle key={y} cx={x} cy={y} r={r} fill="#fff" />)}
      <path d={bowl} fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d={`M22 ${flute ? 36 : 31} V51 M14 52 H30`} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

export function LangSwitch() {
  const { lang, setLang } = useApp()
  return (
    <div className="lang" role="group" aria-label="Language / Sprog">
      <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
      <button aria-pressed={lang === 'da'} onClick={() => setLang('da')}>DA</button>
    </div>
  )
}
