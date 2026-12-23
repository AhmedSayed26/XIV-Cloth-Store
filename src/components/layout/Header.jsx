import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { BagIcon, MenuIcon } from '../Icons.jsx'
import Logout from '../ui/Logout.jsx'
import CartPill from '../CartPill.jsx'

// Nav labels are not specified in the Figma file; Home / Products are the
// routes that exist in this app.
export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const isHome = pathname === '/'

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="header">
      <div className="header__start">
        <button
          type="button"
          className="icon-btn header__menu-btn"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="header__menu">
            <MenuIcon />
          </span>
        </button>
        <nav
          className={`header__nav type-nav-lg${open ? " is-open" : ""}`}
          aria-label="Main"
        >
          <NavLink to="/" end className="header__link" onClick={() => setOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/products" className="header__link" onClick={() => setOpen(false)}>
            Products
          </NavLink>
          <NavLink to="/bag" className="header__link header__link--mobile" onClick={() => setOpen(false)}>
            Bag
          </NavLink>
        </nav>
      </div>

      <Link
        to="/"
        aria-label="XIV home"
        className="header__brand type-heading"
      >
        <span className={`header__logo${isHome ? " header__logo--home" : ""}`}>
          XIV
        </span>
      </Link>

      <div className="header__actions">
        <Link
          to="/bag"
          className="cart-pill"
          aria-label="Shopping bag"
        >
          <CartPill />
        </Link>
        {/* <Link to="/bag" className="icon-btn" aria-label="Open bag">
          <BagIcon />
        </Link> */}
        <Logout />
      </div>
    </header>
  );
}
