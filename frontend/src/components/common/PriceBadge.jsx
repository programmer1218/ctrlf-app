import { formatPrice } from '../../utils/formatPrice'
import clsx from 'clsx'

export default function PriceBadge({ price, originalPrice, size = 'md', className = '' }) {
  const discount =
    originalPrice && originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0

  return (
    <div className={clsx('flex items-baseline gap-2 flex-wrap', className)}>
      <span
        className={clsx(
          'font-display font-700 text-ink-900',
          size === 'lg' && 'text-2xl',
          size === 'md' && 'text-lg',
          size === 'sm' && 'text-base'
        )}
      >
        {formatPrice(price)}
      </span>
      {originalPrice && originalPrice > price && (
        <>
          <span
            className={clsx(
              'font-body text-ink-400 line-through',
              size === 'lg' && 'text-base',
              size === 'md' && 'text-sm',
              size === 'sm' && 'text-xs'
            )}
          >
            {formatPrice(originalPrice)}
          </span>
          <span className="discount-badge">{discount}% off</span>
        </>
      )}
    </div>
  )
}
