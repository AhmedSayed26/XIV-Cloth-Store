import { Link } from 'react-router-dom'
import { ArrowUp } from '../Icons.jsx'

// The footer in the Figma file is a generic template block (Inter font).
// Link groups below are placeholders.
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__cols">
          <div>
            <p className="footer__heading">Shop</p>
            <p><Link className="footer__link" to="/products">All products</Link></p>
            <p><Link className="footer__link" to="/products?category=Men">Men</Link></p>
            <p><Link className="footer__link" to="/products?category=Women">Women</Link></p>
            <p><Link className="footer__link" to="/products?category=Kid">Kid</Link></p>
          </div>
          <div>
            <p className="footer__heading">Help</p>
            <p><Link className="footer__link" to="/bag">Bag</Link></p>
            <p><Link className="footer__link" to="/checkout">Checkout</Link></p>
          </div>
        </div>
        <p className="footer__display">XIV</p>
        <div className="footer__bottom">
          <span className="footer__legal">© XIV cloth store</span>
          <button type="button" className="to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ background: 'none', border: 0 }}>
            <ArrowUp />
          </button>
        </div>
      </div>
    </footer>
  )
}
