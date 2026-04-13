import { faker } from '@faker-js/faker'

/**
 * @param {number} ms
 * @param {AbortSignal} [signal]
 */
function delay(ms, signal) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(resolve, ms)
    if (!signal) return
    const onAbort = () => {
      clearTimeout(t)
      reject(new DOMException('Aborted', 'AbortError'))
    }
    if (signal.aborted) {
      onAbort()
      return
    }
    signal.addEventListener('abort', onAbort, { once: true })
  })
}

/**
 * @param {number} count
 * @returns {Array<{ id: string; title: string; image: string; price: number }>}
 */
export function generateVehicleListings(count) {
  return Array.from({ length: count }, () => {
    const id = faker.string.uuid()
    return {
      id,
      title: `${faker.vehicle.manufacturer()} ${faker.vehicle.model()}`,
      image: faker.image.url({ width: 640, height: 420 }),
      price: faker.number.int({ min: 18_999, max: 124_999 }),
    }
  })
}

/**
 * Simulates an API: waits, then returns Faker-generated vehicle listings.
 *
 * @param {{ signal?: AbortSignal; itemCount?: number; latencyMs?: number }} [options]
 * @returns {Promise<Array<{ id: string; title: string; image: string; price: number }>>}
 */
export async function fetchListingItems(options = {}) {
  const { signal, itemCount = 28, latencyMs = 650 } = options
  await delay(latencyMs, signal)
  if (signal?.aborted) {
    throw new DOMException('Aborted', 'AbortError')
  }
  return generateVehicleListings(itemCount)
}
