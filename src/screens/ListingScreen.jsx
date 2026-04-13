import { useEffect, useRef } from 'react'
import { ProductCard } from '../components/ProductCard'
import { useListing } from '../context/ListingContext'
import './ListingScreen.css'

/**
 * @param {{ onBack?: () => void }} props
 */
export function ListingScreen({ onBack }) {
  const {
    visibleItems,
    loading,
    error,
    search,
    setSearch,
    sortBy,
    setSortBy,
    hasMore,
    loadMore,
    refetch,
    totalFiltered,
    isSearchPending,
  } = useListing()

  const sentinelRef = useRef(/** @type {HTMLDivElement | null} */ (null))

  useEffect(() => {
    const el = sentinelRef.current
    if (!el || !hasMore || loading) return

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) loadMore()
      },
      { rootMargin: '120px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [hasMore, loadMore, loading, visibleItems.length])

  return (
    <div className="listing-screen">
      <div className="listing-screen__top">
        {onBack ? (
          <button type="button" className="listing-screen__back" onClick={onBack}>
            ← Home
          </button>
        ) : null}
        <div className="listing-screen__intro">
          <h2 className="listing-screen__heading">Vehicle listings</h2>
          <p className="listing-screen__sub">
            Task 1: Faker-powered mock API, Context, search, sort &amp; infinite
            scroll.
          </p>
        </div>
      </div>

      <div className="listing-screen__toolbar">
        <label className="listing-screen__field">
          <span className="listing-screen__label">Search by name</span>
          <input
            type="search"
            className="listing-screen__input"
            placeholder="Search vehicles…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            autoComplete="off"
            aria-busy={isSearchPending}
          />
          {isSearchPending ? (
            <span className="listing-screen__pending">Debouncing…</span>
          ) : null}
        </label>

        <label className="listing-screen__field listing-screen__field--sort">
          <span className="listing-screen__label">Sort</span>
          <select
            className="listing-screen__select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort listings"
          >
            <option value="">Default order</option>
            <option value="price-asc">Price: low → high</option>
            <option value="price-desc">Price: high → low</option>
            <option value="name">Name (A–Z)</option>
          </select>
        </label>
      </div>

      {loading ? (
        <div className="listing-screen__state" role="status" aria-live="polite">
          <span className="listing-screen__spinner" aria-hidden="true" />
          <p className="listing-screen__state-text">Loading listings…</p>
        </div>
      ) : null}

      {error && !loading ? (
        <div className="listing-screen__state listing-screen__state--error">
          <p className="listing-screen__state-text">{error}</p>
          <button type="button" className="listing-screen__retry" onClick={refetch}>
            Try again
          </button>
        </div>
      ) : null}

      {!loading && !error && totalFiltered === 0 ? (
        <div className="listing-screen__state">
          <p className="listing-screen__state-text">No results found.</p>
          <p className="listing-screen__hint">Try a different search term.</p>
        </div>
      ) : null}

      {!loading && !error && totalFiltered > 0 ? (
        <>
          <p className="listing-screen__count">
            Showing {visibleItems.length} of {totalFiltered}
          </p>
          <ul className="listing-screen__grid">
            {visibleItems.map((item) => (
              <li key={item.id} className="listing-screen__cell">
                <ProductCard item={item} />
              </li>
            ))}
          </ul>
          {hasMore ? (
            <div ref={sentinelRef} className="listing-screen__sentinel" />
          ) : null}
          {!hasMore && visibleItems.length > 0 ? (
            <p className="listing-screen__end">All items loaded</p>
          ) : null}
        </>
      ) : null}
    </div>
  )
}
