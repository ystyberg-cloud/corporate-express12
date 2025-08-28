import { Link, NavLink } from 'react-router-dom'
import logoUrl from '../assets/logo.png'

const navItem = 'px-3 py-2 rounded-lg hover:bg-gray-100 text-sm font-medium'

export default function Navbar() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={logoUrl} alt="Corporate Express" className="h-16 w-auto" />
        </Link>
        <nav className="flex gap-2">
          <NavLink to="/" className={({ isActive }) => isActive ? navItem + ' text-brand-navy' : navItem}>Home</NavLink>
          <NavLink to="/services" className={({ isActive }) => isActive ? navItem + ' text-brand-navy' : navItem}>Services</NavLink>
          <NavLink to="/pricing" className={({ isActive }) => isActive ? navItem + ' text-brand-navy' : navItem}>Pricing</NavLink>
          <NavLink to="/blog" className={({ isActive }) => isActive ? navItem + ' text-brand-navy' : navItem}>Blog</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? navItem + ' text-brand-navy' : navItem}>Contact</NavLink>
        </nav>
      </div>
    </header>
  )
}
