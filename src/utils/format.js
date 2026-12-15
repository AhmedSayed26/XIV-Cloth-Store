export const formatPrice = (n) => `$${Number(n).toFixed(2)}`

export const sellingPrice = (p) => p.priceAfterDiscount ?? p.price
