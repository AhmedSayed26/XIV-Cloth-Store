import Skeleton from './Skeleton.jsx'

export default function ProductDetailSkeleton() {
  return (
    <div className="page detail">
      <Skeleton className="skeleton--line" />
      <div className="detail__main">
        <div className="detail__gallery">
          <div className="thumb-list">
            <Skeleton className="thumb detail-skeleton__thumb" />
            <Skeleton className="thumb detail-skeleton__thumb" />
            <Skeleton className="thumb detail-skeleton__thumb" />
          </div>
          <Skeleton className="detail-skeleton__hero" />
        </div>
        <div className="detail-skeleton__info">
          <Skeleton className="skeleton--line" />
          <Skeleton className="skeleton--line-sm" />
          <Skeleton className="skeleton--line" />
          <Skeleton className="skeleton--line" />
        </div>
      </div>
    </div>
  )
}
