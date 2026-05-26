import { useQuery } from '@tanstack/react-query'
import { BarChart2, MousePointerClick, TrendingUp } from 'lucide-react'
import axiosClient from '../../api/axiosClient'

const MOCK = {
  byPlatform: [
    { platform: 'amazon', clicks: 2841, percent: 59 },
    { platform: 'flipkart', clicks: 1432, percent: 30 },
    { platform: 'snapdeal', clicks: 548, percent: 11 },
  ],
  topProducts: [
    { title: 'Apple iPhone 15 128GB', clicks: 432, platform: 'amazon' },
    { title: 'Samsung Galaxy S24 Ultra', clicks: 318, platform: 'flipkart' },
    { title: 'Sony WH-1000XM5', clicks: 287, platform: 'amazon' },
    { title: 'boAt Airdopes 141', clicks: 241, platform: 'flipkart' },
    { title: 'Philips Air Fryer', clicks: 198, platform: 'amazon' },
  ],
}

const PLATFORM_COLORS = { amazon: 'bg-amber-400', flipkart: 'bg-blue-500', snapdeal: 'bg-red-500' }

export default function ClickAnalytics() {
  const { data } = useQuery({
    queryKey: ['admin-clicks'],
    queryFn: async () => { const { data } = await axiosClient.get('/admin/clicks'); return data },
    placeholderData: MOCK,
  })

  const stats = data || MOCK

  return (
    <div>
      <h1 className="font-display font-800 text-2xl text-ink-900 mb-6">Click analytics</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Platform breakdown */}
        <div className="card p-6">
          <h2 className="font-display font-700 text-base text-ink-900 mb-5 flex items-center gap-2">
            <BarChart2 size={18} className="text-ink-500" /> Clicks by platform
          </h2>
          <div className="space-y-4">
            {(stats.byPlatform || []).map(({ platform, clicks, percent }) => (
              <div key={platform}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-body font-medium text-ink-700 capitalize">{platform}</span>
                  <span className="text-sm font-body text-ink-500">{clicks.toLocaleString('en-IN')} clicks</span>
                </div>
                <div className="w-full bg-ink-100 rounded-full h-2">
                  <div className={`h-2 rounded-full ${PLATFORM_COLORS[platform]}`} style={{ width: `${percent}%` }} />
                </div>
                <p className="text-xs font-body text-ink-400 mt-0.5">{percent}% of total</p>
              </div>
            ))}
          </div>
        </div>

        {/* Top products */}
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-ink-100 flex items-center gap-2">
            <TrendingUp size={16} className="text-ink-500" />
            <h2 className="font-display font-700 text-base text-ink-900">Top clicked products</h2>
          </div>
          <div className="divide-y divide-ink-50">
            {(stats.topProducts || []).map((p, i) => (
              <div key={i} className="flex items-center justify-between px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-ink-100 flex items-center justify-center text-xs font-body font-medium text-ink-600">{i + 1}</span>
                  <div>
                    <p className="font-body text-sm text-ink-800 line-clamp-1">{p.title}</p>
                    <span className="text-xs font-body text-ink-400 capitalize">{p.platform}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-sm font-body font-medium text-ink-700">
                  <MousePointerClick size={13} className="text-ink-400" />
                  {p.clicks}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
