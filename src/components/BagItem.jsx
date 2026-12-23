import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice, sellingPrice } from '../utils/format.js'
import Qty from './Qty.jsx'
import Swatch from './Swatch.jsx'

export default function BagItem({ item }) {
  const { updateItemQty, removeItem } = useCart()
  const [isRemoving, setIsRemoving] = useState(false)
  const { product } = item
  const selectedColor =
    product.colors?.find((colorOption) => colorOption.name === item.color) || product.colors?.[0]

  async function handleQtyChange(nextQty) {
    try {
      await updateItemQty(item.id, nextQty)
    } catch (error) {
      console.error('Error updating quantity:', error)
      toast.error('Could not update quantity. Please try again.')
    }
  }

  async function handleRemove() {
    setIsRemoving(true)
    try {
      await removeItem(item.id)
      toast.success('Item removed from bag')
    } catch (error) {
      console.error('Error removing item:', error)
      toast.error('Could not remove item. Please try again.')
    } finally {
      setIsRemoving(false)
    }
  }

  return (
    <div className="bag-item">
      <div className="product-card__media bag-item__media">
        <img src={product.mainImageUrl} alt={product.name} />
      </div>
      <div className="bag-item__controls">
        <Qty value={item.qty} onChange={handleQtyChange} />
        <span className="bag-item__size">{item.size}</span>
        {selectedColor && <Swatch color={selectedColor} bag />}
        <button
          type="button"
          className="link link--underline bag-item__remove"
          disabled={isRemoving}
          onClick={handleRemove}
        >
          {isRemoving ? 'Removing...' : 'Remove'}
        </button>
      </div>
      <div className="bag-item__footer">
        <Link to={`/products/${product.id}`} className="product-card__name bag-item__name">
          {product.name}
        </Link>
        <span className="product-card__price">
          {formatPrice(sellingPrice(product) * item.qty)}
        </span>
      </div>
    </div>
  )
}
