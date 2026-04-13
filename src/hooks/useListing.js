import { useContext } from 'react'
import { ListingContext } from '../context/listingContext'

export function useListing() {
  const ctx = useContext(ListingContext)
  if (!ctx) {
    throw new Error('useListing must be used within a ListingProvider')
  }
  return ctx
}
