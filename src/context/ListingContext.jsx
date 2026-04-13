import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { fetchListingItems } from '../services/listingData'

/** @typedef {'price-asc' | 'price-desc' | 'name' | ''} SortOption */

/**
 * @typedef {Object} ListingItem
 * @property {string} id
 * @property {string} title
 * @property {string} image
 * @property {number} price
 */

/**
 * @typedef {Object} ListingContextValue
 * @property {ListingItem[]} items
 * @property {ListingItem[]} visibleItems
 * @property {boolean} loading
 * @property {string | null} error
 * @property {string} search
 * @property {string} debouncedSearch
 * @property {boolean} isSearchPending
 * @property {(v: string) => void} setSearch
 * @property {SortOption} sortBy
 * @property {(v: SortOption) => void} setSortBy
 * @property {boolean} hasMore
 * @property {() => void} loadMore
 * @property {() => void} refetch
 * @property {number} totalFiltered
 */

/** @type {import('react').Context<ListingContextValue | null>} */
const ListingContext = createContext(null)

const PAGE_SIZE = 8
const DEBOUNCE_MS = 500

export function ListingProvider({ children }) {
  const [items, setItems] = useState(/** @type {ListingItem[]} */ ([]))
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(/** @type {string | null} */ (null))
  const [reloadKey, setReloadKey] = useState(0)

  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  /** @type {[SortOption, import('react').Dispatch<import('react').SetStateAction<SortOption>>]} */
  const [sortBy, setSortBy] = useState(/** @type {SortOption} */ (''))

  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search.trim())
    }, DEBOUNCE_MS)
    return () => clearTimeout(t)
  }, [search])

  const isSearchPending = search.trim() !== debouncedSearch

  useEffect(() => {
    const ac = new AbortController()
    let cancelled = false

    ;(async () => {
      setLoading(true)
      setError(null)
      setVisibleCount(PAGE_SIZE)
      try {
        const data = await fetchListingItems({ signal: ac.signal })
        if (!cancelled) setItems(data)
      } catch (e) {
        if (e instanceof DOMException && e.name === 'AbortError') return
        if (!cancelled) {
          setError(
            e instanceof Error ? e.message : 'Something went wrong. Try again.',
          )
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()

    return () => {
      cancelled = true
      ac.abort()
    }
  }, [reloadKey])

  const refetch = useCallback(() => {
    setReloadKey((k) => k + 1)
  }, [])

  const filteredSorted = useMemo(() => {
    let list = items
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase()
      list = list.filter((i) => i.title.toLowerCase().includes(q))
    }
    const sorted = [...list]
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    else if (sortBy === 'name')
      sorted.sort((a, b) => a.title.localeCompare(b.title))
    return sorted
  }, [items, debouncedSearch, sortBy])

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [debouncedSearch, sortBy, items.length])

  const visibleItems = useMemo(
    () => filteredSorted.slice(0, visibleCount),
    [filteredSorted, visibleCount],
  )

  const hasMore = visibleCount < filteredSorted.length

  const loadMore = useCallback(() => {
    setVisibleCount((c) =>
      Math.min(c + PAGE_SIZE, filteredSorted.length),
    )
  }, [filteredSorted.length])

  const value = useMemo(
    () => ({
      items,
      visibleItems,
      loading,
      error,
      search,
      debouncedSearch,
      isSearchPending,
      setSearch,
      sortBy,
      setSortBy,
      hasMore,
      loadMore,
      refetch,
      totalFiltered: filteredSorted.length,
    }),
    [
      items,
      visibleItems,
      loading,
      error,
      search,
      debouncedSearch,
      isSearchPending,
      sortBy,
      hasMore,
      loadMore,
      refetch,
      filteredSorted.length,
    ],
  )

  return (
    <ListingContext.Provider value={value}>{children}</ListingContext.Provider>
  )
}

export function useListing() {
  const ctx = useContext(ListingContext)
  if (!ctx) {
    throw new Error('useListing must be used within a ListingProvider')
  }
  return ctx
}
