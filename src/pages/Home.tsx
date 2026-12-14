import { Link } from 'react-router-dom'
import { Footprints, BookOpen, ClipboardCheck, HeartHandshake, ArrowRight, LockKeyhole, Languages, LayoutGrid } from 'lucide-react'
import { SearchBar } from '../components/SearchBar'
import { Callout, useTarget } from '../demo/Demo'
import { usePageTitle } from '../lib/usePageTitle'

const CARDS = [
  { to: '/guides', icon: Footprints, t: 'Step by Step Guides', d: 'Request records and use MyChart', cls: 'g' },
  { to: '/glossary', icon: BookOpen, t: 'Medical Terms A to Z', d: 'Plain English definitions', cls: 'm' },
  { to: '/checklist', icon: ClipboardCheck, t: 'Document Checklist', d: 'Transfer and international students', cls: 'c' },
]
const HELPS = [
  { icon: LockKeyhole, t: 'No login', d: 'No account, no download, nothing saved on our side. Use it and go.' },
  { icon: Languages, t: 'Plain English', d: 'Short words and short sentences. We explain terms. We do not diagnose.' },
  { icon: LayoutGrid, t: 'Everything in one place', d: 'Guides, a glossary, a checklist and UW help, so you stop searching many sites.' },
]
export default function Home() {
  usePageTitle('')
  const t1 = useTarget(1), t2 = useTarget(2)
  return (
    <div className="wrap">
      <section className="home-hero" aria-labelledby="h">
        <h1 id="h" className="sr-only">UW Health Hub home</h1>
        <div style={{ position: 'relative', width: '100%', maxWidth: 760 }} className={t2}>
          <Callout sc={2} n={3} label="Searches “titer”" left />
          <SearchBar id="home-search" />
        </div>
        <p className="tagline" aria-hidden="false">Find what you need, no login</p>
      </section>

      <section aria-label="Main sections">
        <div className="cards3">
          {CARDS.map((c) => {
            const hl = (c.cls === 'c' && (t1 || t2)) || (c.cls === 'g' && t1)
            return (
              <article key={c.to} className={'card lift home-card' + (hl ? ' demo-target' : '')}>
                {c.cls === 'c' && <><Callout sc={1} n={1} label="Opens the checklist" /><Callout sc={2} n={1} label="Opens the checklist" /></>}
                {c.cls === 'g' && <Callout sc={1} n={3} label="Opens the guides" />}
                <span className="tile"><c.icon size={26} aria-hidden="true" /></span>
                <h2>{c.t}</h2>
                <p>{c.d}</p>
                <Link className="btn" to={c.to} aria-label={`Open ${c.t}`}>Open <ArrowRight size={18} aria-hidden="true" /></Link>
              </article>
            )
          })}
        </div>
        <Link to="/resources" className="wide">
          <span className="tile"><HeartHandshake size={26} aria-hidden="true" /></span>
          <span style={{ flex: 1, minWidth: 0 }}>
            <h2>UW Resources</h2>
            <span className="d" style={{ display: 'block', marginTop: 4 }}>Nurse advice line, interpreters, and the Medical Records page.</span>
          </span>
          <span className="go"><ArrowRight size={22} aria-hidden="true" /></span>
        </Link>
      </section>

      <section className="section" aria-labelledby="helps">
        <div className="sec-title"><p className="eyebrow">Why use it</p><h2 id="helps" className="h1" style={{ fontSize: 'var(--fs-h2)' }}>How this site helps</h2></div>
        <ul className="helps">
          {HELPS.map((h) => (
            <li key={h.t}><span className="tile"><h.icon size={24} aria-hidden="true" /></span><h3>{h.t}</h3><p>{h.d}</p></li>
          ))}
        </ul>
      </section>
    </div>
  )
}
