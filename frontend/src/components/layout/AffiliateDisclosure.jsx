import { Info } from 'lucide-react'

export default function AffiliateDisclosure() {
  return (
    <div className="bg-amber-50 border-b border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-2">
        <Info size={13} className="text-amber-600 shrink-0" />
        <p className="text-xs font-body text-amber-800 leading-relaxed">
          <strong className="font-medium">Affiliate disclosure:</strong> Ctrl+F earns a
          commission from qualifying purchases made via links on this site. Prices, ratings, and
          offers are sourced from official APIs and may change. We never show fake prices or
          misleading discounts.
        </p>
      </div>
    </div>
  )
}
