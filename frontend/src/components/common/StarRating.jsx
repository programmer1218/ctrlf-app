import { Star } from 'lucide-react'
import clsx from 'clsx'

export default function StarRating({ rating = 0, count, size = 14, className = '' }) {
  const filled = Math.floor(rating)
  const partial = rating % 1

  return (
    <div className={clsx('flex items-center gap-1', className)}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="relative inline-flex">
            {/* Background star */}
            <Star size={size} className="text-ink-200" fill="currentColor" />
            {/* Overlay: full or partial fill */}
            {i < filled && (
              <Star
                size={size}
                className="text-amber-400 absolute inset-0"
                fill="currentColor"
              />
            )}
            {i === filled && partial > 0 && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${partial * 100}%` }}
              >
                <Star size={size} className="text-amber-400" fill="currentColor" />
              </span>
            )}
          </span>
        ))}
      </div>
      {(rating > 0 || count != null) && (
        <span className="text-xs font-body text-ink-500">
          {rating > 0 && <span className="font-medium text-ink-700">{rating.toFixed(1)}</span>}
          {count != null && (
            <span className="ml-0.5">
              {rating > 0 && ' ·'} {count.toLocaleString('en-IN')}
            </span>
          )}
        </span>
      )}
    </div>
  )
}
