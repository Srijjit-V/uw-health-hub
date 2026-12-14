import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { UserRound, ExternalLink, Info, Lock, ArrowRight } from 'lucide-react'
import { CHECKLISTS, type StudentType } from '../data/checklist'
import { Callout, useTarget } from '../demo/Demo'
import { load, save } from '../lib/store'
import { usePageTitle } from '../lib/usePageTitle'

export default function Checklist() {
  usePageTitle('Document checklist')
  const [sp, setSp] = useSearchParams()
  const q = sp.get('type')
  const [stored, setStored] = useState<StudentType>(() => load<StudentType>('uwhh-type', 'transfer'))
  const type: StudentType = q === 'international' || q === 'transfer' ? q : stored
  const setType = (t: StudentType) => { setStored(t); setSp({ type: t }, { replace: true }) }
  const [done, setDone] = useState<Record<string, boolean>>(() => load('uwhh-checks', {}))
  const t1 = useTarget(1), t2 = useTarget(2)
  useEffect(() => save('uwhh-checks', done), [done])
  useEffect(() => save('uwhh-type', stored), [stored])
  const list = CHECKLISTS[type]
  const n = list.filter((x) => done[`${type}:${x.id}`]).length
  return (
    <div className="wrap section">
      <div className="check-layout" style={{ paddingTop: 48 }}>
        <div className="side">
          <p className="eyebrow">Checklist</p>
          <h1 className="display" style={{ fontSize: 'var(--fs-h1)' }}>What documents do you need?</h1>
          <fieldset style={{ border: 0, padding: 0, margin: 0, position: 'relative' }}>
            <legend className="sr-only">I am a</legend>
            <div className="seg" role="group" aria-label="Student type">
              <span style={{ position: 'relative' }}>
                <Callout sc={1} n={2} label="Picks Transfer" />
                <button type="button" aria-pressed={type === 'transfer'} className={type === 'transfer' ? t1 : ''} onClick={() => setType('transfer')}>Transfer student</button>
              </span>
              <span style={{ position: 'relative' }}>
                <Callout sc={2} n={2} label="Picks International" />
                <button type="button" aria-pressed={type === 'international'} className={type === 'international' ? t2 : ''} onClick={() => setType('international')}>International student</button>
              </span>
            </div>
          </fieldset>
          <div className="note-box"><Info size={20} aria-hidden="true" /><p><strong>Why it matters:</strong> if UW does not have your vaccine records by the deadline, you can get a hold on your registration.</p></div>
          <div>
            <p className="count" aria-live="polite">{n} of {list.length} ready</p>
            <div className="bar" role="progressbar" aria-valuenow={n} aria-valuemin={0} aria-valuemax={list.length} aria-label="Documents ready" style={{ marginTop: 8 }}><i style={{ width: `${(n / list.length) * 100}%` }} /></div>
          </div>
          <p className="small" style={{ display: 'flex', gap: 8 }}><Lock size={16} style={{ flex: 'none', marginTop: 4 }} aria-hidden="true" />Saved only in this browser. Nothing is sent to us.</p>
          {n > 0 && <button className="textlink" onClick={() => setDone({})}>Clear all checkmarks</button>}
        </div>

        <div>
          <ul className="items" aria-label={`${type === 'transfer' ? 'Transfer' : 'International'} student documents`}>
            {list.map((it) => {
              const key = `${type}:${it.id}`, on = !!done[key]
              return (
                <li key={key} className={'card item' + (on ? ' done' : '')}>
                  <input type="checkbox" id={key} checked={on} onChange={(e) => setDone({ ...done, [key]: e.target.checked })} />
                  <div className="body">
                    <div className="head"><label htmlFor={key}>{it.title}</label><span className={'tag' + (it.optional ? ' line' : '')}>{it.tag}</span></div>
                    <p><strong style={{ color: 'var(--purple)' }}>What counts:</strong> {it.counts}</p>
                    <div className="contact"><UserRound size={18} aria-hidden="true" /><p><strong>Who to contact:</strong> {it.contact}</p></div>
                    <div className="chips">
                      {it.link && <a className="textlink" href={it.link.href} target="_blank" rel="noopener noreferrer">{it.link.label}<ExternalLink size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
                      {it.guide && <Link className="textlink" to="/guides/request-records">See the guide <ArrowRight size={16} aria-hidden="true" /></Link>}
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
          <div className="footlink">
            <span style={{ color: '#1d1329' }}>Need records from another provider?</span>
            <Link className="textlink" to="/guides/request-records">See the Step by Step Guide <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </div>
  )
}
