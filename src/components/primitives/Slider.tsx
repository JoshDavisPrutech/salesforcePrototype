import { InputHTMLAttributes, forwardRef } from 'react'

interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string
  helpText?: string
  error?: string
  size?: 'x-small' | 'small' | 'medium' | 'large'
  vertical?: boolean
}

export const Slider = forwardRef<HTMLInputElement, SliderProps>(
  ({ label, helpText, error, size, vertical = false, required, id, className = '', ...props }, ref) => {
    const inputId = id || `slider-${Math.random().toString(36).substr(2, 9)}`
    const hasError = !!error
    const sizeClass = size ? `slds-size_${size}` : ''
    const verticalClass = vertical ? 'slds-slider_vertical' : ''

    return (
      <div className={`slds-form-element ${hasError ? 'slds-has-error' : ''}`}>
        {label && (
          <label className="slds-form-element__label" htmlFor={inputId}>
            {required && (
              <abbr className="slds-required" title="required">
                *{' '}
              </abbr>
            )}
            {label}
          </label>
        )}
        <div className="slds-form-element__control">
          <div className={`slds-slider ${sizeClass} ${verticalClass} ${className}`}>
            <input
              ref={ref}
              type="range"
              id={inputId}
              className="slds-slider__range"
              aria-describedby={error ? `${inputId}-error` : helpText ? `${inputId}-help` : undefined}
              {...props}
            />
            <span className="slds-slider__value" aria-hidden="true">
              {props.value ?? props.defaultValue ?? 50}
            </span>
          </div>
        </div>
        {helpText && !error && (
          <div id={`${inputId}-help`} className="slds-form-element__help">
            {helpText}
          </div>
        )}
        {error && (
          <div id={`${inputId}-error`} className="slds-form-element__help">
            {error}
          </div>
        )}
      </div>
    )
  }
)

Slider.displayName = 'Slider'
