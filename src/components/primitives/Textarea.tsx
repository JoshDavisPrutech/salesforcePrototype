import { TextareaHTMLAttributes, forwardRef } from 'react'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  helpText?: string
  error?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, helpText, error, required, id, className = '', ...props }, ref) => {
    const inputId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`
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
          <textarea
            ref={ref}
            id={inputId}
            className={`slds-textarea ${className}`}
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

Textarea.displayName = 'Textarea'
