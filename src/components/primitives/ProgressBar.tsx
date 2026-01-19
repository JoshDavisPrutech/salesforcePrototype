export type ProgressBarSize = 'x-small' | 'small' | 'medium' | 'large'
export type ProgressBarVariant = 'base' | 'circular'

interface ProgressBarProps {
  value: number
  min?: number
  max?: number
  size?: ProgressBarSize
  variant?: ProgressBarVariant
  hasError?: boolean
  assistiveText?: string
  className?: string
}

export function ProgressBar({
  value,
  min = 0,
  max = 100,
  size,
  variant = 'base',
  hasError = false,
  assistiveText,
  className = '',
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100))
  const sizeClass = size ? `slds-progress-bar_${size}` : ''
  const circularClass = variant === 'circular' ? 'slds-progress-bar_circular' : ''

  return (
    <div
      className={`slds-progress-bar ${sizeClass} ${circularClass} ${className}`}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      role="progressbar"
    >
      <span
        className={`slds-progress-bar__value ${hasError ? 'slds-progress-bar__value_success' : ''}`}
        style={{ width: `${percentage}%` }}
      >
        <span className="slds-assistive-text">
          {assistiveText || `Progress: ${Math.round(percentage)}%`}
        </span>
      </span>
    </div>
  )
}
