import SEOHead from '../components/common/SEOHead'
import HeroSection from '../components/home/HeroSection'
import CategoryGrid from '../components/home/CategoryGrid'
import TrendingDeals from '../components/home/TrendingDeals'
import { Link } from 'react-router-dom'
import { BookOpen, ArrowRight, ShieldCheck, RefreshCw, Tag } from 'lucide-react'

const HOW_IT_WORKS = [
  { icon: Tag,         title: 'Search any T-shirt',  desc: 'Type a brand, fit, or style — we search Amazon, Flipkart & Snapdeal instantly.' },
  { icon: RefreshCw,   title: 'Compare live prices', desc: 'See real prices, discounts, ratings side-by-side. Prices refresh daily.' },
  { icon: ShieldCheck, title: 'Buy with confidence', desc: 'Click "Buy Now" and go directly to the platform. 100% genuine prices.' },
]

const TOP_BRANDS = [
  { name: "Levi's",     img: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=200&q=80' },
  { name: 'H&M',        img: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=200&q=80' },
  { name: 'Nike',       img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&q=80' },
  { name: 'US Polo',    img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&q=80' },
  { name: 'Allen Solly',img: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=200&q=80' },
  { name: 'Bewakoof',   img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=200&q=80' },
]

const BLOG_POSTS = [
  { title: 'Best oversized T-shirts under ₹599 in India 2025', cat: 'Buying Guide', slug: 'best-oversized-tshirts-under-599', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&q=80' },
  { title: 'Top 10 graphic tees you can buy on Amazon India',   cat: 'Top Picks',   slug: 'top-10-graphic-tees-amazon',     image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80' },
  { title: 'Cotton vs Dry-fit — which fabric is right for you?',cat: 'Guide',       slug: 'cotton-vs-dryfit-tshirt',        image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=500&q=80' },
]

export default function Home() {
  return (
    <>
      <SEOHead />
      <HeroSection />

      {/* How it works */}
      <section className="bg-white border-y border-ink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map(({ icon: Icon, title, desc }, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-50 border border-brand-100 rounded-xl flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-brand-500" />
                </div>
                <div>
                  <h3 className="font-display font-700 text-sm text-ink-900 mb-1">{title}</h3>
                  <p className="font-body text-sm text-ink-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top brands */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="section-heading">Top brands</h2>
          <Link to="/category/fashion" className="text-sm font-body font-medium text-brand-600 hover:underline flex items-center gap-1">
            Shop all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {TOP_BRANDS.map(({ name, img }) => (
            <Link key={name} to={`/search?q=${encodeURIComponent(name)}`}
              className="flex flex-col items-center gap-2 p-3 card hover:-translate-y-0.5 hover:border-brand-200 transition-all duration-200">
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-ink-50">
                <img src={img} alt={name} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <span className="font-body text-xs font-medium text-ink-700 text-center">{name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Stats banner */}
      <section className="mx-4 sm:mx-6 lg:mx-auto max-w-7xl mb-10">
        <div className="rounded-2xl p-6 sm:p-8 flex flex-wrap gap-8 justify-around items-center"
          style={{ background: 'linear-gradient(135deg,#0f0f0f,#1a1a2e)' }}>
          {[
            { val: '1,000+', label: 'T-shirts listed' },
            { val: '3',      label: 'Platforms compared' },
            { val: '₹200+',  label: 'Avg savings per order' },
            { val: 'Daily',  label: 'Price refresh' },
          ].map(({ val, label }) => (
            <div key={label} className="text-center">
              <p className="font-display font-800 text-2xl sm:text-3xl text-white">{val}</p>
              <p className="font-body text-xs text-white/50 mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Category grid */}
      <CategoryGrid />

      {/* Trending T-shirts */}
      <div className="bg-white border-t border-ink-100">
        <TrendingDeals />
      </div>

      {/* Blog */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <BookOpen size={18} className="text-ink-600" />
              <h2 className="section-heading">Buying guides</h2>
            </div>
            <p className="font-body text-sm text-ink-500">Expert picks to help you dress smarter</p>
          </div>
          <Link to="/blog" className="hidden sm:flex items-center gap-1.5 text-sm font-body font-medium text-brand-600 hover:text-brand-700 transition-colors">
            All guides <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {BLOG_POSTS.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`}
              className="card group overflow-hidden hover:-translate-y-0.5 transition-all duration-200">
              <div className="aspect-video overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
              </div>
              <div className="p-4">
                <span className="text-xs font-body font-medium text-brand-600 uppercase tracking-wider">{post.cat}</span>
                <h3 className="font-display font-700 text-sm text-ink-900 mt-1.5 leading-snug group-hover:text-brand-600 transition-colors">{post.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}