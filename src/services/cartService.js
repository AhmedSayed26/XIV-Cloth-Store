import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore'
import db from '../firebase/firestore'

const CART_COLLECTION = 'cart'

function buildCartItemId(userId, productId, size, color) {
  const normalize = (value) => encodeURIComponent(String(value).trim().toLowerCase())
  return `${userId}_${normalize(productId)}_${normalize(size)}_${normalize(color)}`
}

function buildProductSnapshot(product) {
  return {
    id: product.id,
    name: product.name ?? '',
    category: product.category ?? '',
    type: product.type ?? '',
    description: product.description ?? '',
    price: Number(product.price ?? 0),
    priceAfterDiscount: product.priceAfterDiscount ?? null,
    mainImageUrl: product.mainImageUrl ?? '',
    colors: product.colors ?? [],
  }
}

function mapCartItem(snap) {
  return { id: snap.id, ...snap.data() }
}

export async function addToCart(userId, product, size, color, qty = 1) {
  const cartItemId = buildCartItemId(userId, product.id, size, color)
  const cartItemRef = doc(db, CART_COLLECTION, cartItemId)
  const existingSnap = await getDoc(cartItemRef)

  if (existingSnap.exists()) {
    const updatedQty = existingSnap.data().qty + qty
    await updateDoc(cartItemRef, { qty: updatedQty })
    return { id: cartItemId, ...existingSnap.data(), qty: updatedQty }
  }

  const newCartItem = {
    userId,
    productId: product.id,
    size,
    color,
    qty,
    product: buildProductSnapshot(product),
    createdAt: serverTimestamp(),
  }

  await setDoc(cartItemRef, newCartItem)
  return { id: cartItemId, ...newCartItem }
}

export async function getCart(userId) {
  const cartQuery = query(collection(db, CART_COLLECTION), where('userId', '==', userId))
  const snapshot = await getDocs(cartQuery)
  return snapshot.docs.map(mapCartItem)
}

export async function updateCartItemQty(cartItemId, qty) {
  if (qty <= 0) {
    await removeFromCart(cartItemId)
    return
  }

  const cartItemRef = doc(db, CART_COLLECTION, cartItemId)
  await updateDoc(cartItemRef, { qty })
}

export async function removeFromCart(cartItemId) {
  const cartItemRef = doc(db, CART_COLLECTION, cartItemId)
  await deleteDoc(cartItemRef)
}

export async function clearCart(userId) {
  const cartQuery = query(collection(db, CART_COLLECTION), where('userId', '==', userId))
  const snapshot = await getDocs(cartQuery)
  await Promise.all(snapshot.docs.map((itemDoc) => deleteDoc(itemDoc.ref)))
}
