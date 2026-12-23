import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Plus, Search } from 'lucide-react'
import type { Kind, Pairing, Wine } from '../data/types'
import { basics, place, questions, type QA } from '../data/learn'
import { useApp } from '../data/store'
import { Glass } from '../ui'

type App = ReturnType<typeof useApp>
export const pairingLabels = (tr: App['tr']): Record<Pairing, string> => ({
  aperitif: tr('Before dinner', 'Aperitif'), shellfish: tr('Shellfish', 'Skaldyr'), fish: tr('Fish', 'Fisk'), meat: tr('Light meat', 'Lyst kød'),
  cheese: tr('Cheese', 'Ost'), green: tr('Salad and vegetarian', 'Salat og vegetarisk'), spicy: tr('Spicy food', 'Krydret mad'),
})
export const dryLabel = (w: Wine, tr: App['tr']) => w.dryness === 'dry' ? tr('Dry', 'Tør') : w.dryness === 'offdry' ? tr('Off-dry, a little sweet', 'Halvtør, lidt sødme') : tr('Ask the owner', 'Spørg ejeren')

export default function Wines() {
  const { wines, isManager, tr, tx } = useApp()
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') ?? 'wines'
  const [q, setQ] = useState('')
  const [pair, setPair] = useState<Pairing | null>(null)
  const labels = pairingLabels(tr)
  const hit = wines.filter(w => (!pair || w.pairings.includes(pair)) && [w.name, w.grape, tx(w.taste), tx(w.food), tx(w.pitch)].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
  const groups: [Kind, string][] = [['white', tr('White', 'Hvid')], ['sparkling', tr('Sparkling', 'Mousserende')], ['rose', tr('Sparkling rosé', 'Mousserende rosé')]]
  const tabs = [['wines', tr('Wines', 'Vine')], ['questions', tr('Guest questions', 'Gæstespørgsmål')], ['basics', tr('Wine words', 'Vinord')], ['place', tr('The vineyard', 'Vingården')]]
  return (
    <>
      <h1>{tr('Wine guide', 'Vinguide')}</h1>
      <div className="tabs" role="group" aria-label={tr('Sections', 'Afsnit')}>{tabs.map(([k, l]) => <button key={k} aria-pressed={tab === k} onClick={() => setParams(k === 'wines' ? {} : { tab: k }, { replace: true })}>{l}</button>)}</div>
      {tab === 'questions' ? <QAList items={questions} /> : tab === 'basics' ? <QAList items={basics} /> : tab === 'place' ? <QAList items={place} /> : <>
        <label className="search"><Search size={19} /><input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={tr('Search name, grape or taste', 'Søg navn, drue eller smag')} aria-label={tr('Search wines', 'Søg i vine')} /></label>
        <p className="ask">{tr('What is the guest having?', 'Hvad skal gæsten have?')}</p>
        <div className="chips">{(Object.keys(labels) as Pairing[]).map(p => <button key={p} aria-pressed={pair === p} onClick={() => setPair(pair === p ? null : p)}>{labels[p]}</button>)}</div>
        {groups.map(([k, label]) => { const list = hit.filter(w => w.kind === k); return list.length > 0 && (
          <section key={k} className="winelist"><h2>{label}</h2>{list.map(w => (
            <Link key={w.id} to={`/wine/${w.id}`}><Glass kind={w.kind} color={w.glass} /><span><strong>{w.name}</strong><small>{tx(w.taste)}</small></span><b>{w.price}</b></Link>))}</section>) })}
        {hit.length === 0 && <p className="empty">{tr('No wines match. Try another word or clear the food choice.', 'Ingen vine matcher. Prøv et andet ord, eller fjern valget af mad.')}</p>}
        <p className="muted">{tr('Shop prices in DKK per bottle.', 'Butikspriser i DKK pr. flaske.')}</p>
        {isManager && <Link className="btn outline" to="/wine/new"><Plus size={18} />{tr('Add a wine', 'Tilføj en vin')}</Link>}
      </>}
    </>
  )
}
function QAList({ items }: { items: QA[] }) {
  const { tx } = useApp()
  return <dl className="qa">{items.map(i => <div key={i.q.en}><dt>{tx(i.q)}</dt><dd>{tx(i.a)}</dd></div>)}</dl>
}
