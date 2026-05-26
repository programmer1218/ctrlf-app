import { useQuery } from '@tanstack/react-query'
import { MousePointerClick, Package, TrendingUp, DollarSign } from 'lucide-react'
import axiosClient from '../../api/axiosClient'

const MOCK_STATS = { totalClicks: 4821, totalProducts: 142, totalRevenue: 38420, topPlatform: 'Amazon' }

export default function Dashboard() {
  const { data: stats } = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: async () => { const { data } = await axiosClient.get('/admin/dashboard'); return data },
    placeholderData: MOCK_STATS,
  })

  const cards = [
    { label: 'Total clicks', value: (stats?.totalClicks || 0).toLocaleString('en-IN'), icon: MousePointerClick, color: 'text-blue-600 bg-blue-50' },
    { label: 'Products listed', value: (stats?.totalProducts || 0).toLocaleString('en-IN'), icon: Package, color: 'text-green-600 bg-green-50' },
    { label: 'Est. earnings (₹)', value: `₹${(stats?.totalRevenue || 0).toLocaleString('en-IN')}`, icon: DollarSign, color: 'text-brand-600 bg-brand-50' },
    { label: 'Top platform', value: stats?.topPlatform || '—', icon: TrendingUp, color: 'text-purple-600 bg-purple-50' },
  ]

  return (
    <div>
      <h1 className="font-display font-800 text-2xl text-ink-900 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card p-5">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
              <Icon size={20} />
            </div>
            <p className="font-body text-xs text-ink-500 mb-0.5">{label}</p>
            <p className="font-display font-700 text-2xl text-ink-900">{value}</p>
          </div>
        ))}
      </div>

      <div className="card p-6">
        <h2 className="font-display font-700 text-base text-ink-900 mb-4">Quick actions</h2>
        <div className="flex flex-wrap gap-3">
          <a href="/admin/products/add" className="btn-primary">+ Add product</a>
          <a href="/admin/blog" className="btn-secondary">Write blog post</a>
          <a href="/admin/analytics" className="btn-secondary">View analytics</a>
        </div>
      </div>
    </div>
  )
}
