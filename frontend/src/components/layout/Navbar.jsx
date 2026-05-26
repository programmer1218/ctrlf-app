import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Search, Heart, User, Menu, X, Shirt, Zap } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import { useWishlistStore } from '../../store/wishlistStore'
import clsx from 'clsx'

const NAV_LINKS = [
  { label:'All T-Shirts', to:'/category/fashion' },
  { label:'Trending Deals', to:'/deals' },
  { label:'Compare', to:'/compare' },
  { label:'Blog', to:'/blog' },
]

export default function Navbar() {
  const [query, setQuery] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const { items } = useWishlistStore()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) { navigate(`/search?q=${encodeURIComponent(query.trim())}`); setMobileOpen(false) }
  }

  return (
    <header className={clsx('sticky top-0 z-50 transition-all duration-200', scrolled ? 'bg-white/95 backdrop-blur-sm border-b border-ink-100 shadow-sm' : 'bg-white border-b border-ink-100')}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center h-16 gap-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
              <Zap size={16} className="text-white" fill="white"/>
            </div>
            <span className="font-display font-800 text-xl text-ink-900 tracking-tight">
              Ctrl+<span className="text-brand-500">F</span>
            </span>
          </Link>

          {/* Nav links desktop */}
          <nav className="hidden md:flex items-center gap-1 ml-2">
            {NAV_LINKS.map(({label,to}) => (
              <NavLink key={to} to={to}
                className={({isActive}) => clsx('px-3 py-2 rounded-lg text-sm font-body font-medium transition-colors',
                  isActive ? 'text-brand-600 bg-brand-50' : 'text-ink-600 hover:text-ink-900 hover:bg-ink-50')}>
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Search */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-sm ml-auto">
            <div className="relative w-full">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400 pointer-events-none"/>
              <input type="text" value={query} onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tees..."
                className="input-base pl-10 h-9 text-sm"/>
            </div>
          </form>

          {/* Right */}
          <div className="flex items-center gap-1">
            <Link to="/wishlist" className="relative p-2 rounded-lg text-ink-600 hover:bg-ink-50 transition-colors">
              <Heart size={20}/>
              {items.length > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-brand-500 text-white text-[10px] font-medium rounded-full flex items-center justify-center">{items.length > 9 ? '9+' : items.length}</span>}
            </Link>
            {user ? (
              <div className="relative group">
                <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-body text-ink-700 hover:bg-ink-50">
                  <User size={16}/><span className="hidden sm:block">{user.name?.split(' ')[0]}</span>
                </button>
                <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-xl border border-ink-100 shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                  <Link to="/wishlist" className="flex px-4 py-2.5 text-sm font-body text-ink-700 hover:bg-ink-50">My Wishlist</Link>
                  <button onClick={logout} className="w-full text-left px-4 py-2.5 text-sm font-body text-red-600 hover:bg-red-50">Logout</button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="btn-primary py-2 px-4 text-sm hidden sm:flex">Login</Link>
            )}
            <button onClick={() => setMobileOpen(o => !o)} className="md:hidden p-2 rounded-lg text-ink-600 hover:bg-ink-50">
              {mobileOpen ? <X size={20}/> : <Menu size={20}/>}
            </button>
          </div>
        </div>

        {/* Mobile */}
        {mobileOpen && (
          <div className="md:hidden border-t border-ink-100 py-4 space-y-3 animate-fade-up">
            <form onSubmit={handleSearch} className="relative">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400"/>
              <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tees..." className="input-base pl-10"/>
            </form>
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map(({label,to}) => (
                <Link key={to} to={to} onClick={() => setMobileOpen(false)} className="px-3 py-2.5 text-sm font-body text-ink-700 bg-ink-50 rounded-xl hover:bg-ink-100 transition-colors text-center">{label}</Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
