import { ReactNode, useEffect } from 'react'

export type ToastVariant = 'info' | 'success' | 'warning' | 'error'

interface ToastProps {
  title: string
  message?: ReactNode
  variant?: ToastVariant
  onClose: () => void
  duration?: number
  className?: string
}

export function Toast({
  title,
  message,
  variant = 'info',
  onClose,
  duration,
  className = '',
}: ToastProps) {
  useEffect(() => {
    if (duration) {
      const timer = setTimeout(onClose, duration)
      return () => clearTimeout(timer)
    }
  }, [duration, onClose])

  const variantClass = `slds-theme_${variant}`
  const iconName = getIconForVariant(variant)

  return (
    <div className={`slds-notify slds-notify_toast ${variantClass} ${className}`} role="status">
      <span className="slds-assistive-text">{variant}</span>
      <span className="slds-icon_container slds-m-right_small slds-no-flex slds-align-top">
        <svg className="slds-icon slds-icon_small" aria-hidden="true">
          <use xlinkHref={`/assets/icons/utility-sprite/svg/symbols.svg#${iconName}`}></use>
        </svg>
      </span>
      <div className="slds-notify__content">
        <h2 className="slds-text-heading_small">{title}</h2>
        {message && <p>{message}</p>}
      </div>
      <div className="slds-notify__close">
        <button
          className="slds-button slds-button_icon slds-button_icon-inverse"
          title="Close"
          onClick={onClose}
        >
          <svg className="slds-button__icon slds-button__icon_large" aria-hidden="true">
            <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#close"></use>
          </svg>
          <span className="slds-assistive-text">Close</span>
        </button>
      </div>
    </div>
  )
}

function getIconForVariant(variant: ToastVariant): string {
  const icons: Record<ToastVariant, string> = {
    info: 'info',
    success: 'success',
    warning: 'warning',
    error: 'error',
  }
  return icons[variant]
}

interface ToastContainerProps {
  children: ReactNode
  className?: string
}

export function ToastContainer({ children, className = '' }: ToastContainerProps) {
  return (
    <div className={`slds-notify_container slds-is-relative ${className}`}>
      {children}
    </div>
  )
}
