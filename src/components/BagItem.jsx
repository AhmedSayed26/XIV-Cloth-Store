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
      <div className="product-card__media" style={{ width: 265, height: 314 }}>
        <img src={product.mainImageUrl} alt={product.name} />
      </div>
      <div className="bag-item__controls">
        <Qty value={line.qty} onChange={(q) => setQty(line.key, q)} />
        <span className="bag-item__size">{line.size}</span>
        <Swatch color={color} bag />
        <button type="button" className="link link--underline" style={{ background: 'none', border: 0, padding: 0 }} onClick={() => remove(line.key)}>Remove</button>
      </div>
      <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
        <Link to={`/products/${product.id}`} className="product-card__name" style={{ color: 'inherit', textDecoration: 'none' }}>{product.name}</Link>
        <span className="product-card__price">{formatPrice(sellingPrice(product) * line.qty)}</span>
      </div>
    </div>
  )
}
