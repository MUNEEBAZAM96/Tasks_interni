/**
 * @typedef {'price-asc' | 'price-desc' | 'name' | ''} SortOption
 */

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
 * @property {import('./listingTypes').SortOption} sortBy
 * @property {(v: import('./listingTypes').SortOption) => void} setSortBy
 * @property {boolean} hasMore
 * @property {() => void} loadMore
 * @property {() => void} refetch
 * @property {number} totalFiltered
 */

export {}
