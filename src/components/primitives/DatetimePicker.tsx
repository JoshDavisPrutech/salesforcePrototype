import { Datepicker } from './Datepicker'
import { Timepicker } from './Timepicker'

interface DatetimePickerProps {
  label?: string
  value?: Date
  onChange?: (datetime: Date | undefined) => void
  required?: boolean
  disabled?: boolean
  error?: string
  helpText?: string
  dateLabel?: string
  timeLabel?: string
  className?: string
}

export function DatetimePicker({
  label,
  value,
  onChange,
  required = false,
  disabled = false,
  error,
  helpText,
  dateLabel = 'Date',
  timeLabel = 'Time',
  className = '',
}: DatetimePickerProps) {
  const handleDateChange = (date: Date | undefined) => {
    if (!date) {
      onChange?.(undefined)
      return
    }

    const newDateTime = new Date(date)
    if (value) {
      newDateTime.setHours(value.getHours(), value.getMinutes())
    }
    onChange?.(newDateTime)
  }

  const handleTimeChange = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number)
    const newDateTime = value ? new Date(value) : new Date()
    newDateTime.setHours(hours, minutes, 0, 0)
    onChange?.(newDateTime)
  }

  const timeValue = value
    ? `${value.getHours().toString().padStart(2, '0')}:${value.getMinutes().toString().padStart(2, '0')}`
    : undefined

  const hasError = !!error

  return (
    <fieldset className={`slds-form-element ${hasError ? 'slds-has-error' : ''} ${className}`}>
      {label && (
        <legend className="slds-form-element__legend slds-form-element__label">
          {required && <abbr className="slds-required" title="required">* </abbr>}
          {label}
        </legend>
      )}
      <div className="slds-form-element__control">
        <div className="slds-form-element__group">
          <div className="slds-form-element__row">
            <div className="slds-form-element slds-size_1-of-2">
              <Datepicker
                label={dateLabel}
                value={value}
                onChange={handleDateChange}
                required={required}
                disabled={disabled}
              />
            </div>
            <div className="slds-form-element slds-size_1-of-2">
              <Timepicker
                label={timeLabel}
                value={timeValue}
                onChange={handleTimeChange}
                required={required}
                disabled={disabled}
              />
            </div>
          </div>
        </div>
      </div>
      {helpText && !error && <div className="slds-form-element__help">{helpText}</div>}
      {error && <div className="slds-form-element__help">{error}</div>}
    </fieldset>
  )
}
