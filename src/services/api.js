const DEFAULT_BASE =
  import.meta.env.VITE_API_URL ?? 'https://dummyjson.com'

/**
 * @param {string} [path]
 * @returns {Promise<unknown>}
 */
async function requestJson(path = '') {
  const url = path.startsWith('http') ? path : `${DEFAULT_BASE}${path}`
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status} ${res.statusText}`)
  }
  return res.json()
}

/**
 * Example: fetch a small product list for demos / home screen.
 * @returns {Promise<{ products: Array<Record<string, unknown>> }>}
 */
export async function fetchProducts() {
  return requestJson('/products?limit=6')
}
