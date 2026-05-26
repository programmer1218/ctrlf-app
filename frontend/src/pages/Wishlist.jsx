import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useWishlistStore } from '../store/wishlistStore'
import { useAuthStore } from '../store/authStore'
import SEOHead from '../components/common/SEOHead'
import ProductCard from '../components/product/ProductCard'

export default function Wishlist() {
  const { user } = useAuthStore()
  const { items, fetchWishlist } = useWishlistStore()

  useEffect(() => { if (user) fetchWishlist() }, [user])

  if (!user) return (
    <div className="max-w-7xl mx-auto px-6 py-24 text-center">
      <Heart size={48} className="text-ink-200 mx-auto mb-4" />
      <h1 className="font-display font-800 text-2xl text-ink-800 mb-2">Login to see your wishlist</h1>
      <p className="font-body text-sm text-ink-500 mb-6">Save products you love and compare prices anytime.</p>
      <Link to="/login" className="btn-primary">Login now</Link>
    </div>
  )

  return (
    <>
      <SEOHead title="My Wishlist" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Heart size={22} className="text-brand-500" fill="currentColor" />
          <h1 className="font-display font-800 text-2xl text-ink-900">My wishlist</h1>
          <span className="badge bg-ink-100 text-ink-600">{items.length}</span>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <Heart size={48} className="text-ink-200 mx-auto mb-4" />
            <p className="font-display font-700 text-xl text-ink-700 mb-2">Your wishlist is empty</p>
            <p className="font-body text-sm text-ink-500 mb-6">Browse products and tap the heart icon to save them here.</p>
            <Link to="/" className="btn-primary">Explore deals</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {items.map((item) => (
              <ProductCard key={item._id || item.productId} product={item.product || item} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
