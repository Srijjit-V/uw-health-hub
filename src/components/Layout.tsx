import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, Home, Footprints, BookOpen, ClipboardCheck, HeartHandshake, PlayCircle, Lock, ChevronLeft, Check } from 'lucide-react'
import { DemoBar, useDemo } from '../demo/Demo'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <strong>University of Washington</strong>
        <span>Health information for UW students</span>
        <span className="proto">Student prototype for INFO 200. Not an official UW website.</span>
      </div>
    </footer>
  )
}

/* Onboarding frames (Abby's Figma): header, stepper, footer */
export function OnboardingLayout({ step, children, back, next }: { step: 1 | 2 | 3; children: ReactNode; back?: string; next?: { to: string; label: string } }) {
  const steps = ['Welcome', 'Features', 'Privacy']
  return (
    <div className="ob page-anim">
      <header className="site-header">
        <div className="wrap">
          <span className="brand" translate="no">UW Health Hub</span>
          <div className="header-right"><strong className="hide-xs">University of Washington</strong><span className="sep" aria-hidden="true" /><span className="hide-sm">Student onboarding</span></div>
        </div>
      </header>
      <main className="ob-main wrap" id="main" tabIndex={-1}>
        <div className="ob-top">
          <div className="step-label"><b>Getting started</b><span>Step {step} of 3</span></div>
          <ol className="stepper" aria-label="Onboarding progress">
            {steps.map((s, i) => (
              <li key={s} className={i + 1 < step ? 'done' : i + 1 === step ? 'now' : ''} aria-current={i + 1 === step ? 'step' : undefined}>
                <span className="n">{i + 1}</span><span className="t">{s}</span>
              </li>
            ))}
          </ol>
        </div>
        {children}
        {next && <div className="ob-actions">
          {back ? <Link className="textlink" to={back}><ChevronLeft size={18} aria-hidden="true" />Back</Link> : <span />}
          <Link className="btn lg" to={next.to}>{next.label} <ArrowIcon /></Link>
        </div>}
      </main>
      <Footer />
    </div>
  )
}
export const ArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)

const NAV = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/guides', label: 'Step by step guides', icon: Footprints },
  { to: '/glossary', label: 'Medical terms A to Z', icon: BookOpen },
  { to: '/checklist', label: 'Document checklist', icon: ClipboardCheck },
  { to: '/resources', label: 'UW resources', icon: HeartHandshake },
]

function Drawer({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const d = useDemo()
  useEffect(() => {
    const el = ref.current!
    const prev = document.activeElement as HTMLElement | null
    el.querySelector<HTMLElement>('button')?.focus()
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') { // keep focus inside the drawer
        const f = el.querySelectorAll<HTMLElement>('a,button,input')
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', key)
    return () => { document.removeEventListener('keydown', key); prev?.focus() }
  }, [onClose])
  return (
    <>
      <div className="scrim" onClick={onClose} aria-hidden="true" />
      <div className="drawer" ref={ref} role="dialog" aria-modal="true" aria-label="Site menu">
        <div className="drawer-top"><span>Menu</span><button className="x" onClick={onClose} aria-label="Close menu"><X size={20} /></button></div>
        <nav aria-label="Site sections" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className="navlink" onClick={onClose}>
              <n.icon size={22} aria-hidden="true" />{n.label}
            </NavLink>
          ))}
        </nav>
        <hr />
        <Link to="/welcome" className="navlink" onClick={onClose}><PlayCircle size={22} aria-hidden="true" />Replay intro</Link>
        <p className="note"><Lock size={14} style={{ verticalAlign: '-2px' }} aria-hidden="true" /> No login. We do not store your information.</p>
        <hr />
        <label className="toggle"><input type="checkbox" checked={d.on} onChange={(e) => d.setOn(e.target.checked)} />Prototype mode (for the team)</label>
      </div>
    </>
  )
}

export function HubLayout() {
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  const nav = useNavigate()
  const d = useDemo()
  useEffect(() => { window.scrollTo(0, 0) }, [loc.pathname])
  useEffect(() => { // first-time visitors see the intro once
    try { if (!localStorage.getItem('uwhh-onboarded') && loc.pathname === '/' && !d.on) nav('/welcome', { replace: true }) } catch { /* ignore */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div className={'app' + (d.clean ? ' demo-clean' : '')}>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>Skip to main content</a>
      <header className="site-header">
        <div className="wrap">
          <button className="menu-btn" onClick={() => setOpen(true)} aria-label="Open menu" aria-haspopup="dialog" aria-expanded={open}><Menu size={22} /></button>
          <Link to="/" className="brand" translate="no">UW Health Hub</Link>
          <div className="header-right"><span className="pill"><Check size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} aria-hidden="true" />No login<span className="hide-sm"> · Free for UW students</span></span></div>
        </div>
      </header>
      {open && <Drawer onClose={() => setOpen(false)} />}
      <main id="main" tabIndex={-1} key={loc.pathname} className="page-anim">
        <Outlet />
      </main>
      <aside className="privacy-banner" aria-label="Privacy">
        <div className="wrap"><Lock size={20} aria-hidden="true" /><strong>We do not store your information.</strong><span>No login. No uploads.</span></div>
      </aside>
      <Footer />
      <DemoBar />
    </div>
  )
}
