import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useAuth } from './AuthContext.jsx'
import {
  addToCart,
  clearCart,
  getCart,
  removeFromCart,
  updateCartItemQty,
} from '../services/cartService.js'
import { sellingPrice } from '../utils/format.js'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchCart = useCallback(async () => {
    if (!user) {
      setItems([])
      return
    }

    setLoading(true)
    try {
      const cartItems = await getCart(user.uid)
      setItems(cartItems)
    } catch (error) {
      console.error('Error fetching cart:', error)
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    fetchCart()
  }, [fetchCart])

  const addItem = useCallback(
    async (product, size, color, qty = 1) => {
      if (!user) return

      const savedItem = await addToCart(user.uid, product, size, color, qty)
      setItems((prevItems) => {
        const exists = prevItems.some((item) => item.id === savedItem.id)
        if (exists) {
          return prevItems.map((item) => (item.id === savedItem.id ? savedItem : item))
        }
        return [...prevItems, savedItem]
      })
    },
    [user]
  )

  const updateItemQty = useCallback(async (cartItemId, qty) => {
    await updateCartItemQty(cartItemId, qty)
    setItems((prevItems) =>
      qty <= 0
        ? prevItems.filter((item) => item.id !== cartItemId)
        : prevItems.map((item) => (item.id === cartItemId ? { ...item, qty } : item))
    )
  }, [])

  const removeItem = useCallback(async (cartItemId) => {
    await removeFromCart(cartItemId)
    setItems((prevItems) => prevItems.filter((item) => item.id !== cartItemId))
  }, [])

  const clearAllItems = useCallback(async () => {
    if (!user) return

    await clearCart(user.uid)
    setItems([])
  }, [user])

  const value = useMemo(() => {
    const count = items.reduce((total, item) => total + item.qty, 0)
    const subtotal = items.reduce(
      (total, item) => total + item.qty * sellingPrice(item.product),
      0
    )

    return {
      items,
      loading,
      count,
      subtotal,
      fetchCart,
      addItem,
      updateItemQty,
      removeItem,
      clearAllItems,
    }
  }, [items, loading, fetchCart, addItem, updateItemQty, removeItem, clearAllItems])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
