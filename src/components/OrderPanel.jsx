import { useCart } from '../context/CartContext.jsx'
import { formatPrice, sellingPrice } from '../utils/format.js'

// variant 'checkout' lists the items ("Your order"); default is the bag "Order summary".
export const SHIPPING = 0 // Shipping rules are not in the design; free shipping placeholder.

export default function OrderPanel({ variant, children }) {
  const { items, count, subtotal } = useCart()
  const total = subtotal + SHIPPING
  const checkout = variant === 'checkout'
  return (
    <section className={`panel${checkout ? ' panel--checkout' : ''}`}>
      <h2 className="panel__title">{checkout ? 'Your order' : 'Order summary'}</h2>
      {checkout && <span className="badge-count panel__badge">{count}</span>}
      <hr className="panel__rule" />
      {checkout && items.map((item) => (
        <div key={item.id} className="order-item" style={{ marginBottom: 16 }}>
          <div className="order-item__media"><img src={item.product.mainImageUrl} alt={item.product.name} /></div>
          <div>
            <div className="product-card__name">{item.product.name}</div>
            <div className="order-item__variant">{item.color} · {item.size}</div>
            <div className="order-item__qty">× {item.qty}</div>
            <div className="product-card__price">{formatPrice(sellingPrice(item.product) * item.qty)}</div>
          </div>
        </div>
      ))}
      {checkout && <hr className="panel__rule" />}
      <div className="panel__row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
      <div className="panel__row" style={{ marginTop: 8 }}><span>Shipping</span><span>{SHIPPING ? formatPrice(SHIPPING) : 'Free'}</span></div>
      <hr className="panel__rule" />
      <div className="panel__row panel__row--total"><span>Total</span><span>{formatPrice(total)}</span></div>
      {children && <div style={{ marginTop: 24 }}>{children}</div>}
    </section>
  )
}
