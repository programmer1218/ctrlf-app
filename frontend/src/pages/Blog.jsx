import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { BookOpen, Calendar } from 'lucide-react'
import axiosClient from '../api/axiosClient'
import SEOHead from '../components/common/SEOHead'

const MOCK_POSTS = [
  { _id: '1', slug: 'best-smartphones-under-20000', title: 'Best smartphones under ₹20,000 in 2025', coverImage: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=600&q=80', tags: ['Electronics'], publishedAt: '2025-05-01' },
  { _id: '2', slug: 'top-10-laptops-2025', title: 'Top 10 laptops for students and professionals in 2025', coverImage: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80', tags: ['Electronics'], publishedAt: '2025-04-25' },
  { _id: '3', slug: 'best-air-conditioners-india', title: 'Best ACs for Indian summers — 2025 guide', coverImage: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80', tags: ['Appliances'], publishedAt: '2025-04-18' },
  { _id: '4', slug: 'how-to-find-best-deals', title: 'How to find the best deals on Amazon & Flipkart', coverImage: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80', tags: ['Tips'], publishedAt: '2025-04-10' },
  { _id: '5', slug: 'best-wireless-earbuds-india', title: 'Best wireless earbuds under ₹3,000 in India', coverImage: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80', tags: ['Electronics'], publishedAt: '2025-03-28' },
  { _id: '6', slug: 'skincare-guide-india', title: 'Affordable skincare products available in India', coverImage: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80', tags: ['Beauty'], publishedAt: '2025-03-15' },
]

export default function Blog() {
  const { data, isLoading } = useQuery({
    queryKey: ['blog'],
    queryFn: async () => { const { data } = await axiosClient.get('/blog'); return data },
    placeholderData: MOCK_POSTS,
  })

  const posts = (!data?.length ? MOCK_POSTS : data)

  return (
    <>
      <SEOHead title="Buying Guides & Reviews" description="Expert buying guides, product reviews and money-saving tips from Ctrl+F." />

      <div className="bg-ink-900 text-white py-10 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <BookOpen size={28} className="text-brand-400" />
          <div>
            <h1 className="font-display font-800 text-3xl">Buying guides</h1>
            <p className="font-body text-ink-400 text-sm mt-0.5">Expert advice to help you shop smarter</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="aspect-video bg-ink-100" />
                <div className="p-5 space-y-2">
                  <div className="h-3 bg-ink-100 rounded w-1/4" />
                  <div className="h-4 bg-ink-100 rounded w-full" />
                  <div className="h-4 bg-ink-100 rounded w-3/4" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link key={post._id} to={`/blog/${post.slug}`} className="card group hover:-translate-y-0.5 transition-all duration-200 overflow-hidden">
                <div className="aspect-video overflow-hidden">
                  <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    {post.tags?.map((t) => (
                      <span key={t} className="text-xs font-body font-medium text-brand-600 uppercase tracking-wider">{t}</span>
                    ))}
                  </div>
                  <h2 className="font-display font-700 text-base text-ink-900 leading-snug group-hover:text-brand-600 transition-colors line-clamp-2">{post.title}</h2>
                  {post.publishedAt && (
                    <div className="flex items-center gap-1.5 mt-3 text-xs font-body text-ink-400">
                      <Calendar size={12} />
                      {new Date(post.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
