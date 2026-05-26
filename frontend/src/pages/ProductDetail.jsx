import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Heart, Share2, ChevronRight, ImageOff } from 'lucide-react'
import { useState } from 'react'
import axiosClient from '../api/axiosClient'
import SEOHead from '../components/common/SEOHead'
import StarRating from '../components/common/StarRating'
import PriceCompareTable from '../components/product/PriceCompareTable'
import BuyNowButton from '../components/product/BuyNowButton'
import { useWishlistStore } from '../store/wishlistStore'
import { getCheapestOffer } from '../utils/affiliateLink'
import { formatPrice } from '../utils/formatPrice'
import toast from 'react-hot-toast'
import clsx from 'clsx'

export default function ProductDetail() {
  const { slug } = useParams()
  const { toggle, isInWishlist } = useWishlistStore()
  const [imgError, setImgError] = useState(false)

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', slug],
    queryFn: async () => {
      const { data } = await axiosClient.get(`/products/${slug}`)
      return data
    },
  })

  if (isLoading) return <ProductDetailSkeleton />
  if (!product) return (
    <div className="max-w-7xl mx-auto px-6 py-20 text-center">
      <p className="font-display font-700 text-2xl text-ink-700">Product not found</p>
      <Link to="/" className="btn-primary mt-6 inline-flex">Back to home</Link>
    </div>
  )

  const cheapest = getCheapestOffer(product.offers || [])
  const wishlisted = isInWishlist(product._id)

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: product.title, url: window.location.href })
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied to clipboard')
    }
  }

  return (
    <>
      <SEOHead
        title={product.title}
        description={`Compare prices for ${product.title} on Amazon, Flipkart & Snapdeal. Best price: ${cheapest ? formatPrice(cheapest.price) : 'Check now'}`}
        image={product.imageUrl}
        type="product"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs font-body text-ink-400 mb-6 flex-wrap">
          <Link to="/" className="hover:text-ink-700 transition-colors">Home</Link>
          <ChevronRight size={12} />
          {product.category && (
            <>
              <Link
                to={`/category/${product.category.slug}`}
                className="hover:text-ink-700 transition-colors"
              >
                {product.category.name}
              </Link>
              <ChevronRight size={12} />
            </>
          )}
          <span className="text-ink-600 line-clamp-1">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
          {/* Product image */}
          <div className="card aspect-square flex items-center justify-center p-8 bg-ink-50">
            {!imgError && product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.title}
                className="max-w-full max-h-full object-contain"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="flex flex-col items-center gap-3 text-ink-300">
                <ImageOff size={48} />
                <span className="text-sm font-body">Image unavailable</span>
              </div>
            )}
          </div>

          {/* Product info */}
          <div className="flex flex-col">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-3">
              {product.isTrending && (
                <span className="badge bg-brand-50 text-brand-700 border border-brand-200">
                  Trending
                </span>
              )}
              {product.tags?.map((tag) => (
                <span key={tag} className="badge bg-ink-50 text-ink-600 border border-ink-200">
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-display font-800 text-2xl md:text-3xl text-ink-900 leading-tight mb-3 text-balance">
              {product.title}
            </h1>

            <StarRating
              rating={product.avgRating}
              count={product.reviewCount}
              size={16}
              className="mb-4"
            />

            {/* Best price summary */}
            {cheapest && (
              <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 mb-5">
                <p className="text-xs font-body text-green-700 font-medium mb-1">
                  Best price across platforms
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-800 text-3xl text-green-900">
                    {formatPrice(cheapest.price)}
                  </span>
                  {cheapest.originalPrice > cheapest.price && (
                    <>
                      <span className="font-body text-green-600 line-through text-base">
                        {formatPrice(cheapest.originalPrice)}
                      </span>
                      <span className="discount-badge">{cheapest.discountPercent}% off</span>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Buy now buttons for each platform */}
            <div className="flex flex-col gap-3 mb-5">
              {(product.offers || []).map((offer) => (
                <BuyNowButton key={offer._id} offer={offer} size="lg" />
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => toggle(product._id)}
                className={clsx(
                  'flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-body font-medium transition-all',
                  wishlisted
                    ? 'bg-red-50 border-red-200 text-red-600 hover:bg-red-100'
                    : 'bg-white border-ink-200 text-ink-700 hover:border-ink-400'
                )}
              >
                <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
                {wishlisted ? 'Saved' : 'Save'}
              </button>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-ink-200 bg-white text-sm font-body font-medium text-ink-700 hover:border-ink-400 transition-all"
              >
                <Share2 size={16} />
                Share
              </button>
            </div>

            {/* Description */}
            {product.description && (
              <div className="mt-6 pt-6 border-t border-ink-100">
                <h2 className="font-display font-700 text-base text-ink-900 mb-2">
                  About this product
                </h2>
                <p className="font-body text-sm text-ink-600 leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Price comparison table */}
        <div className="mb-10">
          <h2 className="font-display font-800 text-xl text-ink-900 mb-4">
            Compare prices
          </h2>
          <PriceCompareTable offers={product.offers || []} />
        </div>

        {/* Affiliate disclaimer */}
        <div className="bg-amber-50 border border-amber-100 rounded-xl px-5 py-4">
          <p className="text-xs font-body text-amber-800 leading-relaxed">
            <strong className="font-medium">Affiliate disclosure:</strong> Clicking "Buy Now"
            redirects you to the retailer's website. Ctrl+F may earn a commission from
            qualifying purchases. Prices shown are the last known prices and may have changed.
            Always verify the final price on the retailer's checkout page.
          </p>
        </div>
      </div>
    </>
  )
}

function ProductDetailSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="h-4 w-64 bg-ink-100 rounded animate-pulse mb-6" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="aspect-square bg-ink-100 rounded-2xl animate-pulse" />
        <div className="space-y-4">
          <div className="h-8 bg-ink-100 rounded animate-pulse w-3/4" />
          <div className="h-4 bg-ink-100 rounded animate-pulse w-1/2" />
          <div className="h-16 bg-ink-100 rounded-xl animate-pulse" />
          <div className="h-12 bg-ink-100 rounded-xl animate-pulse" />
          <div className="h-12 bg-ink-100 rounded-xl animate-pulse" />
        </div>
      </div>
    </div>
  )
}
