import { Link } from 'react-router-dom'
import { useFavourites } from '../context/FavouritesContext.jsx'
import { formatPrice, sellingPrice } from '../utils/format.js'
import { HeartIcon, PlusIcon } from './Icons.jsx'
import { SwatchDots } from './Swatch.jsx'

export default function ProductCard({ product, variant }) {
  const { has, toggle } = useFavourites()
  const fav = has(product.id)
  const price = sellingPrice(product)
  const isNewWeek = variant === 'new-week'

  return (
    <article className={`product-card${variant ? ` product-card--${variant}` : ''}`}>
      <div className="product-card__media">
        <Link to={`/products/${product.id}`}>
          <img src={product.mainImageUrl} alt={product.name} loading="lazy" />
        </Link>
        {isNewWeek ? (
          <Link
            to={`/products/${product.id}`}
            className="fav-tile product-card__add"
            aria-label={`View ${product.name}`}
          >
            <PlusIcon />
          </Link>
        ) : (
          <button
            type="button"
            className="fav-tile product-card__fav"
            aria-pressed={fav}
            aria-label={fav ? 'Remove from favourites' : 'Add to favourites'}
            onClick={() => toggle(product.id)}
          >
            <HeartIcon filled={fav} />
          </button>
        )}
      </div>
      <div className="product-card__meta">
        <span className="product-card__category">{product.category}</span>
        <SwatchDots colors={product.colors} />
      </div>
      <div className="product-card__row">
        <Link
          to={`/products/${product.id}`}
          className="product-card__name"
          style={{ color: 'inherit', textDecoration: 'none' }}
        >
          {product.name}
        </Link>
        <span className="product-card__price">
          {price !== product.price ? (
            <>
              <s>{formatPrice(product.price)}</s> {formatPrice(price)}
            </>
          ) : (
            formatPrice(product.price)
          )}
        </span>
      </div>
    </article>
  )
}
