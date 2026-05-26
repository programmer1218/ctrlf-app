import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { Plus, Trash2, Loader2 } from 'lucide-react'
import axiosClient from '../../api/axiosClient'
import toast from 'react-hot-toast'

const PLATFORMS = ['amazon', 'flipkart', 'snapdeal']
const EMPTY_OFFER = { platform: 'amazon', price: '', originalPrice: '', discountPercent: '', affiliateUrl: '', deliveryInfo: '', rating: '' }

export default function AddProduct() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    title: '', slug: '', description: '', imageUrl: '', categoryId: '', tags: '', isTrending: false,
  })
  const [offers, setOffers] = useState([{ ...EMPTY_OFFER }])

  const mutation = useMutation({
    mutationFn: (payload) => axiosClient.post('/products', payload),
    onSuccess: () => { toast.success('Product added!'); navigate('/admin/products') },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to add product'),
  })

  const handleForm = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const autoSlug = (title) => {
    handleForm('title', title)
    handleForm('slug', title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''))
  }

  const updateOffer = (i, k, v) => {
    const updated = [...offers]
    updated[i] = { ...updated[i], [k]: v }
    // Auto-calc discount %
    if (k === 'price' || k === 'originalPrice') {
      const p = parseFloat(k === 'price' ? v : updated[i].price)
      const op = parseFloat(k === 'originalPrice' ? v : updated[i].originalPrice)
      if (p && op && op > p) updated[i].discountPercent = Math.round(((op - p) / op) * 100)
    }
    setOffers(updated)
  }

  const addOffer = () => setOffers([...offers, { ...EMPTY_OFFER }])
  const removeOffer = (i) => setOffers(offers.filter((_, idx) => idx !== i))

  const handleSubmit = (e) => {
    e.preventDefault()
    mutation.mutate({
      ...form,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      offers,
    })
  }

  return (
    <div className="max-w-3xl">
      <h1 className="font-display font-800 text-2xl text-ink-900 mb-6">Add new product</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic info */}
        <div className="card p-6 space-y-4">
          <h2 className="font-display font-700 text-base text-ink-900">Product info</h2>

          <div>
            <label className="label-style">Title *</label>
            <input value={form.title} onChange={(e) => autoSlug(e.target.value)} className="input-base" placeholder="e.g. Apple iPhone 15 128GB Black" required />
          </div>

          <div>
            <label className="label-style">Slug *</label>
            <input value={form.slug} onChange={(e) => handleForm('slug', e.target.value)} className="input-base font-mono text-sm" placeholder="apple-iphone-15-128gb-black" required />
          </div>

          <div>
            <label className="label-style">Image URL *</label>
            <input value={form.imageUrl} onChange={(e) => handleForm('imageUrl', e.target.value)} className="input-base" placeholder="https://..." required />
            {form.imageUrl && <img src={form.imageUrl} alt="" className="mt-2 w-24 h-24 object-contain rounded-lg border border-ink-100" onError={(e) => e.target.style.display = 'none'} />}
          </div>

          <div>
            <label className="label-style">Description</label>
            <textarea value={form.description} onChange={(e) => handleForm('description', e.target.value)} rows={3} className="input-base resize-none" placeholder="Short product description..." />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label-style">Tags (comma-separated)</label>
              <input value={form.tags} onChange={(e) => handleForm('tags', e.target.value)} className="input-base" placeholder="5G, AMOLED, 128GB" />
            </div>
            <div className="flex items-center gap-2 mt-6">
              <input type="checkbox" id="trending" checked={form.isTrending} onChange={(e) => handleForm('isTrending', e.target.checked)} className="w-4 h-4 accent-brand-500" />
              <label htmlFor="trending" className="text-sm font-body text-ink-700">Mark as trending</label>
            </div>
          </div>
        </div>

        {/* Offers / platform prices */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-700 text-base text-ink-900">Platform prices & affiliate links</h2>
            <button type="button" onClick={addOffer} className="btn-secondary py-1.5 px-3 text-xs">
              <Plus size={14} /> Add platform
            </button>
          </div>

          <div className="space-y-5">
            {offers.map((offer, i) => (
              <div key={i} className="bg-ink-50 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-body font-medium text-ink-700">Platform {i + 1}</span>
                  {offers.length > 1 && (
                    <button type="button" onClick={() => removeOffer(i)} className="p-1 rounded text-ink-400 hover:text-red-500">
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label-style">Platform *</label>
                    <select value={offer.platform} onChange={(e) => updateOffer(i, 'platform', e.target.value)} className="input-base">
                      {PLATFORMS.map((p) => <option key={p} value={p} className="capitalize">{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="label-style">Rating (1–5)</label>
                    <input type="number" step="0.1" min="1" max="5" value={offer.rating} onChange={(e) => updateOffer(i, 'rating', e.target.value)} className="input-base" placeholder="4.2" />
                  </div>
                  <div>
                    <label className="label-style">Current price (₹) *</label>
                    <input type="number" value={offer.price} onChange={(e) => updateOffer(i, 'price', e.target.value)} className="input-base" placeholder="69999" required />
                  </div>
                  <div>
                    <label className="label-style">Original / MRP (₹)</label>
                    <input type="number" value={offer.originalPrice} onChange={(e) => updateOffer(i, 'originalPrice', e.target.value)} className="input-base" placeholder="79900" />
                  </div>
                  <div>
                    <label className="label-style">Discount % (auto)</label>
                    <input type="number" value={offer.discountPercent} onChange={(e) => updateOffer(i, 'discountPercent', e.target.value)} className="input-base" placeholder="12" />
                  </div>
                  <div>
                    <label className="label-style">Delivery info</label>
                    <input value={offer.deliveryInfo} onChange={(e) => updateOffer(i, 'deliveryInfo', e.target.value)} className="input-base" placeholder="Free delivery" />
                  </div>
                </div>

                <div>
                  <label className="label-style">Affiliate URL *</label>
                  <input value={offer.affiliateUrl} onChange={(e) => updateOffer(i, 'affiliateUrl', e.target.value)} className="input-base font-mono text-xs" placeholder="https://amzn.to/..." required />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <button type="submit" disabled={mutation.isPending} className="btn-primary py-3 px-6">
            {mutation.isPending ? <><Loader2 size={16} className="animate-spin" /> Saving...</> : 'Save product'}
          </button>
          <button type="button" onClick={() => navigate('/admin/products')} className="btn-secondary py-3 px-6">Cancel</button>
        </div>
      </form>

      <style>{`.label-style { display: block; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 500; color: #6B6965; margin-bottom: 4px; }`}</style>
    </div>
  )
}
