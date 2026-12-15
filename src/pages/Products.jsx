import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import ProductCardSkeleton from '../components/skeleton/ProductCardSkeleton.jsx'
import FilterSidebar from '../components/FilterSidebar.jsx'
import Search from '../components/Search.jsx'
import Tabs from '../components/Tabs.jsx'
import { ChipGroup } from '../components/Chip.jsx'
import { getProducts } from '../services/productService.js'

export default function Products() {
  const [params, setParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [chip, setChip] = useState(null)
  const [filters, setFilters] = useState({ types: [], sizes: [], colors: [] })

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((error) => console.error('Error fetching products:', error))
      .finally(() => setLoading(false))
  }, [])

  const types = [...new Set(products.map((p) => p.type))]
  const sizes = [...new Set(products.flatMap((p) => p.sizes ?? []))]
  const colors = products.flatMap((p) => p.colors ?? []).filter((c, i, all) => all.findIndex((x) => x.name === c.name) === i)
  const tabs = ['All', ...new Set(products.map((p) => p.category))]
  const tab = tabs.includes(params.get('category')) ? params.get('category') : 'All'

  const visible = products.filter((p) => {
    const q = query.trim().toLowerCase()
    if (tab !== 'All' && p.category !== tab) return false
    if (chip && p.type !== chip) return false
    if (q && !p.name.toLowerCase().includes(q)) return false
    if (filters.types.length && !filters.types.includes(p.type)) return false
    if (filters.sizes.length && !p.sizes?.some((s) => filters.sizes.includes(s))) return false
    if (filters.colors.length && !p.colors?.some((c) => filters.colors.includes(c.name))) return false
    return true
  })

  return (
    <div className="page products">
      <div className="products__top">
        <h1 className="type-page-title">
          Products <span className="count">({loading ? '…' : visible.length})</span>
        </h1>
        <Search value={query} onChange={setQuery} />
      </div>
      <div className="products__bar">
        <Tabs items={tabs} value={tab} onChange={(t) => setParams(t === 'All' ? {} : { category: t })} />
        <ChipGroup options={types} value={chip} onChange={setChip} />
      </div>
      <div className="listing">
        <FilterSidebar
          filters={filters}
          onToggle={(group, value) =>
            setFilters((f) => ({
              ...f,
              [group]: f[group].includes(value) ? f[group].filter((x) => x !== value) : [...f[group], value],
            }))
          }
          options={{ types, sizes, colors }}
        />
        {loading ? (
          <div className="product-grid">
            <ProductCardSkeleton count={6} />
          </div>
        ) : visible.length ? (
          <div className="product-grid">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <p className="type-body-lg">No products match your filters.</p>
        )}
      </div>
    </div>
  )
}
