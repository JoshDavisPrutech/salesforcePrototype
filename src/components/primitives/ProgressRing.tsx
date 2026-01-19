export type ProgressRingSize = 'medium' | 'large'
export type ProgressRingStatus = 'active' | 'complete' | 'warning' | 'expired' | 'error'

interface ProgressRingProps {
  value: number
  min?: number
  max?: number
  size?: ProgressRingSize
  status?: ProgressRingStatus
  className?: string
}

export function ProgressRing({
  value,
  min = 0,
  max = 100,
  size = 'medium',
  status,
  className = '',
}: ProgressRingProps) {
  const percentage = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100))
  const sizeClass = size === 'large' ? 'slds-progress-ring_large' : ''
  const statusClass = status ? `slds-progress-ring_${status}` : ''

  // Calculate fill direction based on percentage
  const fillClass = percentage > 50 ? 'slds-progress-ring_fill' : ''

  return (
    <div
      className={`slds-progress-ring ${sizeClass} ${statusClass} ${fillClass} ${className}`}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      role="progressbar"
    >
      <div
        className="slds-progress-ring__progress"
        role="presentation"
      >
        <svg viewBox="-1 -1 2 2">
          <path
            className="slds-progress-ring__path"
            d={getProgressRingPath(percentage)}
          />
        </svg>
      </div>
      <div className="slds-progress-ring__content">
        {Math.round(percentage)}%
      </div>
    </div>
  )
}

function getProgressRingPath(percentage: number): string {
  const angle = (percentage / 100) * 360
  const radians = ((angle - 90) * Math.PI) / 180
  const largeArc = angle > 180 ? 1 : 0
  const x = Math.cos(radians)
  const y = Math.sin(radians)

  if (percentage === 100) {
    return 'M 0 -1 A 1 1 0 1 1 -0.0001 -1'
  }

  return `M 0 -1 A 1 1 0 ${largeArc} 1 ${x} ${y}`
}
