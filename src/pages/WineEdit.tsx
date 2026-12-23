import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type { Pairing, Text, Wine } from '../data/types'
import { newId, useApp } from '../data/store'
import { Field } from '../ui'
import { pairingLabels } from './Wines'

const empty = (): Text => ({ en: '', da: '' })
const blank = (): Wine => ({ id: newId(), name: '', kind: 'white', price: 0, glass: '#e8d684', grape: '', say: '', dryness: 'unknown', pairings: [], pitch: empty(), taste: empty(), food: empty(), serve: empty(), grapeStory: empty(), ownerNote: empty(), checked: true })
type TextKey = 'pitch' | 'taste' | 'food' | 'serve' | 'grapeStory' | 'ownerNote'

export default function WineEdit() {
  const { id } = useParams(), nav = useNavigate()
  const { wines, saveWine, removeWine, tr, lang } = useApp()
  const old = wines.find(w => w.id === id)
  const [w, setW] = useState<Wine>(() => old ?? blank())
  if (id && !old) return <h1>{tr('That wine isn’t here any more', 'Vinen findes ikke længere')}</h1>
  const put = (p: Partial<Wine>) => setW({ ...w, ...p })
  const area = (k: TextKey, label: string, rows = 2, hint?: string) => <Field label={label} hint={hint}><textarea rows={rows} value={w[k][lang]} onChange={e => put({ [k]: { ...w[k], [lang]: e.target.value } })} /></Field>
  const labels = pairingLabels(tr)
  return (
    <form className="edit" onSubmit={e => { e.preventDefault(); saveWine({ ...w, name: w.name.trim() }); nav(`/wine/${w.id}`, { replace: true }) }}>
      <h1>{old ? tr('Edit wine', 'Redigér vin') : tr('Add a wine', 'Tilføj en vin')}</h1>
      <p className="muted">{tr('You are writing the English text. Tap DA at the top for the Danish.', 'Du skriver den danske tekst. Tryk på EN øverst for den engelske.')}</p>
      <Field label={tr('Name', 'Navn')}><input required value={w.name} onChange={e => put({ name: e.target.value })} /></Field>
      <div className="row">
        <Field label={tr('Type', 'Type')}><select value={w.kind} onChange={e => put({ kind: e.target.value as Wine['kind'] })}><option value="white">{tr('White', 'Hvid')}</option><option value="sparkling">{tr('Sparkling', 'Mousserende')}</option><option value="rose">{tr('Sparkling rosé', 'Mousserende rosé')}</option></select></Field>
        <Field label={tr('Price, DKK', 'Pris, DKK')}><input type="number" min="0" required value={w.price || ''} onChange={e => put({ price: Number(e.target.value) })} /></Field>
      </div>
      {area('ownerNote', tr('Your story about this wine', 'Din historie om vinen'), 6, tr('The things only you know. Staff see this as “From the owner”.', 'Det, som kun du ved. Personalet ser det som “Fra ejeren”.'))}
      {area('pitch', tr('Tell the guest (one or two sentences)', 'Sig til gæsten (en til to sætninger)'))}
      {area('taste', tr('Tastes of', 'Smager af'))}
      {area('food', tr('Goes with', 'Passer til'))}
      <fieldset><legend>{tr('Show it when the guest is having', 'Vis den, når gæsten skal have')}</legend><div className="chips">{(Object.keys(labels) as Pairing[]).map(p => <button type="button" key={p} aria-pressed={w.pairings.includes(p)} onClick={() => put({ pairings: w.pairings.includes(p) ? w.pairings.filter(x => x !== p) : [...w.pairings, p] })}>{labels[p]}</button>)}</div></fieldset>
      <div className="row">
        <Field label={tr('Sweetness', 'Sødme')}><select value={w.dryness} onChange={e => put({ dryness: e.target.value as Wine['dryness'] })}><option value="unknown">{tr('Not set', 'Ikke angivet')}</option><option value="dry">{tr('Dry', 'Tør')}</option><option value="offdry">{tr('Off-dry', 'Halvtør')}</option></select></Field>
        <Field label={tr('Colour in the glass', 'Farve i glasset')}><input type="color" value={w.glass} onChange={e => put({ glass: e.target.value })} /></Field>
      </div>
      <div className="row"><Field label={tr('Grape', 'Drue')}><input value={w.grape} onChange={e => put({ grape: e.target.value })} /></Field><Field label={tr('Say it like', 'Udtales')}><input value={w.say} onChange={e => put({ say: e.target.value })} /></Field></div>
      {area('serve', tr('Serve it', 'Servering'))}
      {area('grapeStory', tr('Good to know', 'Godt at vide'), 3)}
      <label className="check"><input type="checkbox" checked={w.checked} onChange={e => put({ checked: e.target.checked })} />{tr('I have checked this text', 'Jeg har tjekket teksten')}</label>
      <div className="actions"><button className="btn">{tr('Save wine', 'Gem vin')}</button><button type="button" className="btn quiet" onClick={() => nav(-1)}>{tr('Cancel', 'Annullér')}</button>
        {old && <button type="button" className="btn quiet danger" onClick={() => { if (confirm(tr(`Delete ${w.name}?`, `Slet ${w.name}?`))) { nav('/wine', { replace: true }); removeWine(w.id) } }}>{tr('Delete', 'Slet')}</button>}</div>
    </form>
  )
}
