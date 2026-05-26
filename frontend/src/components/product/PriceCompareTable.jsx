import { ExternalLink, Check, X, Truck, Star } from 'lucide-react'
import { formatPrice } from '../../utils/formatPrice'
import { buildTrackedUrl, PLATFORM_META } from '../../utils/affiliateLink'
import clsx from 'clsx'

const PLATFORMS = ['amazon', 'flipkart', 'snapdeal']

export default function PriceCompareTable({ offers = [] }) {
  // Index offers by platform
  const byPlatform = {}
  offers.forEach((o) => {
    if (!byPlatform[o.platform]) byPlatform[o.platform] = o
    else if (o.price < byPlatform[o.platform].price) byPlatform[o.platform] = o
  })

  // Find the lowest price for highlighting
  const prices = PLATFORMS.map((p) => byPlatform[p]?.price).filter(Boolean)
  const lowestPrice = prices.length ? Math.min(...prices) : null

  const handleBuy = (offer) => {
    window.open(buildTrackedUrl(offer._id), '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="card overflow-hidden">
      <div className="px-5 py-4 border-b border-ink-100">
        <h2 className="font-display font-700 text-lg text-ink-900">Price comparison</h2>
        <p className="text-xs font-body text-ink-400 mt-0.5">
          Prices refreshed daily. Click "Buy Now" to go to the platform.
        </p>
      </div>

      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-ink-50">
              <th className="text-left px-5 py-3 text-xs font-body font-medium text-ink-500 uppercase tracking-wider w-32">
                Platform
              </th>
              <th className="text-right px-5 py-3 text-xs font-body font-medium text-ink-500 uppercase tracking-wider">
                Price
              </th>
              <th className="text-right px-5 py-3 text-xs font-body font-medium text-ink-500 uppercase tracking-wider">
                Discount
              </th>
              <th className="text-center px-5 py-3 text-xs font-body font-medium text-ink-500 uppercase tracking-wider">
                Rating
              </th>
              <th className="text-center px-5 py-3 text-xs font-body font-medium text-ink-500 uppercase tracking-wider">
                Delivery
              </th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-50">
            {PLATFORMS.map((platform) => {
              const offer = byPlatform[platform]
              const meta = PLATFORM_META[platform]
              const isBest = offer && offer.price === lowestPrice

              return (
                <tr
                  key={platform}
                  className={clsx(
                    'transition-colors',
                    isBest ? 'bg-green-50' : 'hover:bg-ink-50'
                  )}
                >
                  {/* Platform */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={clsx(
                          'w-2 h-2 rounded-full',
                          offer ? meta.dot : 'bg-ink-300'
                        )}
                      />
                      <span
                        className={clsx(
                          'font-body text-sm font-medium',
                          offer ? 'text-ink-800' : 'text-ink-400'
                        )}
                      >
                        {meta.label}
                      </span>
                      {isBest && (
                        <span className="discount-badge text-[10px] py-0 px-2">Best</span>
                      )}
                    </div>
                  </td>

                  {/* Price */}
                  <td className="px-5 py-4 text-right">
                    {offer ? (
                      <div>
                        <div className="font-display font-700 text-base text-ink-900">
                          {formatPrice(offer.price)}
                        </div>
                        {offer.originalPrice > offer.price && (
                          <div className="text-xs font-body text-ink-400 line-through">
                            {formatPrice(offer.originalPrice)}
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="text-sm font-body text-ink-300">Not listed</span>
                    )}
                  </td>

                  {/* Discount */}
                  <td className="px-5 py-4 text-right">
                    {offer?.discountPercent > 0 ? (
                      <span className="discount-badge">{offer.discountPercent}% off</span>
                    ) : (
                      <span className="text-sm font-body text-ink-300">—</span>
                    )}
                  </td>

                  {/* Rating */}
                  <td className="px-5 py-4 text-center">
                    {offer?.rating ? (
                      <div className="flex items-center justify-center gap-1">
                        <Star size={13} className="text-amber-400" fill="currentColor" />
                        <span className="text-sm font-body font-medium text-ink-700">
                          {offer.rating.toFixed(1)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-sm font-body text-ink-300">—</span>
                    )}
                  </td>

                  {/* Delivery */}
                  <td className="px-5 py-4 text-center">
                    {offer?.deliveryInfo ? (
                      <div className="flex items-center justify-center gap-1 text-xs font-body text-ink-600">
                        <Truck size={12} />
                        {offer.deliveryInfo}
                      </div>
                    ) : (
                      <span className="text-sm font-body text-ink-300">—</span>
                    )}
                  </td>

                  {/* Buy button */}
                  <td className="px-5 py-4">
                    {offer ? (
                      <button
                        onClick={() => handleBuy(offer)}
                        className={clsx(
                          'flex items-center gap-1.5 px-4 py-2 text-sm font-body font-medium rounded-xl transition-all active:scale-95 whitespace-nowrap',
                          isBest
                            ? 'bg-brand-500 text-white hover:bg-brand-600'
                            : 'bg-white border border-ink-200 text-ink-700 hover:border-ink-400'
                        )}
                      >
                        Buy Now
                        <ExternalLink size={12} />
                      </button>
                    ) : (
                      <span className="text-xs font-body text-ink-300">Unavailable</span>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile: stacked cards */}
      <div className="md:hidden divide-y divide-ink-100">
        {PLATFORMS.map((platform) => {
          const offer = byPlatform[platform]
          const meta = PLATFORM_META[platform]
          const isBest = offer && offer.price === lowestPrice

          return (
            <div
              key={platform}
              className={clsx('px-5 py-4', isBest ? 'bg-green-50' : '')}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={clsx('w-2 h-2 rounded-full', offer ? meta.dot : 'bg-ink-300')} />
                  <span className="font-body text-sm font-medium text-ink-800">{meta.label}</span>
                  {isBest && <span className="discount-badge text-[10px] py-0 px-2">Best price</span>}
                </div>
                {offer && (
                  <span className="font-display font-700 text-lg text-ink-900">
                    {formatPrice(offer.price)}
                  </span>
                )}
              </div>

              {offer ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs font-body text-ink-500">
                    {offer.discountPercent > 0 && (
                      <span className="discount-badge">{offer.discountPercent}% off</span>
                    )}
                    {offer.rating && (
                      <span className="flex items-center gap-0.5">
                        <Star size={11} className="text-amber-400" fill="currentColor" />
                        {offer.rating.toFixed(1)}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => handleBuy(offer)}
                    className="btn-primary py-1.5 px-3 text-xs"
                  >
                    Buy <ExternalLink size={11} />
                  </button>
                </div>
              ) : (
                <p className="text-xs font-body text-ink-400">Not listed on this platform</p>
              )}
            </div>
          )
        })}
      </div>

      {/* Disclaimer */}
      <div className="px-5 py-3 bg-ink-50 border-t border-ink-100">
        <p className="text-xs font-body text-ink-400">
          Prices may vary. As an affiliate, we earn from qualifying purchases. All prices are
          inclusive of taxes where applicable.
        </p>
      </div>
    </div>
  )
}
