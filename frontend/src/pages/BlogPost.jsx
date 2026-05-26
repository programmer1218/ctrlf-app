import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Calendar, ArrowLeft, Info } from 'lucide-react'
import axiosClient from '../api/axiosClient'
import SEOHead from '../components/common/SEOHead'

export default function BlogPost() {
  const { slug } = useParams()

  const { data: post, isLoading } = useQuery({
    queryKey: ['blog', slug],
    queryFn: async () => { const { data } = await axiosClient.get(`/blog/${slug}`); return data },
  })

  if (isLoading) return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-4 animate-pulse">
      <div className="h-8 bg-ink-100 rounded w-3/4" />
      <div className="aspect-video bg-ink-100 rounded-2xl" />
      {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-4 bg-ink-100 rounded" />)}
    </div>
  )

  if (!post) return (
    <div className="max-w-3xl mx-auto px-4 py-24 text-center">
      <h1 className="font-display font-800 text-2xl text-ink-700 mb-4">Post not found</h1>
      <Link to="/blog" className="btn-primary">Back to blog</Link>
    </div>
  )

  return (
    <>
      <SEOHead title={post.title} description={post.excerpt} image={post.coverImage} type="article" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm font-body text-ink-500 hover:text-ink-900 mb-6 transition-colors">
          <ArrowLeft size={15} /> Back to guides
        </Link>

        {post.tags?.length > 0 && (
          <div className="flex gap-2 mb-3">
            {post.tags.map((t) => <span key={t} className="text-xs font-body font-medium text-brand-600 uppercase tracking-wider">{t}</span>)}
          </div>
        )}

        <h1 className="font-display font-800 text-3xl md:text-4xl text-ink-900 leading-tight mb-4 text-balance">{post.title}</h1>

        {post.publishedAt && (
          <div className="flex items-center gap-1.5 text-xs font-body text-ink-400 mb-6">
            <Calendar size={12} />
            {new Date(post.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
          </div>
        )}

        {post.coverImage && (
          <img src={post.coverImage} alt={post.title} className="w-full aspect-video object-cover rounded-2xl mb-8" />
        )}

        {/* Affiliate disclosure inline */}
        <div className="flex gap-2 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-8">
          <Info size={14} className="text-amber-600 mt-0.5 shrink-0" />
          <p className="text-xs font-body text-amber-800 leading-relaxed">
            <strong>Affiliate disclosure:</strong> Some links in this article are affiliate links. Ctrl+F may earn a commission if you make a purchase — at no extra cost to you.
          </p>
        </div>

        {/* Content */}
        <div
          className="prose prose-sm max-w-none font-body text-ink-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: post.content || '<p>Content coming soon...</p>' }}
        />
      </div>
    </>
  )
}
