import { Link } from 'react-router-dom'
import { Zap, ExternalLink } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-ink-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
                <Zap size={16} className="text-white" fill="white"/>
              </div>
              <span className="font-display font-800 text-xl text-white">Ctrl+<span className="text-brand-400">F</span></span>
            </Link>
            <p className="text-sm font-body text-ink-400 leading-relaxed max-w-xs">India's smartest T-shirt price comparison. Find the perfect fit at the best price across Amazon, Flipkart & Snapdeal.</p>
            <p className="text-xs font-body text-ink-600 mt-6">As an affiliate we earn from qualifying purchases.</p>
          </div>

          <div>
            <h4 className="font-display font-700 text-sm text-white mb-4 uppercase tracking-wide">Shop by fit</h4>
            <ul className="space-y-2.5">
              {['Regular Fit','Slim Fit','Oversized Fit','Relaxed Fit','Boxy Fit'].map(f => (
                <li key={f}><Link to="/category/fashion" className="text-sm font-body text-ink-400 hover:text-white transition-colors">{f}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-700 text-sm text-white mb-4 uppercase tracking-wide">Shop by type</h4>
            <ul className="space-y-2.5">
              {['Graphic Print','Plain / Solid','Embroidered','Pocket T-shirt','Dry-fit','Organic Cotton'].map(f => (
                <li key={f}><Link to="/category/fashion" className="text-sm font-body text-ink-400 hover:text-white transition-colors">{f}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-700 text-sm text-white mb-4 uppercase tracking-wide">Platforms</h4>
            <ul className="space-y-2.5">
              {[{n:'Amazon India',h:'https://www.amazon.in'},{n:'Flipkart',h:'https://www.flipkart.com'},{n:'Snapdeal',h:'https://www.snapdeal.com'}].map(({n,h}) => (
                <li key={n}><a href={h} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm font-body text-ink-400 hover:text-white transition-colors">{n}<ExternalLink size={11}/></a></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-ink-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs font-body text-ink-600">© {new Date().getFullYear()} Ctrl+F. All rights reserved.</p>
          <p className="text-xs font-body text-ink-600">Amazon, Flipkart and Snapdeal are trademarks of their respective owners.</p>
        </div>
      </div>
    </footer>
  )
}
