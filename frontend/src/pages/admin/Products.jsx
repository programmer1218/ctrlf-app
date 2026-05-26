import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { Plus, Pencil, Trash2, Search } from 'lucide-react'
import { useState } from 'react'
import axiosClient from '../../api/axiosClient'
import { formatPrice } from '../../utils/formatPrice'
import { getCheapestOffer } from '../../utils/affiliateLink'
import toast from 'react-hot-toast'

export default function Products() {
  const [q, setQ] = useState('')
  const qc = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['admin-products', q],
    queryFn: async () => { const { data } = await axiosClient.get('/products', { params: { q } }); return data },
    placeholderData: [],
  })

  const deleteMut = useMutation({
    mutationFn: (id) => axiosClient.delete(`/products/${id}`),
    onSuccess: () => { qc.invalidateQueries(['admin-products']); toast.success('Product deleted') },
    onError: () => toast.error('Delete failed'),
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-800 text-2xl text-ink-900">Products</h1>
        <Link to="/admin/products/add" className="btn-primary"><Plus size={16} /> Add product</Link>
      </div>

      <div className="card overflow-hidden">
        <div className="p-4 border-b border-ink-100">
          <div className="relative max-w-sm">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products..." className="input-base pl-9 text-sm" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-ink-50">
              <tr>
                {['Product', 'Category', 'Best price', 'Platforms', 'Actions'].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-body font-medium text-ink-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-50">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    {Array.from({ length: 5 }).map((_, j) => (
                      <td key={j} className="px-5 py-4"><div className="h-4 bg-ink-100 rounded animate-pulse" /></td>
                    ))}
                  </tr>
                ))
              ) : (data || []).map((product) => {
                const cheapest = getCheapestOffer(product.offers || [])
                return (
                  <tr key={product._id} className="hover:bg-ink-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img src={product.imageUrl} alt="" className="w-10 h-10 object-contain rounded-lg bg-ink-50" />
                        <span className="font-body text-sm text-ink-800 line-clamp-1 max-w-[200px]">{product.title}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4"><span className="text-sm font-body text-ink-600">{product.category?.name || '—'}</span></td>
                    <td className="px-5 py-4"><span className="font-display font-700 text-sm text-ink-900">{cheapest ? formatPrice(cheapest.price) : '—'}</span></td>
                    <td className="px-5 py-4">
                      <div className="flex gap-1">
                        {(product.offers || []).map((o) => (
                          <span key={o._id} className="badge bg-ink-50 text-ink-600 border border-ink-200 capitalize">{o.platform}</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <Link to={`/admin/products/edit/${product._id}`} className="p-1.5 rounded-lg text-ink-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"><Pencil size={15} /></Link>
                        <button onClick={() => { if (confirm('Delete this product?')) deleteMut.mutate(product._id) }} className="p-1.5 rounded-lg text-ink-500 hover:text-red-600 hover:bg-red-50 transition-colors"><Trash2 size={15} /></button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
