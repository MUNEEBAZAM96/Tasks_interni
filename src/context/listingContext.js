import { createContext } from 'react'

/** @type {import('react').Context<import('./listingTypes').ListingContextValue | null>} */
export const ListingContext = createContext(null)
