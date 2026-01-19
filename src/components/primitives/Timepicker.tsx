import { useState, useRef, useEffect } from 'react'

interface TimepickerProps {
  label?: string
  value?: string // Format: HH:mm
  onChange?: (time: string) => void
  placeholder?: string
  required?: boolean
  disabled?: boolean
  error?: string
  helpText?: string
  interval?: 15 | 30 | 60
  className?: string
}

function generateTimeOptions(interval: number): string[] {
  const options: string[] = []
  for (let hour = 0; hour < 24; hour++) {
    for (let minute = 0; minute < 60; minute += interval) {
      const h = hour.toString().padStart(2, '0')
      const m = minute.toString().padStart(2, '0')
      options.push(`${h}:${m}`)
    }
  }
  return options
}

function formatTime12Hour(time: string): string {
  const [hours, minutes] = time.split(':').map(Number)
  const period = hours >= 12 ? 'PM' : 'AM'
  const hour12 = hours % 12 || 12
  return `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`
}

export function Timepicker({
  label,
  value,
  onChange,
  placeholder = 'Pick a Time',
  required = false,
  disabled = false,
  error,
  helpText,
  interval = 30,
  className = '',
}: TimepickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)
  const inputId = useRef(`timepicker-${Math.random().toString(36).substr(2, 9)}`).current

  const timeOptions = generateTimeOptions(interval)

  const filteredOptions = searchTerm
    ? timeOptions.filter((time) =>
        time.includes(searchTerm) ||
        formatTime12Hour(time).toLowerCase().includes(searchTerm.toLowerCase())
      )
    : timeOptions

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setSearchTerm('')
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (time: string) => {
    onChange?.(time)
    setIsOpen(false)
    setSearchTerm('')
  }

  const displayValue = value ? formatTime12Hour(value) : ''
  const hasError = !!error

  return (
    <div ref={containerRef} className={`slds-form-element ${hasError ? 'slds-has-error' : ''} ${className}`}>
      {label && (
        <label className="slds-form-element__label" htmlFor={inputId}>
          {required && <abbr className="slds-required" title="required">* </abbr>}
          {label}
        </label>
      )}
      <div className="slds-form-element__control">
        <div className={`slds-combobox_container ${isOpen ? 'slds-has-input-focus' : ''}`}>
          <div
            className={`slds-combobox slds-dropdown-trigger slds-dropdown-trigger_click ${isOpen ? 'slds-is-open' : ''}`}
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            role="combobox"
          >
            <div className="slds-combobox__form-element slds-input-has-icon slds-input-has-icon_right">
              <input
                type="text"
                id={inputId}
                className="slds-input slds-combobox__input"
                placeholder={placeholder}
                value={searchTerm || (isOpen ? '' : displayValue)}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  setIsOpen(true)
                }}
                onFocus={() => setIsOpen(true)}
                disabled={disabled}
                autoComplete="off"
              />
              <span className="slds-icon_container slds-icon-utility-clock slds-input__icon slds-input__icon_right">
                <svg className="slds-icon slds-icon_x-small slds-icon-text-default" aria-hidden="true">
                  <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#clock"></use>
                </svg>
              </span>
            </div>
            {isOpen && (
              <div className="slds-dropdown slds-dropdown_length-5 slds-dropdown_fluid" role="listbox">
                <ul className="slds-listbox slds-listbox_vertical">
                  {filteredOptions.map((time) => (
                    <li key={time} role="presentation" className="slds-listbox__item">
                      <div
                        className={`slds-media slds-listbox__option slds-listbox__option_plain slds-media_small ${
                          time === value ? 'slds-is-selected' : ''
                        }`}
                        role="option"
                        aria-selected={time === value}
                        onClick={() => handleSelect(time)}
                      >
                        <span className="slds-media__body">
                          <span className="slds-truncate">{formatTime12Hour(time)}</span>
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
      {helpText && !error && <div className="slds-form-element__help">{helpText}</div>}
      {error && <div className="slds-form-element__help">{error}</div>}
    </div>
  )
}
