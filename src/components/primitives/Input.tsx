import { InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  helpText?: string
  error?: string
  required?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, helpText, error, required, id, className = '', ...props }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`
    const hasError = !!error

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
          <input
            ref={ref}
            id={inputId}
            className={`slds-input ${className}`}
            aria-describedby={error ? `${inputId}-error` : helpText ? `${inputId}-help` : undefined}
            required={required}
            {...props}
          />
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

Input.displayName = 'Input'
