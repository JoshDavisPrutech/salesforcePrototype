import { SelectHTMLAttributes, forwardRef } from 'react'

export interface SelectOption {
  label: string
  value: string
  disabled?: boolean
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  options: SelectOption[]
  helpText?: string
  error?: string
  placeholder?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, helpText, error, required, placeholder, id, className = '', ...props }, ref) => {
    const inputId = id || `select-${Math.random().toString(36).substr(2, 9)}`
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
          <div className="slds-select_container">
            <select
              ref={ref}
              id={inputId}
              className={`slds-select ${className}`}
              aria-describedby={error ? `${inputId}-error` : helpText ? `${inputId}-help` : undefined}
              required={required}
              {...props}
            >
              {placeholder && (
                <option value="" disabled>
                  {placeholder}
                </option>
              )}
              {options.map((option) => (
                <option key={option.value} value={option.value} disabled={option.disabled}>
                  {option.label}
                </option>
              ))}
            </select>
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

Select.displayName = 'Select'
