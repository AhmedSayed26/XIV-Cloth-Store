import Skeleton from './Skeleton.jsx'

export default function ProductCardSkeleton({ variant, count = 3 }) {
  return Array.from({ length: count }, (_, i) => (
    <article key={i} className={`product-card${variant ? ` product-card--${variant}` : ''}`}>
      <Skeleton className="product-card__media" />
      <Skeleton className="skeleton--line" />
      <Skeleton className="skeleton--line-sm" />
    </article>
  ))
}
