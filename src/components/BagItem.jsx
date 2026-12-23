import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice, sellingPrice } from '../utils/format.js'
import Qty from './Qty.jsx'
import Swatch from './Swatch.jsx'

export default function BagItem({ line }) {
  const { setQty, remove } = useCart()
  const { product } = line
  const color = product.colors.find((c) => c.name === line.color) || product.colors[0]

  return (
    <div className="bag-item">
      <div className="product-card__media bag-item__media">
        <img src={product.mainImageUrl} alt={product.name} />
      </div>
      <div className="bag-item__controls">
        <Qty value={line.qty} onChange={(q) => setQty(line.key, q)} />
        <span className="bag-item__size">{line.size}</span>
        <Swatch color={color} bag />
        <button type="button" className="link link--underline bag-item__remove" onClick={() => remove(line.key)}>Remove</button>
      </div>
      <div className="bag-item__footer">
        <Link to={`/products/${product.id}`} className="product-card__name bag-item__name">{product.name}</Link>
        <span className="product-card__price">{formatPrice(sellingPrice(product) * line.qty)}</span>
      </div>
    </div>
  )
}
