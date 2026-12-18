import { Check } from 'lucide-react'

interface ProgressRingProps {
  /** Completion percentage 0..100 */
  percent: number
  /** Diameter in px */
  size?: number
  /** Stroke thickness in px */
  strokeWidth?: number
  /** Optional center label (defaults to checkmark at 100%, or nothing for small rings) */
  showLabel?: boolean
  /** Highlight stroke color */
  color?: string
  /** Track stroke color */
  trackColor?: string
  /** Optional class override for center percentage text */
  labelClassName?: string
  className?: string
}

export function ProgressRing({
  percent,
  size = 36,
  strokeWidth = 3.5,
  showLabel = false,
  color,
  trackColor = 'var(--surface-subtle)',
  labelClassName = 'text-[var(--ink-primary)]',
  className = '',
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)))
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (clamped / 100) * circumference
  const isComplete = clamped >= 100
  const strokeColor =
    color ?? (isComplete ? 'var(--success)' : 'var(--accent)')

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
      aria-label={`${clamped}% hoàn thành`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        {clamped > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="transition-[stroke-dashoffset] duration-500 ease-out"
          />
        )}
      </svg>

      {isComplete && !showLabel ? (
        <span className="absolute inset-0 flex items-center justify-center text-[var(--success)]">
          <Check style={{ width: size * 0.42, height: size * 0.42 }} strokeWidth={2.75} />
        </span>
      ) : showLabel ? (
        <span
          className={`absolute inset-0 flex items-center justify-center font-bold tabular-nums ${labelClassName}`}
          style={{ fontSize: size >= 72 ? '1.125rem' : size >= 48 ? '0.75rem' : '0.625rem' }}
        >
          {clamped}%
        </span>
      ) : null}
    </div>
  )
}
