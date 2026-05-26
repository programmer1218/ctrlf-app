import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import axiosClient from '../api/axiosClient'
import SEOHead from '../components/common/SEOHead'
import ProductCard from '../components/product/ProductCard'
import FilterSidebar from '../components/search/FilterSidebar'

const CAT_META = {
  electronics: { label: 'Electronics', desc: 'Mobiles, laptops, TVs, cameras & more' },
  fashion: { label: 'T-Shirts', desc: 'Regular, slim, oversized & more fits' },
  home: { label: 'Home & Kitchen', desc: 'Furniture, décor, kitchen appliances' },
  beauty: { label: 'Beauty & Personal Care', desc: 'Skincare, makeup, grooming' },
  books: { label: 'Books', desc: 'Fiction, non-fiction, textbooks' },
  appliances: { label: 'Appliances', desc: 'ACs, washing machines, refrigerators' },
}

export default function Category() {
  const { slug } = useParams()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selected, setSelected] = useState({})
  const meta = CAT_META[slug] || { label: slug, desc: '' }

  const { data, isLoading } = useQuery({
    queryKey: ['category', slug, selected],
    queryFn: async () => {
      const { data } = await axiosClient.get(`/categories/${slug}/products`, {
        params: {
          fit: selected.fit?.join(',') || undefined,
          sleeve: selected.sleeve?.join(',') || undefined,
          design: selected.design?.join(',') || undefined,
          fabric: selected.fabric?.join(',') || undefined,
        },
      })
      return data
    },
    placeholderData: [],
  })

  const products = data || []

  return (
    <>
      <SEOHead title={meta.label} description={`Shop ${meta.label} — compare prices on Amazon, Flipkart & Snapdeal`} />

      <div className="bg-ink-900 text-white py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display font-800 text-3xl mb-1">{meta.label}</h1>
          <p className="font-body text-ink-400 text-sm">{meta.desc}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="font-body text-sm text-ink-500">{products.length} products</p>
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
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="card animate-pulse">
                    <div className="aspect-square bg-ink-100" />
                    <div className="p-4 space-y-2">
                      <div className="h-3 bg-ink-100 rounded w-3/4" />
                      <div className="h-5 bg-ink-100 rounded w-1/2 mt-3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <p className="font-display font-700 text-xl text-ink-700">No products found</p>
                <p className="font-body text-sm text-ink-400 mt-2">Try removing some filters.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((p) => <ProductCard key={p._id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
