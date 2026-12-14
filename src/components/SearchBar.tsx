import { useMemo, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { TERMS, slug } from '../data/glossary'

export function SearchBar({ initial = '', id = 'term-search', label = 'Search a medical term' }: { initial?: string; id?: string; label?: string }) {
  const [q, setQ] = useState(initial)
  const [sel, setSel] = useState(-1)
  const [touched, setTouched] = useState(false)
  const nav = useNavigate()
  const hits = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (!s || !touched) return []
    const starts = TERMS.filter((t) => t.term.toLowerCase().startsWith(s))
    const has = TERMS.filter((t) => !t.term.toLowerCase().startsWith(s) && (t.term.toLowerCase().includes(s) || t.def.toLowerCase().includes(s)))
    return [...starts, ...has].slice(0, 5)
  }, [q, touched])
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (sel >= 0 && hits[sel]) nav(`/glossary/${slug(hits[sel].term)}`)
    else nav(`/glossary${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`)
  }
  return (
    <form className="searchbar" role="search" onSubmit={submit}>
      <label htmlFor={id} className="sr-only">{label}</label>
      <div className="searchrow">
        <Search size={22} aria-hidden="true" />
        <input id={id} name="q" type="search" autoComplete="off" spellCheck={false} placeholder="Search a medical term..." value={q}
          role="combobox" aria-expanded={hits.length > 0} aria-controls={id + '-list'} aria-autocomplete="list"
          aria-activedescendant={sel >= 0 ? `${id}-o${sel}` : undefined}
          onChange={(e) => { setQ(e.target.value); setSel(-1); setTouched(true) }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown' && hits.length) { e.preventDefault(); setSel((sel + 1) % hits.length) }
            if (e.key === 'ArrowUp' && hits.length) { e.preventDefault(); setSel((sel - 1 + hits.length) % hits.length) }
            if (e.key === 'Escape') { setQ(''); setSel(-1) }
          }} />
        <button className="btn lg" type="submit">Go</button>
      </div>
      {hits.length > 0 && (
        <div className="suggest" id={id + '-list'} role="listbox" aria-label="Suggestions">
          {hits.map((t, i) => (
            <a key={t.term} id={`${id}-o${i}`} role="option" aria-selected={i === sel} href={`#/glossary/${slug(t.term)}`}>
              <b>{t.term}</b><span>{t.def}</span>
            </a>
          ))}
        </div>
      )}
    </form>
  )
}
