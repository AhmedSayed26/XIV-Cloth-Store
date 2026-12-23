import Skeleton from './Skeleton.jsx'
import ProductCardSkeleton from './ProductCardSkeleton.jsx'

export default function HomeSkeleton() {
  return (
    <div className="page home" aria-busy="true" aria-label="Loading home page">
      <section className="home__hero">
        <div className="home__hero-copy">
          <div className="home__cats home-skeleton__cats">
            <Skeleton className="home-skeleton__cat" />
            <Skeleton className="home-skeleton__cat" />
            <Skeleton className="home-skeleton__cat" />
          </div>

          <div className="home__search">
            <Skeleton className="home-skeleton__search" />
          </div>

          <div className="home__headline home-skeleton__headline">
            <Skeleton className="home-skeleton__title" />
            <Skeleton className="home-skeleton__title home-skeleton__title--short" />
            <Skeleton className="home-skeleton__subtitle" />
          </div>

          <div className="home__hero-actions">
            <Skeleton className="home-skeleton__cta" />
            <div className="arrow-group">
              <Skeleton className="home-skeleton__arrow" />
              <Skeleton className="home-skeleton__arrow" />
            </div>
          </div>
        </div>

        <div className="home__hero-gallery">
          <Skeleton className="home__hero-frame home__hero-frame--skeleton" />
          <Skeleton className="home__hero-frame home__hero-frame--skeleton" />
        </div>
      </section>

      <section className="home__section">
        <div className="section-head">
          <Skeleton className="home-skeleton__section-title" />
          <Skeleton className="home-skeleton__link" />
        </div>
        <div className="home__row">
          <ProductCardSkeleton count={3} variant="new-week" />
        </div>
      </section>

      <section className="home__approach">
        <div className="home__approach-copy home-skeleton__approach-copy">
          <Skeleton className="home-skeleton__approach-title" />
          <Skeleton className="home-skeleton__text" />
          <Skeleton className="home-skeleton__text home-skeleton__text--short" />
        </div>
        <div className="home__approach-grid">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton
              key={i}
              className={`home__approach-frame home__approach-frame--${i + 1} home__approach-frame--skeleton`}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
