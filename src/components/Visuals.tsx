import { Check, FileText, ShieldCheck } from 'lucide-react'
import type { Visual, PortalSpec } from '../data/guides'

export function Portal({ spec }: { spec: PortalSpec }) {
  let pin = 0
  const hl = (on?: boolean) => (on ? { className: 'hl', 'data-pin': String(++pin) } : {})
  return (
    <figure style={{ margin: 0 }}>
      <div className="mock" role="img" aria-label={`Drawn example of a patient portal screen: ${spec.heading}`}>
        <div className="mock-bar"><i /><i /><i /><span className="url">{spec.url}</span></div>
        <div className="mock-body">
          <div className="mock-nav">{spec.nav.map((n, i) => <span key={n} className={i === spec.active ? 'on' : ''}>{n}</span>)}</div>
          <div className="mock-main">
            <h4>{spec.heading}</h4>
            {spec.rows?.map((r) => (
              <div key={r.a} className="mock-row" {...hl(r.hl)}>
                <span>{r.a}</span>
                <span style={{ display: 'flex', gap: 8 }}>{r.b}{r.flag && <span className="flag">{r.flag}</span>}</span>
              </div>
            ))}
            {spec.fields?.map((f) => (
              <div key={f.label} className="mock-field"><label>{f.label}</label><div {...hl(f.hl)}>{f.value}</div></div>
            ))}
            {spec.button && <span className="mock-btn" {...hl(spec.button.hl)}>{spec.button.label}</span>}
            {spec.note && <span className="mock-cap">{spec.note}</span>}
          </div>
        </div>
      </div>
      <figcaption className="mock-cap" style={{ marginTop: 8 }}>Illustration. Not the real MyChart screen. Your portal may look a little different.</figcaption>
    </figure>
  )
}

export function GuideVisual({ v }: { v: Visual }) {
  if (v.kind === 'portal') return <Portal spec={v.spec} />
  return (
    <div className="visual">
      {v.kind === 'ask' && (<><p className="k">Where to ask</p>{v.rows.map(([a, b]) => (
        <div className="vrow" key={a}><span>{a}</span><span aria-hidden="true">→</span><strong>{b}</strong></div>))}</>)}
      {v.kind === 'say' && (<><p className="k">What to say</p><div className="quote">{v.quote}</div>
        <ul className="chips">{v.chips.map((c) => <li key={c} className="tag line">{c}</li>)}</ul></>)}
      {v.kind === 'show' && (<><p className="k">{v.title}</p><ul className="vlist">{v.items.map((i) => <li key={i}><Check size={20} aria-hidden="true" />{i}</li>)}</ul></>)}
      {v.kind === 'send' && (<><p className="k">What to send</p>
        <ul className="vlist"><li><FileText size={20} aria-hidden="true" />UW General Immunity Form</li><li><FileText size={20} aria-hidden="true" />Your vaccine records</li></ul>
        <span aria-hidden="true" style={{ alignSelf: 'center', fontSize: 22, color: 'var(--purple)' }}>↓</span>
        <ul className="vlist"><li className="strong"><ShieldCheck size={20} aria-hidden="true" />UW Immunity Verification Program</li></ul></>)}
      {v.kind === 'next' && (<><p className="k">What happens next</p><ol className="vlist">
        <li><span className="num">1</span>You send your form and records</li>
        <li><span className="num">2</span>The program checks them: usually 1 to 2 business days</li>
        <li><span className="num">3</span>Requirement met. No registration hold.</li></ol></>)}
    </div>
  )
}
