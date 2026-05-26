import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Zap, Shirt } from 'lucide-react'

const TAGS = ['Oversized', 'Slim Fit', 'Graphic Print', 'Cotton', 'Half Sleeve', 'Plain Solid', 'Boxy Fit', 'Dry-fit']

export default function HeroSection() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <section className="relative overflow-hidden" style={{background:'linear-gradient(135deg,#0f0f0f 0%,#1a1a2e 50%,#16213e 100%)'}}>
      {/* Animated grid bg */}
      <div className="absolute inset-0 opacity-[0.06]" style={{backgroundImage:'radial-gradient(circle at 1px 1px,#ffffff 1px,transparent 0)',backgroundSize:'28px 28px'}}/>

      {/* Glow blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-20" style={{background:'radial-gradient(ellipse,#f97316 0%,transparent 70%)',filter:'blur(40px)'}}/>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 md:py-32">
        <div className="max-w-3xl mx-auto text-center">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-orange-300 text-xs font-body font-medium px-4 py-2 rounded-full mb-6">
            <Shirt size={13}/> 1000+ T-shirts · 3 platforms · Best prices
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl md:text-7xl font-800 text-white leading-[1.05] tracking-tight mb-4">
            Find your perfect<br/>
            <span className="text-transparent bg-clip-text" style={{backgroundImage:'linear-gradient(90deg,#f97316,#fb923c,#fbbf24)'}}>
              T-shirt.
            </span>
          </h1>

          <p className="font-body text-lg text-white/50 mb-10 leading-relaxed">
            Compare prices across Amazon, Flipkart & Snapdeal.<br className="hidden sm:block"/> Filter by fit, sleeve, design & fabric — instantly.
          </p>

          {/* Search */}
          <form onSubmit={handleSearch} className="flex gap-3 max-w-xl mx-auto mb-8">
            <div className="relative flex-1">
              <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none"/>
              <input
                type="text" value={query} onChange={(e) => setQuery(e.target.value)}
                placeholder="Search oversized, graphic, slim fit..."
                className="w-full h-14 pl-11 pr-4 rounded-2xl font-body text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all"
                style={{background:'rgba(255,255,255,0.07)',border:'1px solid rgba(255,255,255,0.12)'}}
              />
            </div>
            <button type="submit" className="h-14 px-7 rounded-2xl font-body font-600 text-white text-sm flex items-center gap-2 transition-all active:scale-95 whitespace-nowrap" style={{background:'linear-gradient(135deg,#f97316,#ea580c)'}}>
              <Zap size={15} fill="currentColor"/> Search
            </button>
          </form>

          {/* Quick tags */}
          <div className="flex flex-wrap justify-center gap-2">
            {TAGS.map((tag) => (
              <button key={tag} onClick={() => navigate(`/search?q=${encodeURIComponent(tag)}`)}
                className="text-xs font-body text-white/50 hover:text-white border border-white/10 hover:border-orange-400/50 hover:bg-orange-400/5 px-3 py-1.5 rounded-full transition-all">
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Platform pills */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-3">
          {[{n:'Amazon',c:'#FF9900'},{n:'Flipkart',c:'#2874F0'},{n:'Snapdeal',c:'#E40046'}].map(({n,c})=>(
            <div key={n} className="flex items-center gap-2 px-4 py-2 rounded-full" style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)'}}>
              <span className="w-2 h-2 rounded-full" style={{background:c}}/>
              <span className="text-xs font-body text-white/60">{n}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
