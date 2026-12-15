import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore'

import db from '../firebase/firestore'

function mapProduct(snap) {
  return { id: snap.id, ...snap.data() }
}

export async function getProducts() {
  const productsQuery = query(collection(db, 'products'), where('isPublished', '==', true))
  const snapshot = await getDocs(productsQuery)
  return snapshot.docs.map(mapProduct)
}

export async function getProduct(id) {
  const snap = await getDoc(doc(db, 'products', id))
  if (!snap.exists()) return null
  const product = mapProduct(snap)
  if (!product.isPublished) return null
  return product
}
