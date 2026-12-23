import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import BagItem from '../components/BagItem.jsx'
import OrderPanel from '../components/OrderPanel.jsx'
import Loading from '../components/skeleton/Loading.jsx'
import { ArrowLong } from '../components/Icons.jsx'

export default function Bag() {
  const { items, count, loading, fetchCart } = useCart()

  useEffect(() => {
    fetchCart()
  }, [fetchCart])

  if (loading && items.length === 0) {
    return (
      <div className="page bag">
        <Loading label="Loading bag..." />
      </div>
    )
  }

  return (
    <div className="page bag">
      <h1 className="type-page-title">
        Shopping bag <span className="count">({count})</span>
      </h1>
      {items.length === 0 ? (
        <div className="bag__empty">
          <p className="type-body-lg">Your bag is empty.</p>
          <Link to="/products" className="btn btn--lg btn--text-lg btn--with-arrow bag__empty-cta">
            Go To Shop <ArrowLong />
          </Link>
        </div>
      ) : (
        <div className="bag__layout">
          <div className="bag__items">
            {items.map((item) => (
              <BagItem key={item.id} item={item} />
            ))}
          </div>
          <OrderPanel>
            <Link to="/checkout" className="btn btn--lg btn--text-sm btn--block">
              CONTINUE
            </Link>
          </OrderPanel>
        </div>
      )}
    </div>
  )
}
