import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getProducts } from '../services/productService.js'
import { sellingPrice } from '../utils/format.js'

const STORAGE_KEY = 'cloth_store.cart'
const CartContext = createContext(null)

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

// A cart line is { key, productId, size, color, qty }. Product data is looked up
// at render time so prices always come from the catalogue.
export function CartProvider({ children }) {
  const [lines, setLines] = useState(load)
  const [products, setProducts] = useState([])

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((error) => console.error('Error fetching products:', error))
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      /* storage unavailable: cart still works in memory */
    }
  }, [lines])

  const add = useCallback((productId, size, color, qty = 1) => {
    const key = `${productId}|${size}|${color}`
    setLines((prev) => {
      const found = prev.find((l) => l.key === key)
      if (found) return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l))
      return [...prev, { key, productId, size, color, qty }]
    })
  }, [])

  const setQty = useCallback((key, qty) => {
    setLines((prev) =>
      qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty } : l))
    )
  }, [])

  const remove = useCallback((key) => setLines((prev) => prev.filter((l) => l.key !== key)), [])
  const clear = useCallback(() => setLines([]), [])

  const value = useMemo(() => {
    const items = lines
      .map((l) => ({ ...l, product: products.find((p) => p.id === l.productId) }))
      .filter((l) => l.product)
    const count = items.reduce((n, l) => n + l.qty, 0)
    const subtotal = items.reduce((n, l) => n + l.qty * sellingPrice(l.product), 0)
    return { items, count, subtotal, add, setQty, remove, clear }
  }, [lines, products, add, setQty, remove, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
