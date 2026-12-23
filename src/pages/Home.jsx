import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import ProductCardSkeleton from '../components/skeleton/ProductCardSkeleton.jsx'
import Skeleton from '../components/skeleton/Skeleton.jsx'
import Search from '../components/Search.jsx'
import { ArrowLeft, ArrowRight, ArrowLong } from '../components/Icons.jsx'
import { getProducts } from '../services/productService.js'

const PAGE = 3
const HERO_VISIBLE = 2
const CATEGORIES = [
  { label: 'MEN', value: 'Men' },
  { label: 'WOMEN', value: 'Women' },
  { label: 'KIDS', value: 'Kid' },
]

export default function Home() {
  const navigate = useNavigate()
  const [start, setStart] = useState(0)
  const [heroStart, setHeroStart] = useState(0)
  const [query, setQuery] = useState('')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((error) => console.error('Error fetching products:', error))
      .finally(() => setLoading(false))
  }, [])

  const fresh = products.filter((p) => p.isNewCollection)
  const collection = products.filter((p) => p.isFeatured)
  const heroImages = (collection.length ? collection : products).slice(0, 6)
  const approachImages = (collection.length ? collection : products).slice(0, 4)

  const canPrev = start > 0
  const canNext = start + PAGE < fresh.length
  const canHeroPrev = heroStart > 0
  const canHeroNext = heroStart + HERO_VISIBLE < heroImages.length

  function submitSearch(e) {
    e.preventDefault()
    const q = query.trim()
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products')
  }

  return (
    <div className="page home">
      <section className="home__hero">
        <div className="home__hero-copy">
          <nav className="home__cats type-nav-lg" aria-label="Categories">
            {CATEGORIES.map((cat) => (
              <Link key={cat.value} to={`/products?category=${cat.value}`} className="home__cat">
                {cat.label}
              </Link>
            ))}
          </nav>

          <form className="home__search" onSubmit={submitSearch}>
            <Search value={query} onChange={setQuery} placeholder="Search" />
          </form>

          <div className="home__headline">
            <h1 className="type-display">
              New
              <br />
              Collection
            </h1>
            <p className="home__season type-body-light">Summer 2027</p>
          </div>

          <div className="home__hero-actions">
            <Link to="/products" className="btn btn--lg btn--text-lg btn--with-arrow home__cta">
              Go To Shop <ArrowLong />
            </Link>
            <div className="arrow-group">
              <button
                type="button"
                className={`arrow-btn${canHeroPrev ? '' : ' is-inactive'}`}
                aria-label="Previous collection images"
                aria-disabled={!canHeroPrev}
                onClick={() => canHeroPrev && setHeroStart(heroStart - 1)}
              >
                <ArrowLeft />
              </button>
              <button
                type="button"
                className={`arrow-btn${canHeroNext ? '' : ' is-inactive'}`}
                aria-label="Next collection images"
                aria-disabled={!canHeroNext}
                onClick={() => canHeroNext && setHeroStart(heroStart + 1)}
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>

        <div className="home__hero-gallery" aria-label="Collection preview">
          {loading
            ? Array.from({ length: HERO_VISIBLE }, (_, i) => (
              <Skeleton key={i} className="home__hero-frame home__hero-frame--skeleton" />
            ))
            : heroImages.slice(heroStart, heroStart + HERO_VISIBLE).map((p) => (
              <Link key={p.id} to={`/products/${p.id}`} className="home__hero-frame">
                <img src={p.mainImageUrl} alt={p.name} loading="lazy" />
              </Link>
            ))}
        </div>
      </section>

      <section className="home__section">
        <div className="section-head">
          <h2 className="section-head__title">
            New this week{' '}
            <span className="type-section-count">
              ({loading ? <Skeleton className="home-skeleton__count" /> : fresh.length || 0})
            </span>
          </h2>
          <Link to="/products" className="link link--underline">
            See All
          </Link>
        </div>
        <div className="home__row">
          {loading ? (
            <ProductCardSkeleton count={PAGE} variant="new-week" />
          ) : (
            fresh.slice(start, start + PAGE).map((p) => (
              <ProductCard key={p.id} product={p} variant="new-week" />
            ))
          )}
        </div>
        <div className="home__carousel-nav">
          <div className="arrow-group">
            <button
              type="button"
              className={`arrow-btn${canPrev ? '' : ' is-inactive'}`}
              aria-label="Previous"
              aria-disabled={!canPrev}
              onClick={() => canPrev && setStart(start - 1)}
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              className={`arrow-btn${canNext ? '' : ' is-inactive'}`}
              aria-label="Next"
              aria-disabled={!canNext}
              onClick={() => canNext && setStart(start + 1)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </section>

      <section className="home__approach">
        <div className="home__approach-copy">
          <h2 className="type-display home__approach-title">Our approach to fashion design</h2>
          <p className="home__approach-text type-body-light">
            at xiv, we blend creativity with craftsmanship to create fashion that transcends trends
            and stands the test of time. each design is meticulously crafted, ensuring the highest
            quality exquisite finish.
          </p>
        </div>
        <div className="home__approach-grid">
          {loading
            ? Array.from({ length: 4 }, (_, i) => (
              <Skeleton
                key={i}
                className={`home__approach-frame home__approach-frame--${i + 1} home__approach-frame--skeleton`}
              />
            ))
            : approachImages.map((p, i) => (
              <Link
                key={p.id}
                to={`/products/${p.id}`}
                className={`home__approach-frame home__approach-frame--${i + 1}`}
              >
                <img src={p.mainImageUrl} alt={p.name} loading="lazy" />
              </Link>
            ))}
        </div>
      </section>
    </div>
  )
}
