import { Link, useLocation } from 'react-router-dom'
import './Navigation.css'

export default function Navigation() {
  const location = useLocation()
  
  return (
    <nav className="top-nav">
      <Link to="/builder" className={location.pathname === '/builder' ? 'active' : ''}>
        Builder
      </Link>
      <Link to="/preview" className={location.pathname === '/preview' ? 'active' : ''}>
        Preview
      </Link>
      <Link to="/proof" className={location.pathname === '/proof' ? 'active' : ''}>
        Proof
      </Link>
    </nav>
  )
}
