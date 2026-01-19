export type SpinnerSize = 'xx-small' | 'x-small' | 'small' | 'medium' | 'large'
export type SpinnerVariant = 'base' | 'brand' | 'inverse'

interface SpinnerProps {
  size?: SpinnerSize
  variant?: SpinnerVariant
  assistiveText?: string
  inline?: boolean
  delayed?: boolean
  className?: string
}

export function Spinner({
  size = 'medium',
  variant = 'base',
  assistiveText = 'Loading',
  inline = false,
  delayed = false,
  className = '',
}: SpinnerProps) {
  const sizeClass = `slds-spinner_${size}`
  const variantClass = variant !== 'base' ? `slds-spinner_${variant}` : ''
  const inlineClass = inline ? 'slds-spinner_inline' : ''
  const delayedClass = delayed ? 'slds-spinner_delayed' : ''

  return (
    <div role="status" className={`slds-spinner ${sizeClass} ${variantClass} ${inlineClass} ${delayedClass} ${className}`}>
      <span className="slds-assistive-text">{assistiveText}</span>
      <div className="slds-spinner__dot-a"></div>
      <div className="slds-spinner__dot-b"></div>
    </div>
  )
}
