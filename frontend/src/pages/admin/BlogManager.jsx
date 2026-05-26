import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Pencil, Trash2, Eye, EyeOff, Loader2 } from 'lucide-react'
import axiosClient from '../../api/axiosClient'
import toast from 'react-hot-toast'

export default function BlogManager() {
  const qc = useQueryClient()
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ title: '', slug: '', content: '', coverImage: '', tags: '', published: false })

  const { data: posts } = useQuery({
    queryKey: ['admin-blog'],
    queryFn: async () => { const { data } = await axiosClient.get('/blog'); return data },
    placeholderData: [],
  })

  const saveMut = useMutation({
    mutationFn: (payload) => editing ? axiosClient.put(`/blog/${editing}`, payload) : axiosClient.post('/blog', payload),
    onSuccess: () => { qc.invalidateQueries(['admin-blog']); toast.success(editing ? 'Post updated' : 'Post created'); resetForm() },
    onError: () => toast.error('Save failed'),
  })

  const deleteMut = useMutation({
    mutationFn: (id) => axiosClient.delete(`/blog/${id}`),
    onSuccess: () => { qc.invalidateQueries(['admin-blog']); toast.success('Post deleted') },
  })

  const resetForm = () => { setEditing(null); setForm({ title: '', slug: '', content: '', coverImage: '', tags: '', published: false }) }

  const editPost = (post) => {
    setEditing(post._id)
    setForm({ title: post.title, slug: post.slug, content: post.content, coverImage: post.coverImage, tags: post.tags?.join(', '), published: post.published })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    saveMut.mutate({ ...form, tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean) })
  }

  return (
    <div>
      <h1 className="font-display font-800 text-2xl text-ink-900 mb-6">Blog manager</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form */}
        <div className="card p-6">
          <h2 className="font-display font-700 text-base text-ink-900 mb-4">{editing ? 'Edit post' : 'New post'}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input value={form.title} onChange={(e) => { setForm((f) => ({ ...f, title: e.target.value, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-') })) }} className="input-base" placeholder="Post title *" required />
            <input value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} className="input-base font-mono text-sm" placeholder="post-slug" required />
            <input value={form.coverImage} onChange={(e) => setForm((f) => ({ ...f, coverImage: e.target.value }))} className="input-base" placeholder="Cover image URL" />
            <input value={form.tags} onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))} className="input-base" placeholder="Tags (comma-separated)" />
            <textarea value={form.content} onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))} rows={8} className="input-base resize-none font-mono text-xs" placeholder="HTML content..." />
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.published} onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))} className="w-4 h-4 accent-brand-500" />
              <span className="text-sm font-body text-ink-700">Publish immediately</span>
            </label>
            <div className="flex gap-3">
              <button type="submit" disabled={saveMut.isPending} className="btn-primary">
                {saveMut.isPending ? <Loader2 size={15} className="animate-spin" /> : editing ? 'Update post' : 'Create post'}
              </button>
              {editing && <button type="button" onClick={resetForm} className="btn-secondary">Cancel</button>}
            </div>
          </form>
        </div>

        {/* Posts list */}
        <div className="card divide-y divide-ink-100 overflow-hidden">
          <div className="px-5 py-4 bg-ink-50">
            <h2 className="font-display font-700 text-sm text-ink-900">Published posts</h2>
          </div>
          {(posts || []).length === 0 ? (
            <div className="px-5 py-10 text-center text-sm font-body text-ink-400">No posts yet</div>
          ) : (posts || []).map((post) => (
            <div key={post._id} className="px-5 py-4 flex items-center justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="font-body text-sm font-medium text-ink-800 truncate">{post.title}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className={`text-xs font-body ${post.published ? 'text-green-600' : 'text-ink-400'}`}>
                    {post.published ? '● Published' : '○ Draft'}
                  </span>
                </div>
              </div>
              <div className="flex gap-1">
                <button onClick={() => editPost(post)} className="p-1.5 rounded text-ink-400 hover:text-blue-600 hover:bg-blue-50"><Pencil size={14} /></button>
                <button onClick={() => { if (confirm('Delete?')) deleteMut.mutate(post._id) }} className="p-1.5 rounded text-ink-400 hover:text-red-600 hover:bg-red-50"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
