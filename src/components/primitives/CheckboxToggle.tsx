import { InputHTMLAttributes, forwardRef } from 'react'

interface CheckboxToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
  activeLabel?: string
  inactiveLabel?: string
}

export const CheckboxToggle = forwardRef<HTMLInputElement, CheckboxToggleProps>(
  ({ label, activeLabel = 'Enabled', inactiveLabel = 'Disabled', id, className = '', ...props }, ref) => {
    const inputId = id || `toggle-${Math.random().toString(36).substr(2, 9)}`

    return (
      <div className={`slds-form-element ${className}`}>
        <label className="slds-checkbox_toggle slds-grid">
          <span className="slds-form-element__label slds-m-bottom_none">{label}</span>
          <input
            ref={ref}
            type="checkbox"
            id={inputId}
            aria-describedby={`${inputId}-desc`}
            {...props}
          />
          <span
            id={`${inputId}-desc`}
            className="slds-checkbox_faux_container"
            aria-live="assertive"
          >
            <span className="slds-checkbox_faux"></span>
            <span className="slds-checkbox_on">{activeLabel}</span>
            <span className="slds-checkbox_off">{inactiveLabel}</span>
          </span>
        </label>
      </div>
    )
  }
)

CheckboxToggle.displayName = 'CheckboxToggle'
