import { Link } from 'react-router-dom'
import { Heart, ExternalLink } from 'lucide-react'
import StarRating from '../common/StarRating'
import PriceBadge from '../common/PriceBadge'
import { useWishlistStore } from '../../store/wishlistStore'
import { PLATFORM_META, buildTrackedUrl, getCheapestOffer } from '../../utils/affiliateLink'
import clsx from 'clsx'

export default function ProductCard({ product, className = '' }) {
  const { toggle, isInWishlist } = useWishlistStore()
  const wishlisted = isInWishlist(product._id)

  const cheapest = getCheapestOffer(product.offers)
  const meta = PLATFORM_META[cheapest?.platform] || PLATFORM_META.amazon

  const handleBuyNow = (e) => {
    e.preventDefault()
    if (cheapest) window.open(buildTrackedUrl(cheapest._id), '_blank', 'noopener,noreferrer')
  }

  return (
    <article
      className={clsx(
        'card group flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-ink-200',
        className
      )}
    >
      {/* Image */}
      <Link to={`/product/${product.slug}`} className="block relative overflow-hidden bg-ink-50">
        <div className="aspect-square">
          <img
            src={product.imageUrl || '/placeholder-product.png'}
            alt={product.title}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>

        {/* Discount badge */}
        {cheapest?.discountPercent > 0 && (
          <div className="absolute top-2 left-2 bg-green-500 text-white text-xs font-body font-medium px-2 py-0.5 rounded-full">
            {cheapest.discountPercent}% off
          </div>
        )}

        {/* Trending badge */}
        {product.isTrending && (
          <div className="absolute top-2 right-10 bg-brand-500 text-white text-xs font-body font-medium px-2 py-0.5 rounded-full">
            Trending
          </div>
        )}

        {/* Wishlist button */}
        <button
          onClick={(e) => {
            e.preventDefault()
            toggle(product._id)
          }}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={clsx(
            'absolute top-2 right-2 p-1.5 rounded-full bg-white border transition-all duration-150',
            wishlisted
              ? 'text-red-500 border-red-200 bg-red-50'
              : 'text-ink-400 border-ink-200 hover:text-red-500 hover:border-red-200'
          )}
        >
          <Heart size={14} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        {/* Platform badge */}
        {cheapest && (
          <div className="mb-2">
            <span
              className={clsx(
                'inline-flex items-center gap-1 text-xs font-body font-medium px-2 py-0.5 rounded-full border',
                meta.bg, meta.color, meta.border
              )}
            >
              <span className={clsx('w-1.5 h-1.5 rounded-full', meta.dot)} />
              Best on {meta.label}
            </span>
          </div>
        )}

        {/* Title */}
        <Link to={`/product/${product.slug}`} className="flex-1 mb-2">
          <h3 className="font-body text-sm font-medium text-ink-800 leading-snug line-clamp-2 hover:text-brand-600 transition-colors">
            {product.title}
          </h3>
        </Link>

        {/* Rating */}
        <StarRating rating={product.avgRating} count={product.reviewCount} className="mb-3" />

        {/* Price */}
        {cheapest ? (
          <PriceBadge price={cheapest.price} originalPrice={cheapest.originalPrice} size="md" />
        ) : (
          <p className="text-sm font-body text-ink-400">Price unavailable</p>
        )}

        {/* Compare prices link */}
        {product.offers?.length > 1 && (
          <Link
            to={`/product/${product.slug}`}
            className="text-xs font-body text-brand-600 hover:underline mt-1"
          >
            Compare {product.offers.length} prices
          </Link>
        )}

        {/* Delivery info */}
        {cheapest?.deliveryInfo && (
          <p className="text-xs font-body text-ink-400 mt-1">{cheapest.deliveryInfo}</p>
        )}

        {/* Buy Now button */}
        {cheapest && (
          <button
            onClick={handleBuyNow}
            className="mt-3 flex items-center justify-center gap-1.5 w-full py-2 bg-brand-500 text-white text-sm font-body font-medium rounded-xl hover:bg-brand-600 active:scale-95 transition-all duration-150"
          >
            Buy Now
            <ExternalLink size={13} />
          </button>
        )}
      </div>
    </article>
  )
}
