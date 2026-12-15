export default function NotFound() {
  return (
    <section
      className={`not-found`}
      aria-labelledby="not-found-title"
    >
      <div className="not-found__copy">
         <p className="not-found__brand type-heading">XIV</p>
        <p className="not-found__kicker type-text-sm">Error 404</p>
        <h1 id="not-found-title" className="type-display not-found__title">
          Page
          <br />
          not found
        </h1>
        <p className="not-found__text type-body-light">
          this look isn’t in the collection. the page you asked for doesn’t exist, or it has been moved to a new season.
        </p>
        {/* <button onClick={() => navigate('/')} className="btn btn--lg btn--text-lg btn--with-arrow not-found__cta">Go back</button> */}
      </div>

        <div className="not-found__panel" aria-hidden="true">
          <span className="not-found__code">404</span>
          <span className="not-found__code-label">Page not found</span>
        </div>
    </section>
  )
}
