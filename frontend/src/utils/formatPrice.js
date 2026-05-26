/**
 * Format a number as Indian Rupees
 * e.g. 149999 → "₹1,49,999"
 */
export function formatPrice(amount) {
  if (amount == null) return '—'
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

/**
 * Calculate discount percentage
 */
export function calcDiscount(original, current) {
  if (!original || original <= current) return 0
  return Math.round(((original - current) / original) * 100)
}

/**
 * Format large numbers for display (e.g. 12500 → 12.5K)
 */
export function formatCount(n) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`
  return String(n)
}
