import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import BagItem from '../components/BagItem.jsx'
import OrderPanel from '../components/OrderPanel.jsx'
import { ArrowLong } from '../components/Icons.jsx'

export default function Bag() {
  const { items, count } = useCart()

  return (
    <div className="page bag">
      <h1 className="type-page-title">Shopping bag <span className="count">({count})</span></h1>
      {items.length === 0 ? (
        <div>
          <p className="type-body-lg">Your bag is empty.</p>
          <Link to="/products" className="btn btn--lg btn--text-lg btn--with-arrow" style={{ gap: 40, marginTop: 24 }}>
            Go To Shop <ArrowLong />
          </Link>
        </div>
      ) : (
        <div className="bag__layout">
          <div className="bag__items">
            {items.map((l) => <BagItem key={l.key} line={l} />)}
          </div>
          <OrderPanel>
            <Link to="/checkout" className="btn btn--lg btn--text-sm btn--block">CONTINUE</Link>
          </OrderPanel>
        </div>
      )}
    </div>
  )
}
