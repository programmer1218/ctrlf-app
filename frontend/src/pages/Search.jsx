import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { SlidersHorizontal } from 'lucide-react'
import axiosClient from '../api/axiosClient'
import SEOHead from '../components/common/SEOHead'
import ProductCard from '../components/product/ProductCard'
import FilterSidebar from '../components/search/FilterSidebar'

export default function Search() {
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q') || ''
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selected, setSelected] = useState({})

  const { data, isLoading } = useQuery({
    queryKey: ['search', q, selected],
    queryFn: async () => {
      const { data } = await axiosClient.get('/products', {
        params: {
          q,
          fit: selected.fit?.join(',') || undefined,
          sleeve: selected.sleeve?.join(',') || undefined,
          design: selected.design?.join(',') || undefined,
          fabric: selected.fabric?.join(',') || undefined,
        },
      })
      return data
    },
    enabled: !!q,
    placeholderData: [],
  })

  const products = data || []

  return (
    <>
      <SEOHead title={q ? `"${q}" — Price Comparison` : 'Search T-Shirts'} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display font-800 text-2xl text-ink-900">
              {q ? <>Results for <span className="text-brand-500">"{q}"</span></> : 'Search T-Shirts'}
            </h1>
            {!isLoading && <p className="font-body text-sm text-ink-500 mt-1">{products.length} products found</p>}
          </div>
          <button onClick={() => setSidebarOpen(true)} className="md:hidden btn-secondary py-2 px-4 text-sm">
            <SlidersHorizontal size={15} /> Filters
          </button>
        </div>

        <div className="flex gap-6">
          <aside className="hidden md:block w-64 shrink-0">
            <FilterSidebar selected={selected} onChange={setSelected} />
          </aside>

          {sidebarOpen && (
            <div className="fixed inset-0 z-50 md:hidden">
              <div className="absolute inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
              <div className="absolute right-0 top-0 bottom-0 w-80 bg-white overflow-y-auto">
                <FilterSidebar selected={selected} onChange={setSelected} onClose={() => setSidebarOpen(false)} />
              </div>
            </div>
          )}

          <div className="flex-1 min-w-0">
            {isLoading ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className="card animate-pulse">
                    <div className="aspect-square bg-ink-100" />
                    <div className="p-4 space-y-2">
                      <div className="h-3 bg-ink-100 rounded w-3/4" />
                      <div className="h-5 bg-ink-100 rounded w-2/3 mt-3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <p className="font-display font-700 text-xl text-ink-700 mb-2">No T-shirts found</p>
                <p className="font-body text-sm text-ink-500">Try adjusting your filters or search term.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((product) => <ProductCard key={product._id} product={product} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
