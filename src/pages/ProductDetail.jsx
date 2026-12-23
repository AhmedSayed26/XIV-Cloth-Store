import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice, sellingPrice } from '../utils/format.js'
import SizeChip from '../components/SizeChip.jsx'
import Swatch from '../components/Swatch.jsx'
import ProductCard from '../components/ProductCard.jsx'
import ProductDetailSkeleton from '../components/skeleton/ProductDetailSkeleton.jsx'
import { getProduct, getProducts } from '../services/productService.js'

export default function ProductDetail() {
  const { id } = useParams()
  const { addItem } = useCart()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [isAdding, setIsAdding] = useState(false)
  const [img, setImg] = useState(0)
  const [size, setSize] = useState(null)
  const [color, setColor] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setImg(0)
    setSize(null)
    setColor(null)
    setError('')

    Promise.all([getProduct(id), getProducts()])
      .then(([item, list]) => {
        setProduct(item)
        setRelated(list.filter((p) => p.category === item?.category && p.id !== id).slice(0, 3))
      })
      .catch((err) => {
        console.error('Error fetching product:', err)
        setProduct(null)
      })
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <ProductDetailSkeleton />

  if (!product) {
    return (
      <section className="page">
        <h1 className="type-page-title">Product not found</h1>
        <p>
          <Link className="link link--underline" to="/products">
            Back to products
          </Link>
        </p>
      </section>
    )
  }

  const gallery = product.images ?? [product.mainImageUrl]
  const chosenColor = color || product.colors?.[0]?.name || ''
  const price = sellingPrice(product)

  async function handleAddToCart() {
    if (!size) {
      setError('Please choose a size.')
      return
    }

    setIsAdding(true)
    try {
      await addItem(product, size, chosenColor, 1)
      toast.success('Added to bag')
      // navigate('/bag')
    } catch (err) {
      console.error('Error adding to cart:', err)
      toast.error('Could not add item to bag. Please try again.')
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <div className="page detail">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/products" className="breadcrumb__parent" style={{ textDecoration: 'none' }}>
          Products
        </Link>
        {' / '}
        <Link
          to={`/products?category=${product.category}`}
          className="breadcrumb__parent"
          style={{ textDecoration: 'none' }}
        >
          {product.category}
        </Link>
        {' / '}
        {product.name}
      </nav>

      <div className="detail__main">
        <div className="detail__gallery">
          <div className="thumb-list">
            {gallery.map((src, i) => (
              <button
                key={src}
                type="button"
                className={`thumb${i === img ? ' is-active' : ''}`}
                aria-label={`Image ${i + 1}`}
                onClick={() => setImg(i)}
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>
          <div className="product-card__media detail__media">
            <img src={gallery[img]} alt={product.name} />
          </div>
        </div>

        <section className="detail-info">
          <h1 className="detail-info__title type-heading" style={{ fontSize: 14 }}>
            {product.name}
          </h1>
          <p className="product-card__price" style={{ margin: '8px 0 16px' }}>
            {price !== product.price ? (
              <>
                <s>{formatPrice(product.price)}</s> {formatPrice(price)}
              </>
            ) : (
              formatPrice(product.price)
            )}
          </p>
          <p className="detail-info__desc">{product.description}</p>

          <p className="detail-info__label" style={{ marginTop: 24 }}>
            COLOUR
          </p>
          <div className="swatch-group">
            {product.colors.map((c) => (
              <Swatch key={c.hex} color={c} selected={c.name === chosenColor} onClick={() => setColor(c.name)} />
            ))}
          </div>

          <p className="detail-info__label" style={{ marginTop: 24 }}>
            SIZE
          </p>
          <div className="size-chip-group">
            {product.sizes.map((s) => (
              <SizeChip
                key={s}
                size={s}
                detail
                selected={s === size}
                onClick={() => {
                  setSize(s)
                  setError('')
                }}
              />
            ))}
          </div>
          {error && (
            <p className="detail-info__note" role="alert" style={{ marginTop: 8 }}>
              {error}
            </p>
          )}

          <button
            type="button"
            className="btn btn--lg btn--text-sm btn--block"
            style={{ marginTop: 24 }}
            disabled={isAdding}
            onClick={handleAddToCart}
          >
            {isAdding ? 'ADDING...' : 'ADD'}
          </button>
        </section>
      </div>

      {related.length > 0 && (
        <section className="detail__related">
          <h2 className="type-heading">More in {product.category}</h2>
          <div className="home__row">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
