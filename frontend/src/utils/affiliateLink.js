const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

/**
 * Build a tracked redirect URL through our backend.
 * The backend logs the click and 302-redirects to the real affiliate URL.
 */
export function buildTrackedUrl(clickId) {
  return `${API_BASE}/affiliate/redirect/${clickId}`
}

/**
 * Platform display metadata
 */
export const PLATFORM_META = {
  amazon: {
    label: 'Amazon',
    color: 'text-amber-700',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    dot: 'bg-amber-400',
  },
  flipkart: {
    label: 'Flipkart',
    color: 'text-blue-700',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    dot: 'bg-blue-500',
  },
  snapdeal: {
    label: 'Snapdeal',
    color: 'text-red-700',
    bg: 'bg-red-50',
    border: 'border-red-200',
    dot: 'bg-red-500',
  },
}

/**
 * Get the cheapest offer from an array of offers
 */
export function getCheapestOffer(offers = []) {
  return offers.reduce((min, o) => (!min || o.price < min.price ? o : min), null)
}
