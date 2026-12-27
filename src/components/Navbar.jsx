import { NavLink, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const navItems = [
  { to: '/', label: 'خانه', end: true },
  { to: '/about', label: 'درباره من' },
  { to: '/services', label: 'خدمات' },
  { to: '/portfolio', label: 'نمونه‌کارها' },
  { to: '/contact', label: 'تماس با من' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)} aria-label="SaraVisual خانه">
          <span className="brand__mark">SV</span>
          <span className="brand__name">
            <span className="brand__en">SaraVisual</span>
            <span className="brand__fa">سارا ویژوال</span>
          </span>
        </Link>

        <button
          className={`nav-toggle ${open ? 'is-open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="باز و بسته کردن منو"
          aria-expanded={open}
        >
          <span></span><span></span><span></span>
        </button>

        <nav className={`nav ${open ? 'nav--open' : ''}`}>
          <ul className="nav__list">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => 'nav__link' + (isActive ? ' is-active' : '')}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to="/contact" className="btn btn--primary nav__cta" onClick={() => setOpen(false)}>
            شروع همکاری
          </Link>
        </nav>
      </div>
    </header>
  )
}
