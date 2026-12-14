import { useSearchParams } from 'react-router-dom'
import { ExternalLink, LifeBuoy, TriangleAlert } from 'lucide-react'
import { RESOURCES, CATEGORIES, type Category } from '../data/resources'
import { ResIcon } from '../components/Icons'
import { Callout, useTarget } from '../demo/Demo'
import { usePageTitle } from '../lib/usePageTitle'

export default function Resources() {
  usePageTitle('UW resources')
  const [sp, setSp] = useSearchParams()
  const raw = sp.get('cat')
  const cat: Category | 'All' = (CATEGORIES as string[]).includes(raw ?? '') ? (raw as Category) : 'All'
  const setCat = (c: Category | 'All') => setSp(c === 'All' ? {} : { cat: c }, { replace: true })
  const t1 = useTarget(1), t2 = useTarget(2)
  const list = RESOURCES.filter((r) => cat === 'All' || r.cat === cat)
  return (
    <div className="wrap section">
      <div className="page-head">
        <p className="eyebrow">Resources</p>
        <h1 className="display">UW Resources for Students</h1>
        <p className="lead">Help that many students do not know exists. Each card says what it is for, so you can pick without opening every site.</p>
      </div>
      <div className="note-box" style={{ marginBottom: 24 }}>
        <LifeBuoy size={20} aria-hidden="true" /><p><strong>Not sure which one to use?</strong> Start with the Nurse Advice Line.</p>
      </div>
      <div className="chips" role="group" aria-label="Filter resources">
        {(['All', ...CATEGORIES] as const).map((c) => <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <ul className="res-grid" aria-label="Resources">
        {list.map((r) => {
          const demo = r.id === 'nurse' ? t1 : r.id === 'interpreters' ? t2 : ''
          return (
            <li key={r.id} className={'card lift res' + demo}>
              {r.id === 'nurse' && <Callout sc={1} n={5} label="Finds the free nurse line" />}
              {r.id === 'interpreters' && <Callout sc={2} n={5} label="Finds free interpreters" />}
              <div className="top"><span className="tile"><ResIcon name={r.icon} /></span>{r.free && <span className="tag">Free</span>}</div>
              <div><h2>{r.title}</h2><p className="org">{r.org}</p></div>
              <p className="sum">{r.summary}</p>
              <a className="btn" href={r.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit link: ${r.title} (opens in a new tab)`}>Visit link <ExternalLink size={16} aria-hidden="true" /></a>
            </li>
          )
        })}
      </ul>
      <p className="emergency"><TriangleAlert size={20} aria-hidden="true" />In an emergency, call 911.</p>
    </div>
  )
}
