import { ButtonHTMLAttributes } from 'react'

export type ButtonIconVariant =
  | 'bare'
  | 'container'
  | 'border'
  | 'border-filled'
  | 'border-inverse'
  | 'inverse'
  | 'brand'

export type ButtonIconSize = 'xx-small' | 'x-small' | 'small' | 'medium' | 'large'

interface ButtonIconProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  iconName: string
  iconCategory?: 'utility' | 'standard' | 'action' | 'custom' | 'doctype'
  variant?: ButtonIconVariant
  size?: ButtonIconSize
  assistiveText: string
  selected?: boolean
}

export function ButtonIcon({
  iconName,
  iconCategory = 'utility',
  variant,
  size,
  assistiveText,
  selected = false,
  className = '',
  ...props
}: ButtonIconProps) {
  const baseClass = 'slds-button slds-button_icon'
  const variantClass = variant ? `slds-button_icon-${variant}` : ''
  const sizeClass = size ? `slds-button_icon-${size}` : ''
  const selectedClass = selected ? 'slds-is-selected' : ''

  const spriteUrl = `/assets/icons/${iconCategory}-sprite/svg/symbols.svg#${iconName}`

  return (
    <button
      className={`${baseClass} ${variantClass} ${sizeClass} ${selectedClass} ${className}`}
      {...props}
    >
      <svg className="slds-button__icon" aria-hidden="true">
        <use xlinkHref={spriteUrl}></use>
      </svg>
      <span className="slds-assistive-text">{assistiveText}</span>
    </button>
  )
}
