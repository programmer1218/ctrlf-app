import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Trash2, Loader2 } from 'lucide-react'
import axiosClient from '../../api/axiosClient'
import toast from 'react-hot-toast'

const DEFAULT_CATS = [
  { _id: '1', name: 'Fashion', slug: 'fashion', productCount: 142 },
]

export default function AdminCategories() {
  const qc = useQueryClient()
  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')

  const { data: cats } = useQuery({
    queryKey: ['admin-categories'],
    queryFn: async () => { const { data } = await axiosClient.get('/categories'); return data },
    placeholderData: DEFAULT_CATS,
  })

  const addMut = useMutation({
    mutationFn: (payload) => axiosClient.post('/categories', payload),
    onSuccess: () => { qc.invalidateQueries(['admin-categories']); toast.success('Sub-category added'); setName(''); setSlug('') },
    onError: () => toast.error('Failed'),
  })

  const deleteMut = useMutation({
    mutationFn: (id) => axiosClient.delete(`/categories/${id}`),
    onSuccess: () => { qc.invalidateQueries(['admin-categories']); toast.success('Deleted') },
  })

  return (
    <div className="max-w-xl">
      <h1 className="font-display font-800 text-2xl text-ink-900 mb-1">Categories</h1>
      <p className="font-body text-sm text-ink-500 mb-6">Only T-shirt / Fashion category is active.</p>

      <div className="card p-5 mb-5">
        <h2 className="font-display font-700 text-base text-ink-900 mb-4">Add sub-category</h2>
        <form onSubmit={(e) => { e.preventDefault(); addMut.mutate({ name, slug }) }} className="flex gap-3">
          <input value={name} onChange={(e) => { setName(e.target.value); setSlug(e.target.value.toLowerCase().replace(/\s+/g, '-')) }} className="input-base flex-1" placeholder="e.g. Polo T-Shirts" required />
          <input value={slug} onChange={(e) => setSlug(e.target.value)} className="input-base flex-1 font-mono text-sm" placeholder="polo-tshirts" required />
          <button type="submit" disabled={addMut.isPending} className="btn-primary whitespace-nowrap">
            {addMut.isPending ? <Loader2 size={15} className="animate-spin" /> : <><Plus size={15} /> Add</>}
          </button>
        </form>
      </div>

      <div className="card divide-y divide-ink-100 overflow-hidden">
        {(cats || []).map((cat) => (
          <div key={cat._id} className="flex items-center justify-between px-5 py-4">
            <div>
              <p className="font-body text-sm font-medium text-ink-800">{cat.name}</p>
              <p className="font-mono text-xs text-ink-400">/{cat.slug} · {cat.productCount || 0} products</p>
            </div>
            {cat.slug !== 'fashion' && (
              <button onClick={() => { if (confirm('Delete?')) deleteMut.mutate(cat._id) }} className="p-1.5 rounded text-ink-400 hover:text-red-600 hover:bg-red-50">
                <Trash2 size={14} />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
