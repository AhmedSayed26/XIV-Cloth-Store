import { useCart } from '../context/CartContext.jsx'
import { ShoppingCart } from './Icons'

export default function CartPill() {
  const { count } = useCart()

  return (
    <div>
      <ShoppingCart />
      <span className="cart-pill__count">{count}</span>
    </div>
  )
}
