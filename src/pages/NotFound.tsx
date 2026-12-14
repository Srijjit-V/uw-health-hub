import { Link } from 'react-router-dom'
import { usePageTitle } from '../lib/usePageTitle'
export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <div className="wrap section"><div className="page-head" style={{ alignItems: 'flex-start' }}>
      <p className="eyebrow">404</p><h1 className="display">We can’t find that page</h1>
      <p className="lead">The link may be old. Go back home to search a term, open a guide, or see UW resources.</p>
      <Link className="btn lg" to="/">Go to Home</Link>
    </div></div>
  )
}
