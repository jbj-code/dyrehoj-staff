import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Pencil } from 'lucide-react'
import { useApp } from '../data/store'
import { Glass } from '../ui'
import { dryLabel } from './Wines'

export default function WineDetail() {
  const { id } = useParams()
  const { wines, isManager, saveWine, tr, tx } = useApp()
  const w = wines.find(x => x.id === id)
  const back = <Link className="back" to="/wine"><ArrowLeft size={18} />{tr('All wines', 'Alle vine')}</Link>
  if (!w) return <>{back}<h1>{tr('That wine isn’t here any more', 'Vinen findes ikke længere')}</h1></>
  const similar = wines.filter(x => x.id !== w.id && x.pairings.some(p => w.pairings.includes(p)))
    .sort((a, b) => b.pairings.filter(p => w.pairings.includes(p)).length - a.pairings.filter(p => w.pairings.includes(p)).length).slice(0, 3)
  const rows: [string, string][] = [
    [tr('Tastes of', 'Smager af'), tx(w.taste)], [tr('Goes with', 'Passer til'), tx(w.food)], [tr('Sweetness', 'Sødme'), dryLabel(w, tr)],
    [tr('Serve it', 'Servering'), tx(w.serve)], [tr('Grape', 'Drue'), w.grape], [tr('Say it like', 'Udtales'), w.say], [tr('Good to know', 'Godt at vide'), tx(w.grapeStory)],
  ]
  return (
    <article className="wine">
      {back}
      <header><div><h1>{w.name}</h1><p className="price">{w.price} DKK</p></div><Glass kind={w.kind} color={w.glass} size={104} /></header>
      {tx(w.pitch) && <section className="pitch"><h2>{tr('Tell the guest', 'Sig til gæsten')}</h2><p>{tx(w.pitch)}</p></section>}
      <dl className="facts">{rows.filter(r => r[1]).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      {tx(w.ownerNote) && <section className="note"><h2>{tr('From the owner', 'Fra ejeren')}</h2><p>{tx(w.ownerNote)}</p></section>}
      {!w.checked && <p className="draft">{tr('Draft text. The owner hasn’t checked it yet.', 'Udkast. Ejeren har ikke tjekket teksten endnu.')}</p>}
      {isManager && <div className="actions"><Link className="btn" to={`/wine/${w.id}/edit`}><Pencil size={17} />{tr('Edit', 'Redigér')}</Link>{!w.checked && <button className="btn outline" onClick={() => saveWine({ ...w, checked: true })}>{tr('Mark as checked', 'Markér som tjekket')}</button>}</div>}
      {similar.length > 0 && <section className="winelist"><h2>{tr('If they want something similar', 'Hvis de vil have noget lignende')}</h2>{similar.map(x => <Link key={x.id} to={`/wine/${x.id}`}><Glass kind={x.kind} color={x.glass} /><span><strong>{x.name}</strong><small>{tx(x.pitch)}</small></span><b>{x.price}</b></Link>)}</section>}
    </article>
  )
}
