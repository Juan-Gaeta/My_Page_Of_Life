import './Header.css'
import siteLogo from '../../assets/logo_c.webp'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about-me', label: 'About Me' },
  { to: '/games', label: 'Games' },
]

function Header() {
  return (
    <header className="site-header">
      <NavLink className="site-brand" to="/" aria-label="Go to home">
        <img src={siteLogo} alt="" />
      </NavLink>

      <nav className="site-nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export default Header
