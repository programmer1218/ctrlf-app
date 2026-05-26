import { Link } from 'react-router-dom'

const STYLES = [
  { label:'Regular Fit', emoji:'👕', q:'Regular fit', color:'from-blue-50 to-blue-100', border:'border-blue-200', text:'text-blue-700' },
  { label:'Slim Fit',    emoji:'✂️', q:'Slim fit',    color:'from-violet-50 to-violet-100', border:'border-violet-200', text:'text-violet-700' },
  { label:'Oversized',  emoji:'🫧', q:'Oversized fit',color:'from-orange-50 to-orange-100', border:'border-orange-200', text:'text-orange-700' },
  { label:'Boxy Fit',   emoji:'📦', q:'Boxy fit',    color:'from-amber-50 to-amber-100', border:'border-amber-200', text:'text-amber-700' },
  { label:'Half Sleeve',emoji:'💪', q:'Half sleeve', color:'from-green-50 to-green-100', border:'border-green-200', text:'text-green-700' },
  { label:'Full Sleeve',emoji:'🧤', q:'Full sleeve', color:'from-teal-50 to-teal-100', border:'border-teal-200', text:'text-teal-700' },
  { label:'Graphic Print',emoji:'🎨',q:'Graphic print',color:'from-pink-50 to-pink-100',border:'border-pink-200',text:'text-pink-700' },
  { label:'Plain Solid',emoji:'⬜', q:'Plain / Solid',color:'from-slate-50 to-slate-100',border:'border-slate-200',text:'text-slate-700' },
  { label:'Embroidered',emoji:'🧵', q:'Embroidered', color:'from-rose-50 to-rose-100',  border:'border-rose-200',  text:'text-rose-700' },
  { label:'Organic Cotton',emoji:'🌿',q:'Organic cotton',color:'from-lime-50 to-lime-100',border:'border-lime-200',text:'text-lime-700' },
  { label:'Dry-fit',    emoji:'⚡', q:'Dry-fit',     color:'from-cyan-50 to-cyan-100', border:'border-cyan-200', text:'text-cyan-700' },
  { label:'Sleeveless', emoji:'🏋️', q:'Sleeveless / Tank',color:'from-yellow-50 to-yellow-100',border:'border-yellow-200',text:'text-yellow-700' },
]

export default function CategoryGrid() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
      <div className="mb-8">
        <h2 className="section-heading mb-1">Shop by style</h2>
        <p className="font-body text-sm text-ink-500">Pick your vibe — we'll find the best price</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {STYLES.map(({ label, emoji, q, color, border, text }) => (
          <Link key={label} to={`/category/fashion`}
            className={`flex flex-col items-center gap-2 p-4 rounded-2xl border bg-gradient-to-br ${color} ${border} hover:-translate-y-1 hover:shadow-md transition-all duration-200`}>
            <span className="text-2xl">{emoji}</span>
            <span className={`font-body text-xs font-600 text-center ${text}`}>{label}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
