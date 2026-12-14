import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Info, Stethoscope } from 'lucide-react'
import { TERMS, findTerm, slug, type Term } from '../data/glossary'
import { SearchBar } from '../components/SearchBar'
import { Callout, useTarget } from '../demo/Demo'
import { usePageTitle } from '../lib/usePageTitle'

function TermCard({ t, focus }: { t: Term; focus?: boolean }) {
  const hl = useTarget(2)
  const isTiter = t.term === 'Titer'
  return (
    <article id={slug(t.term)} className={'card term' + (focus ? ' focus' : '') + (isTiter ? hl : '')}>
      {isTiter && <Callout sc={2} n={4} label="Reads it in plain English" />}
      <header><h3>{t.term}</h3><span className="tag">{t.seen}</span></header>
      <p className="say"><strong>Say it:</strong> {t.say}</p>
      <p className="def">{t.def}</p>
      {t.more && <p className="more"><strong style={{ color: 'var(--purple)' }}>Where you’ll see it:</strong> {t.seen.toLowerCase()}. {t.more}</p>}
      {!t.more && <p className="more"><strong style={{ color: 'var(--purple)' }}>Where you’ll see it:</strong> {t.seen.toLowerCase()}.</p>}
      <div className="chips"><span className="small">Related:</span>
        {t.related.map((r) => <Link key={r} className="chip" to={`/glossary/${slug(r)}`}>{r}</Link>)}
      </div>
    </article>
  )
}

export default function Glossary() {
  const { term } = useParams()
  const [sp] = useSearchParams()
  const q = (sp.get('q') ?? '').trim()
  const letter = (sp.get('letter') ?? '').toUpperCase()
  const sel = term ? findTerm(term) : undefined
  usePageTitle(sel ? sel.term : 'Medical terms A to Z')

  const has = new Set(TERMS.map((t) => t.term[0].toUpperCase()))
  let list: Term[] = TERMS
  let heading = `All ${TERMS.length} words, A to Z`
  if (term) { list = sel ? [sel] : []; heading = sel ? 'Word' : '' }
  else if (q) {
    const s = q.toLowerCase()
    const a = TERMS.filter((t) => t.term.toLowerCase().startsWith(s))
    const b = TERMS.filter((t) => !t.term.toLowerCase().startsWith(s) && (t.term.toLowerCase().includes(s) || t.def.toLowerCase().includes(s)))
    list = [...a, ...b]
    heading = `${list.length} ${list.length === 1 ? 'word matches' : 'words match'} “${q}”`
  } else if (letter) { list = TERMS.filter((t) => t.term[0].toUpperCase() === letter); heading = `Words starting with ${letter}` }
  const current = sel ? sel.term[0].toUpperCase() : q ? list[0]?.term[0].toUpperCase() : letter
  const grouped = !term && !q && !letter

  return (
    <div className="wrap section">
      <div className="page-head">
        <p className="eyebrow">Glossary</p>
        <h1 className="display">Medical Terms A to Z</h1>
        <p className="lead">Medical words explained in plain English, with how to say them.</p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 760 }}>
        <SearchBar key={q} initial={q} id="glossary-search" />
      </div>
      <nav aria-label="Browse by letter" className="az" style={{ marginTop: 20 }}>
        <Link to="/glossary" className="azl all" aria-current={grouped ? 'true' : undefined}>All</Link>
        {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((ch) =>
          has.has(ch)
            ? <Link key={ch} to={`/glossary?letter=${ch}`} className="azl" aria-label={`Words starting with ${ch}`} aria-current={current === ch ? 'true' : undefined}>{ch}</Link>
            : <span key={ch} className="azl off" aria-label={`${ch}: no words`}>{ch}</span>)}
      </nav>

      <div className="note-box" style={{ marginTop: 24 }}>
        <Info size={20} aria-hidden="true" />
        <p><strong>Explanations, not diagnoses.</strong> Ask your care team about your own results.</p>
      </div>

      <p className="count" aria-live="polite" style={{ margin: '28px 0 16px' }}>{heading}</p>
      {list.length === 0 ? (
        <div className="empty">
          <h2 style={{ fontSize: '1.5rem' }}>No match yet</h2>
          <p>Try another spelling, or browse A to Z. A free medical interpreter can also explain a word in your language.</p>
          <div className="chips"><Link className="btn" to="/glossary">Show all words</Link><Link className="btn ghost" to="/resources">UW resources</Link></div>
        </div>
      ) : grouped ? (
        'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').filter((c) => has.has(c)).map((c) => (
          <section key={c} aria-label={`Words starting with ${c}`}>
            <h2 className="letter-h">{c}</h2>
            <div className="terms">{TERMS.filter((t) => t.term[0].toUpperCase() === c).map((t) => <TermCard key={t.term} t={t} />)}</div>
          </section>
        ))
      ) : (
        <div className="terms">{list.map((t) => <TermCard key={t.term} t={t} focus={!!term} />)}</div>
      )}
      {term && sel && <p style={{ marginTop: 20 }}><Link className="textlink" to="/glossary">See all words A to Z</Link></p>}

      <Link to="/resources" className="footlink" style={{ textDecoration: 'none', marginTop: 40 }}>
        <span className="tile" style={{ background: 'var(--white)' }}><Stethoscope size={24} aria-hidden="true" /></span>
        <span style={{ flex: 1, minWidth: 220 }}>
          <strong style={{ display: 'block', fontFamily: 'var(--font-head)', color: 'var(--purple)', fontSize: '1.375rem' }}>Still not sure what your result means?</strong>
          <span style={{ color: '#1d1329' }}>Free UW Medicine interpreters can explain it in your language. See all UW resources.</span>
        </span>
      </Link>
    </div>
  )
}
