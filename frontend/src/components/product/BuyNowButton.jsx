import { ExternalLink, Loader2 } from 'lucide-react'
import { useState } from 'react'
import { buildTrackedUrl, PLATFORM_META } from '../../utils/affiliateLink'
import { formatPrice } from '../../utils/formatPrice'
import clsx from 'clsx'

export default function BuyNowButton({ offer, size = 'md', className = '' }) {
  const [loading, setLoading] = useState(false)
  const meta = PLATFORM_META[offer.platform] || PLATFORM_META.amazon

  const handleClick = async () => {
    setLoading(true)
    const url = buildTrackedUrl(offer._id)
    // Small delay so the loading state is visible
    setTimeout(() => {
      window.open(url, '_blank', 'noopener,noreferrer')
      setLoading(false)
    }, 300)
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={clsx(
        'inline-flex items-center justify-center gap-2 font-body font-medium rounded-xl transition-all active:scale-95 disabled:opacity-70',
        size === 'lg' && 'px-6 py-3.5 text-base',
        size === 'md' && 'px-5 py-2.5 text-sm',
        size === 'sm' && 'px-3 py-2 text-xs',
        'bg-brand-500 text-white hover:bg-brand-600',
        className
      )}
    >
      {loading ? (
        <Loader2 size={size === 'lg' ? 18 : 15} className="animate-spin" />
      ) : (
        <>
          <span>
            Buy on {meta.label}
            {offer.price && ` · ${formatPrice(offer.price)}`}
          </span>
          <ExternalLink size={size === 'lg' ? 16 : 13} />
        </>
      )}
    </button>
  )
}
