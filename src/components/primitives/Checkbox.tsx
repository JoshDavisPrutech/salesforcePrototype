import { InputHTMLAttributes, forwardRef } from 'react'

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
  helpText?: string
  error?: string
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, helpText, error, id, className = '', ...props }, ref) => {
    const inputId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`
    const hasError = !!error

    return (
      <div className={`slds-form-element ${hasError ? 'slds-has-error' : ''}`}>
        <div className="slds-form-element__control">
          <div className="slds-checkbox">
            <input
              ref={ref}
              type="checkbox"
              id={inputId}
              className={className}
              aria-describedby={error ? `${inputId}-error` : helpText ? `${inputId}-help` : undefined}
              {...props}
            />
            <label className="slds-checkbox__label" htmlFor={inputId}>
              <span className="slds-checkbox_faux"></span>
              {label && <span className="slds-form-element__label">{label}</span>}
            </label>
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

Checkbox.displayName = 'Checkbox'
