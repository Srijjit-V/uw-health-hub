import { useEffect } from 'react'
import { FolderOpen, BookOpen, Compass, ShieldCheck, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { OnboardingLayout, ArrowIcon } from '../components/Layout'
import { Hero } from '../components/Icons'
import { usePageTitle } from '../lib/usePageTitle'

// Onboarding screens follow Abby's Figma frames (01 Welcome, 02 Features, 03 Privacy).
export function Welcome() {
  usePageTitle('Welcome')
  return (
    <OnboardingLayout step={1}>
      <div className="ob-body">
        <div className="ob-split">
          <div className="ob-copy">
            <p className="eyebrow">Built for UW students</p>
            <h1 className="display">Your health information, made easier.</h1>
            <p className="lead">UW Health Hub helps you make sense of medical terms, keep track of your records, and find healthcare resources for student life.</p>
            <Link className="btn lg" to="/welcome/features" style={{ marginTop: 16 }}>Get Started <ArrowIcon /></Link>
          </div>
          <div className="panel"><Hero /></div>
        </div>
      </div>
    </OnboardingLayout>
  )
}

const FEATURES = [
  { icon: FolderOpen, t: 'Organize your medical records', d: 'Keep track of visit summaries, test results, and other records so you know what to bring to your next appointment.' },
  { icon: BookOpen, t: 'Understand medical terms', d: 'Look up unfamiliar words from appointment notes, test results, or conversations with your care team.' },
  { icon: Compass, t: 'Find healthcare resources', d: 'Explore campus and community resources and find out where to turn when you need care or support.' },
]
export function Features() {
  usePageTitle('What you can do')
  return (
    <OnboardingLayout step={2} back="/welcome" next={{ to: '/welcome/privacy', label: 'Continue' }}>
      <div className="ob-body" style={{ alignItems: 'flex-start' }}>
        <div style={{ width: '100%' }}>
          <p className="eyebrow">What you can do</p>
          <h1 className="display" style={{ marginTop: 12 }}>Get to know UW Health Hub</h1>
          <p className="lead" style={{ marginTop: 12 }}>Three ways to make your health information easier to use.</p>
          <ul className="feature-grid">
            {FEATURES.map((f) => (
              <li key={f.t} className="feature">
                <span className="tile"><f.icon size={24} aria-hidden="true" /></span>
                <h2 style={{ fontSize: '1.5rem', color: '#1d1329' }}>{f.t}</h2>
                <p>{f.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </OnboardingLayout>
  )
}

const POINTS = [
  { t: 'Your information matters', d: 'Your health information should be treated with care.' },
  { t: 'Simple access', d: 'Avoid unnecessary additional logins when accessing healthcare resources.' },
  { t: 'Stay informed', d: 'Understand the information you’re accessing and how to navigate your medical records.' },
]
export function Privacy() {
  usePageTitle('Privacy')
  useEffect(() => { try { localStorage.setItem('uwhh-onboarded', '1') } catch { /* ignore */ } }, [])
  return (
    <OnboardingLayout step={3} back="/welcome/features" next={{ to: '/', label: 'Enter UW Health Hub' }}>
      <div className="ob-body">
        <div className="ob-split priv">
          <div className="ob-copy">
            <p className="eyebrow">Before you begin</p>
            <h1 className="display">Your health information matters.</h1>
            <p className="lead">Your medical information is personal. UW Health Hub is designed with student privacy and accessibility in mind.</p>
          </div>
          <div className="privacy-card">
            <div className="ph"><span className="tile"><ShieldCheck size={24} aria-hidden="true" /></span><h2>Designed around your privacy</h2></div>
            <ul className="checks">
              {POINTS.map((p) => (
                <li key={p.t}><Check size={18} aria-hidden="true" /><span><b>{p.t}</b>{p.d}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </OnboardingLayout>
  )
}
