import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

type Ctx = { on: boolean; sc: 1 | 2; setOn: (v: boolean) => void; setSc: (n: 1 | 2) => void; clean: boolean }
const DemoCtx = createContext<Ctx>({ on: false, sc: 1, setOn: () => {}, setSc: () => {}, clean: false })
export const useDemo = () => useContext(DemoCtx)

const KEY = 'uwhh-demo'
function initial() {
  const q = window.location.search + window.location.hash
  const m = /[?&]demo(?:=(\d))?/.exec(q)
  if (m) return { on: true, sc: (m[1] === '2' ? 2 : 1) as 1 | 2 }
  try { const s = sessionStorage.getItem(KEY); if (s) return JSON.parse(s) } catch { /* ignore */ }
  return { on: false, sc: 1 as 1 | 2 }
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [st, setSt] = useState<{ on: boolean; sc: 1 | 2 }>(initial)
  const clean = /[?&]clean/.test(window.location.search + window.location.hash)
  useEffect(() => { // "#/?demo=2" typed into a page that is already open
    const h = () => { const m = /[?&]demo(?:=(\d))?/.exec(window.location.hash); if (m) setSt({ on: true, sc: m[1] === '2' ? 2 : 1 }) }
    window.addEventListener('hashchange', h); return () => window.removeEventListener('hashchange', h)
  }, [])
  useEffect(() => { try { sessionStorage.setItem(KEY, JSON.stringify(st)) } catch { /* ignore */ } }, [st])
  return (
    <DemoCtx.Provider value={{ ...st, clean, setOn: (on) => setSt({ ...st, on }), setSc: (sc) => setSt({ ...st, sc }) }}>
      {children}
    </DemoCtx.Provider>
  )
}

/** Numbered callout for a usage-scenario step. Put it inside a position:relative parent. */
export function Callout({ sc, n, label, left }: { sc: 1 | 2; n: number; label: string; left?: boolean }) {
  const d = useDemo()
  if (!d.on || d.sc !== sc) return null
  return <span className={'callout' + (left ? ' left' : '')} aria-hidden="true"><i>{n}</i>{label}</span>
}
export function useTarget(sc: 1 | 2) {
  const d = useDemo()
  return d.on && d.sc === sc ? ' demo-target' : ''
}

export function DemoBar() {
  const d = useDemo()
  if (!d.on) return null
  return (
    <aside className="demobar" aria-label="Prototype mode (not part of the site)">
      <b>Prototype mode · not part of the site</b>
      <div className="row">
        {([1, 2] as const).map((n) => (
          <button key={n} aria-pressed={d.sc === n} onClick={() => d.setSc(n)}>Scenario {n}</button>
        ))}
        <button onClick={() => d.setOn(false)}>Turn off</button>
      </div>
    </aside>
  )
}
