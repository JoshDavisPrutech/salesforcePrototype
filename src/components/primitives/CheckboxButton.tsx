import { InputHTMLAttributes, forwardRef } from 'react'

interface CheckboxButtonProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
}

export const CheckboxButton = forwardRef<HTMLInputElement, CheckboxButtonProps>(
  ({ label, id, className = '', ...props }, ref) => {
    const inputId = id || `checkbox-button-${Math.random().toString(36).substr(2, 9)}`

    return (
      <div className={`slds-checkbox_add-button ${className}`}>
        <input
          ref={ref}
          type="checkbox"
          id={inputId}
          className="slds-assistive-text"
          {...props}
        />
        <label className="slds-checkbox_faux" htmlFor={inputId}>
          <span className="slds-assistive-text">{label}</span>
        </label>
      </div>
    )
  }
)

CheckboxButton.displayName = 'CheckboxButton'
