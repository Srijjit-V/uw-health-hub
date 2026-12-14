import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowRight, ArrowLeft, ExternalLink, ClipboardList, HelpCircle } from 'lucide-react'
import { GUIDES, getGuide } from '../data/guides'
import { GuideVisual } from '../components/Visuals'
import { Callout, useTarget } from '../demo/Demo'
import { usePageTitle } from '../lib/usePageTitle'

export function GuideIndex() {
  usePageTitle('Step by step guides')
  return (
    <div className="wrap section">
      <div className="page-head">
        <p className="eyebrow">Guides</p>
        <h1 className="display">Step by Step Guides</h1>
        <p className="lead">Pick a guide. Each one has 5 short steps with a picture beside the words. Go back or forward any time.</p>
      </div>
      <div className="guide-list">
        {GUIDES.map((g) => (
          <article key={g.id} className="card lift guide-card">
            <span className="eyebrow">{g.minutes}</span>
            <h2>{g.title}</h2>
            <p>{g.blurb}</p>
            <Link className="btn" to={`/guides/${g.id}`} aria-label={`Start: ${g.title}`}>Start <ArrowRight size={18} aria-hidden="true" /></Link>
          </article>
        ))}
      </div>
    </div>
  )
}

export function GuideDetail() {
  const { id } = useParams()
  const g = getGuide(id)
  const [sp, setSp] = useSearchParams()
  const n = Number(sp.get('step'))
  const i = n >= 1 && n <= 5 ? n - 1 : 0
  const setI = (k: number) => setSp({ step: String(k + 1) }, { replace: true })
  const t = useTarget(1)
  usePageTitle(g ? g.title : 'Guide not found')
  if (!g) return <div className="wrap section"><div className="page-head"><h1 className="display">Guide not found</h1><Link className="btn" to="/guides">See all guides</Link></div></div>
  const s = g.steps[i], last = i === g.steps.length - 1
  return (
    <div className="wrap section">
      <div className="page-head">
        <Link className="crumb" to="/guides"><ArrowLeft size={16} aria-hidden="true" />All guides</Link>
        <h1 className="display" style={{ fontSize: 'var(--fs-h1)' }}>{g.title}</h1>
      </div>
      <div className="progress-meta"><b aria-live="polite">Step {i + 1} of {g.steps.length}</b></div>
      <ol className="progress" aria-label="Progress">
        {g.steps.map((x, n) => (
          <li key={x.label} className={n < i ? 'done' : n === i ? 'now' : ''} aria-current={n === i ? 'step' : undefined}>
            <span className="t">{x.label}</span>
          </li>
        ))}
      </ol>
      <section className="card stepcard" aria-labelledby="step-h">
        <div className="step-copy">
          <p className="eyebrow">Step {i + 1}</p>
          <h2 id="step-h">Step {i + 1}: {s.title}</h2>
          <p className="body">{s.body}</p>
          {s.ready && <div className="ready"><ClipboardList size={20} aria-hidden="true" /><p><strong>Have ready:</strong> {s.ready}</p></div>}
        </div>
        <GuideVisual v={s.visual} />
        <div className="step-nav">
          <button className="btn ghost lg" disabled={i === 0} onClick={() => setI(i - 1)}><ArrowLeft size={18} aria-hidden="true" />Back</button>
          {last
            ? <Link className="btn lg" to="/guides">Done. See all guides</Link>
            : <span style={{ position: 'relative' }} className={g.id === 'request-records' ? t : ''}>
                {g.id === 'request-records' && <Callout sc={1} n={4} label="Clicks Next" />}
                <button className="btn lg" onClick={() => setI(i + 1)}>Next <ArrowRight size={18} aria-hidden="true" /></button>
              </span>}
        </div>
      </section>
      <div className="helpbox">
        <HelpCircle size={24} color="var(--purple)" aria-hidden="true" />
        <strong>Don’t know how to continue?</strong>
        <a className="textlink" href={g.helpHref} target="_blank" rel="noopener noreferrer">
          {g.id === 'prove-vaccines' ? 'UW immunization requirements' : 'UW Medicine Medical Records page'} <ExternalLink size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  )
}
