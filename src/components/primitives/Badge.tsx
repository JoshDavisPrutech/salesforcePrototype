import { ReactNode } from 'react'

export type BadgeVariant = 'default' | 'inverse' | 'lightest' | 'success' | 'warning' | 'error'

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variantClass = variant !== 'default' ? `slds-badge_${variant}` : ''
  return <span className={`slds-badge ${variantClass} ${className}`}>{children}</span>
}

interface PillProps {
  label: string
  onRemove?: () => void
  hasError?: boolean
  className?: string
}

export function Pill({ label, onRemove, hasError = false, className = '' }: PillProps) {
  return (
    <span className={`slds-pill ${hasError ? 'slds-has-error' : ''} ${className}`}>
      <span className="slds-pill__label" title={label}>
        {label}
      </span>
      {onRemove && (
        <button
          className="slds-button slds-button_icon slds-button_icon slds-pill__remove"
          title="Remove"
          onClick={onRemove}
        >
          <svg className="slds-button__icon" aria-hidden="true">
            <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#close"></use>
          </svg>
          <span className="slds-assistive-text">Remove</span>
        </button>
      )}
    </span>
  )
}
