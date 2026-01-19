import { InputHTMLAttributes, forwardRef } from 'react'

export interface RadioOption {
  label: string
  value: string
  disabled?: boolean
}

interface RadioGroupProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange'> {
  label?: string
  options: RadioOption[]
  value?: string
  onChange?: (value: string) => void
  error?: string
  required?: boolean
}

export const RadioGroup = forwardRef<HTMLFieldSetElement, RadioGroupProps>(
  ({ label, options, value, onChange, error, required, name, className = '', ...props }, ref) => {
    const groupName = name || `radio-group-${Math.random().toString(36).substr(2, 9)}`
    const hasError = !!error

    return (
      <fieldset ref={ref} className={`slds-form-element ${hasError ? 'slds-has-error' : ''} ${className}`}>
        {label && (
          <legend className="slds-form-element__legend slds-form-element__label">
            {required && (
              <abbr className="slds-required" title="required">
                *{' '}
              </abbr>
            )}
            {label}
          </legend>
        )}
        <div className="slds-form-element__control">
          {options.map((option) => (
            <span key={option.value} className="slds-radio">
              <input
                type="radio"
                id={`${groupName}-${option.value}`}
                name={groupName}
                value={option.value}
                checked={value === option.value}
                disabled={option.disabled}
                onChange={(e) => onChange?.(e.target.value)}
                {...props}
              />
              <label className="slds-radio__label" htmlFor={`${groupName}-${option.value}`}>
                <span className="slds-radio_faux"></span>
                <span className="slds-form-element__label">{option.label}</span>
              </label>
            </span>
          ))}
        </div>
        {error && (
          <div className="slds-form-element__help">{error}</div>
        )}
      </fieldset>
    )
  }
)

RadioGroup.displayName = 'RadioGroup'
