import { placeholder } from '../utils/placeholder.js'

// Colour names/hex values come from the product palette tokens in tokens.css.
export const COLORS = {
  silver: { name: 'Silver', hex: '#d9d9d9' },
  gray: { name: 'Gray', hex: '#a9a9a9' },
  ink: { name: 'Ink', hex: '#1e1e1e' },
  mint: { name: 'Mint', hex: '#a6d6ca' },
  periwinkle: { name: 'Periwinkle', hex: '#b9c1e8' },
  ecru: { name: 'Ecru', hex: '#ebe7db' },
  charcoal: { name: 'Charcoal', hex: '#1d2122' },
  sage: { name: 'Sage Ecru', hex: '#dbdcce' },
  cream: { name: 'Cream', hex: '#eae8d9' },
}

export const CATEGORIES = ['Men', 'Women', 'Kid']
export const TYPES = ['T-shirts', 'Hoodies', 'Jackets', 'Pants', 'Shorts', 'Dresses', 'Accessories']
export const SIZES = ['XS', 'S', 'M', 'L', 'XL']

const DESC =
  'Mock description. Replace this text with the real product copy. Soft, mid-weight fabric with a relaxed everyday fit.'

function make(id, name, category, type, price, colorKeys, isNew = false) {
  const colors = colorKeys.map((k) => COLORS[k])
  const bg = colors[0].hex
  const dark = ['#1e1e1e', '#1d2122'].includes(bg.toLowerCase())
  const fg = dark ? '#d9d9d9' : '#5e5e5e'
  return {
    id,
    name,
    category,
    type,
    price,
    colors,
    sizes: SIZES,
    isNew,
    description: DESC,
    image: placeholder(name, bg, fg),
    gallery: [0, 1, 2, 3].map((i) => placeholder(`${name} ${i + 1}`, colors[i % colors.length].hex, fg)),
  }
}

export const products = [
  make('1', 'Oversized tee', 'Men', 'T-shirts', 39, ['silver', 'ink', 'ecru'], true),
  make('2', 'Heavy hoodie', 'Men', 'Hoodies', 89, ['charcoal', 'gray'], true),
  make('3', 'Linen shirt', 'Men', 'T-shirts', 59, ['sage', 'cream', 'periwinkle']),
  make('4', 'Utility jacket', 'Men', 'Jackets', 139, ['ink', 'sage']),
  make('5', 'Relaxed pants', 'Men', 'Pants', 79, ['ecru', 'charcoal']),
  make('6', 'Cotton shorts', 'Men', 'Shorts', 49, ['mint', 'silver']),
  make('7', 'Ribbed tank', 'Women', 'T-shirts', 35, ['cream', 'ink'], true),
  make('8', 'Wrap dress', 'Women', 'Dresses', 119, ['periwinkle', 'mint']),
  make('9', 'Cropped hoodie', 'Women', 'Hoodies', 79, ['gray', 'cream']),
  make('10', 'Wide-leg pants', 'Women', 'Pants', 85, ['charcoal', 'sage']),
  make('11', 'Quilted jacket', 'Women', 'Jackets', 149, ['ecru', 'ink']),
  make('12', 'Canvas tote', 'Women', 'Accessories', 29, ['cream']),
  make('13', 'Kids graphic tee', 'Kid', 'T-shirts', 25, ['mint', 'periwinkle'], true),
  make('14', 'Kids zip hoodie', 'Kid', 'Hoodies', 55, ['gray', 'ink']),
  make('15', 'Kids joggers', 'Kid', 'Pants', 39, ['charcoal', 'silver']),
  make('16', 'Kids shorts', 'Kid', 'Shorts', 29, ['sage', 'mint']),
]

export const getProduct = (id) => products.find((p) => p.id === String(id))
