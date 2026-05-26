import { useState } from 'react'
import { X, SlidersHorizontal, ChevronDown } from 'lucide-react'
import clsx from 'clsx'

const FILTERS = {
  fit: {
    label: 'By fit',
    options: ['Regular fit', 'Slim fit', 'Oversized fit', 'Relaxed fit', 'Boxy fit'],
  },
  sleeve: {
    label: 'By sleeve',
    options: ['Half sleeve', 'Full sleeve', 'Sleeveless / Tank', 'Raglan sleeve'],
  },
  design: {
    label: 'By design',
    options: ['Plain / Solid', 'Graphic print', 'Typography print', 'Minimal design', 'All-over print', 'Embroidered', 'Pocket T-shirt'],
  },
  fabric: {
    label: 'By fabric',
    options: ['Cotton', 'Cotton blend', 'Polyester', 'Dry-fit', 'Linen blend', 'Organic cotton'],
  },
}

export default function FilterSidebar({ onClose, selected = {}, onChange }) {
  const [open, setOpen] = useState({ fit: true, sleeve: true, design: true, fabric: true })

  const toggle = (group, option) => {
    const current = selected[group] || []
    const updated = current.includes(option)
      ? current.filter((o) => o !== option)
      : [...current, option]
    onChange?.({ ...selected, [group]: updated })
  }

  const clearAll = () => onChange?.({})

  const totalActive = Object.values(selected).flat().length

  return (
    <div className="bg-white rounded-2xl border border-ink-100 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-ink-100">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={16} className="text-ink-600" />
          <h3 className="font-display font-700 text-sm text-ink-900">Filters</h3>
          {totalActive > 0 && (
            <span className="w-5 h-5 bg-brand-500 text-white text-[10px] font-medium rounded-full flex items-center justify-center">
              {totalActive}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {totalActive > 0 && (
            <button onClick={clearAll} className="text-xs font-body text-brand-600 hover:underline">
              Clear all
            </button>
          )}
          {onClose && (
            <button onClick={onClose} className="p-1 rounded-lg hover:bg-ink-50">
              <X size={16} className="text-ink-500" />
            </button>
          )}
        </div>
      </div>

      {/* Filter groups */}
      {Object.entries(FILTERS).map(([key, { label, options }]) => (
        <div key={key} className="border-b border-ink-50 last:border-0">
          {/* Group header */}
          <button
            onClick={() => setOpen((o) => ({ ...o, [key]: !o[key] }))}
            className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-ink-50 transition-colors"
          >
            <span className="font-body text-xs font-semibold text-ink-500 uppercase tracking-wider">
              {label}
            </span>
            <ChevronDown
              size={14}
              className={clsx('text-ink-400 transition-transform', open[key] && 'rotate-180')}
            />
          </button>

          {/* Options */}
          {open[key] && (
            <div className="px-5 pb-4 space-y-2">
              {options.map((option) => {
                const isActive = (selected[key] || []).includes(option)
                return (
                  <label
                    key={option}
                    className="flex items-center gap-2.5 cursor-pointer group"
                  >
                    <div
                      onClick={() => toggle(key, option)}
                      className={clsx(
                        'w-4 h-4 rounded border-2 flex items-center justify-center transition-all shrink-0',
                        isActive
                          ? 'bg-brand-500 border-brand-500'
                          : 'border-ink-300 group-hover:border-brand-400'
                      )}
                    >
                      {isActive && (
                        <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                          <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                    <span
                      onClick={() => toggle(key, option)}
                      className={clsx(
                        'text-sm font-body transition-colors',
                        isActive ? 'text-brand-600 font-medium' : 'text-ink-700 group-hover:text-ink-900'
                      )}
                    >
                      {option}
                    </span>
                  </label>
                )
              })}
            </div>
          )}
        </div>
      ))}

      {/* Active filter chips */}
      {totalActive > 0 && (
        <div className="px-5 py-4 bg-ink-50 border-t border-ink-100">
          <p className="text-xs font-body text-ink-500 mb-2">Active filters:</p>
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(selected).map(([group, opts]) =>
              opts.map((opt) => (
                <button
                  key={`${group}-${opt}`}
                  onClick={() => toggle(group, opt)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-brand-50 border border-brand-200 text-brand-700 text-xs font-body rounded-full hover:bg-brand-100 transition-colors"
                >
                  {opt}
                  <X size={10} />
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
