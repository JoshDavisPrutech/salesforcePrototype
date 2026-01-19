import { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonVariant = 'base' | 'neutral' | 'brand' | 'outline-brand' | 'destructive' | 'success' | 'icon'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  children?: ReactNode
  iconName?: string
  iconPosition?: 'left' | 'right'
  isLoading?: boolean
  stretch?: boolean
}

export function Button({
  variant = 'neutral',
  children,
  iconName,
  iconPosition = 'left',
  isLoading = false,
  stretch = false,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const baseClass = 'slds-button'
  const variantClass = variant !== 'base' ? `slds-button_${variant}` : ''
  const stretchClass = stretch ? 'slds-button_stretch' : ''

  const classes = [baseClass, variantClass, stretchClass, className].filter(Boolean).join(' ')

  return (
    <button className={classes} disabled={disabled || isLoading} {...props}>
      {isLoading && (
        <div className="slds-spinner slds-spinner_x-small slds-spinner_inline" role="status">
          <span className="slds-assistive-text">Loading</span>
          <div className="slds-spinner__dot-a"></div>
          <div className="slds-spinner__dot-b"></div>
        </div>
      )}
      {iconName && iconPosition === 'left' && !isLoading && (
        <svg className="slds-button__icon slds-button__icon_left" aria-hidden="true">
          <use xlinkHref={`/assets/icons/utility-sprite/svg/symbols.svg#${iconName}`}></use>
        </svg>
      )}
      {children}
      {iconName && iconPosition === 'right' && (
        <svg className="slds-button__icon slds-button__icon_right" aria-hidden="true">
          <use xlinkHref={`/assets/icons/utility-sprite/svg/symbols.svg#${iconName}`}></use>
        </svg>
      )}
    </button>
  )
}
