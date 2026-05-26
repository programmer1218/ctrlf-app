import { useQuery } from '@tanstack/react-query'
import { Zap } from 'lucide-react'
import axiosClient from '../api/axiosClient'
import SEOHead from '../components/common/SEOHead'
import ProductCard from '../components/product/ProductCard'
import FilterSidebar from '../components/search/FilterSidebar'

export default function Deals() {
  const { data, isLoading } = useQuery({
    queryKey: ['deals'],
    queryFn: async () => {
      const { data } = await axiosClient.get('/products', { params: { sort: 'discount' } })
      return data
    },
    placeholderData: [],
  })

  return (
    <>
      <SEOHead title="Best Deals Today" description="Biggest discounts across Amazon, Flipkart and Snapdeal — updated daily." />

      <div className="bg-ink-900 text-white py-10 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <Zap size={28} className="text-brand-400" fill="currentColor" />
          <div>
            <h1 className="font-display font-800 text-3xl">Today's best deals</h1>
            <p className="font-body text-ink-400 text-sm mt-0.5">Biggest discounts across all platforms — refreshed daily</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex gap-6">
        <aside className="hidden md:block w-64 shrink-0"><FilterSidebar /></aside>
        <div className="flex-1 min-w-0">
          {isLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="card animate-pulse">
                  <div className="aspect-square bg-ink-100" />
                  <div className="p-4 space-y-2">
                    <div className="h-3 bg-ink-100 rounded w-3/4" />
                    <div className="h-5 bg-ink-100 rounded w-1/2 mt-3" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {(data || []).map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
