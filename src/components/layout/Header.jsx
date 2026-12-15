import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useCart } from '../../context/CartContext.jsx'
import { BagIcon, MenuIcon, ShoppingCart } from '../Icons.jsx'
import Logout from '../ui/Logout.jsx'
import CartPill from '../CartPill.jsx'

// Nav labels are not specified in the Figma file; Home / Products are the
// routes that exist in this app.
export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const isHome = pathname === '/'

  return (
    <header className="header">
      <div className="header__start">
        <button
          type="button"
          className="icon-btn"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          style={{ background: "transparent", color: "inherit" }}
        >
          <span className="header__menu">
            <MenuIcon />
          </span>
        </button>
        <nav
          className={`header__nav type-nav-lg${open ? " is-open" : ""}`}
          aria-label="Main"
        >
          <NavLink to="/" end className="header__link">
            Home
          </NavLink>
          <NavLink to="/products" className="header__link">
            Products
          </NavLink>
        </nav>
      </div>

      <Link
        to="/"
        aria-label="XIV home"
        className="type-heading"
        style={{
          textDecoration: "none",
          color: "inherit",
          textAlign: "center",
        }}
      >
        <span
          className={`header__logo${isHome ? " header__logo--home" : ""}`}
          style={{ display: "inline-grid", placeItems: "center" }}
        >
          XIV
        </span>
      </Link>

      <div className="header__actions">
        <Link
          to="/bag"
          className="cart-pill"
          style={{ textDecoration: "none" }}
          aria-label={`Bag, items`}
        >
          <CartPill />
        </Link>
        <Link to="/bag" className="icon-btn" aria-label="Open bag">
          <BagIcon />
        </Link>
        {/* logout button */}
        <Logout />
      </div>
    </header>
  );
}
