import { useSearchParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Plus, X } from 'lucide-react'
import axiosClient from '../api/axiosClient'
import SEOHead from '../components/common/SEOHead'
import PriceCompareTable from '../components/product/PriceCompareTable'
import StarRating from '../components/common/StarRating'
import { formatPrice } from '../utils/formatPrice'
import { getCheapestOffer } from '../utils/affiliateLink'

export default function Compare() {
  const [searchParams, setSearchParams] = useSearchParams()
  const ids = searchParams.get('ids')?.split(',').filter(Boolean) || []

  const { data: products, isLoading } = useQuery({
    queryKey: ['compare', ids.join(',')],
    queryFn: async () => {
      const { data } = await axiosClient.get(`/products/compare?ids=${ids.join(',')}`)
      return data
    },
    enabled: ids.length > 0,
    placeholderData: [],
  })

  const removeProduct = (id) => {
    const newIds = ids.filter((i) => i !== id)
    setSearchParams(newIds.length ? { ids: newIds.join(',') } : {})
  }

  if (ids.length === 0) return (
    <div className="max-w-7xl mx-auto px-6 py-24 text-center">
      <SEOHead title="Compare Products" />
      <h1 className="font-display font-800 text-3xl text-ink-900 mb-3">Compare products</h1>
      <p className="font-body text-ink-500 mb-6">Add products from search or product pages to compare them side-by-side.</p>
      <Link to="/" className="btn-primary">Browse products</Link>
    </div>
  )

  return (
    <>
      <SEOHead title="Compare Products" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="font-display font-800 text-2xl text-ink-900 mb-6">Comparing {ids.length} products</h1>

        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {ids.map((id) => <div key={id} className="card aspect-square animate-pulse bg-ink-100" />)}
          </div>
        ) : (
          <>
            {/* Product thumbnails */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {(products || []).map((p) => {
                const cheapest = getCheapestOffer(p.offers || [])
                return (
                  <div key={p._id} className="card p-4 relative">
                    <button onClick={() => removeProduct(p._id)} className="absolute top-2 right-2 p-1 rounded-full hover:bg-ink-100 text-ink-400">
                      <X size={14} />
                    </button>
                    <img src={p.imageUrl} alt={p.title} className="w-full aspect-square object-contain mb-3" />
                    <h3 className="font-body text-xs font-medium text-ink-800 line-clamp-2 mb-1">{p.title}</h3>
                    <StarRating rating={p.avgRating} size={12} className="mb-1" />
                    {cheapest && <p className="font-display font-700 text-base text-ink-900">{formatPrice(cheapest.price)}</p>}
                  </div>
                )
              })}
              {ids.length < 4 && (
                <Link to="/search" className="card flex flex-col items-center justify-center gap-2 text-ink-400 hover:text-brand-500 hover:border-brand-200 transition-colors min-h-[180px]">
                  <Plus size={24} />
                  <span className="text-xs font-body">Add product</span>
                </Link>
              )}
            </div>

            {/* Full compare tables per product */}
            <div className="space-y-6">
              {(products || []).map((p) => (
                <div key={p._id}>
                  <h2 className="font-display font-700 text-base text-ink-800 mb-2">{p.title}</h2>
                  <PriceCompareTable offers={p.offers || []} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  )
}
