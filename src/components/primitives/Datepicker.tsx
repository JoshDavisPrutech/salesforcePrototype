import { useState, useRef, useEffect } from 'react'

interface DatepickerProps {
  label?: string
  value?: Date
  onChange?: (date: Date | undefined) => void
  placeholder?: string
  required?: boolean
  disabled?: boolean
  error?: string
  helpText?: string
  min?: Date
  max?: Date
  className?: string
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export function Datepicker({
  label,
  value,
  onChange,
  placeholder = 'Pick a Date',
  required = false,
  disabled = false,
  error,
  helpText,
  min,
  max,
  className = '',
}: DatepickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [viewDate, setViewDate] = useState(value || new Date())
  const containerRef = useRef<HTMLDivElement>(null)
  const inputId = useRef(`datepicker-${Math.random().toString(36).substr(2, 9)}`).current

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const formatDate = (date: Date | undefined): string => {
    if (!date) return ''
    return date.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' })
  }

  const getDaysInMonth = (year: number, month: number): Date[] => {
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const days: Date[] = []

    // Add padding days from previous month
    const startDayOfWeek = firstDay.getDay()
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      const date = new Date(year, month, -i)
      days.push(date)
    }

    // Add days of current month
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i))
    }

    // Add padding days from next month
    const endDayOfWeek = lastDay.getDay()
    for (let i = 1; i < 7 - endDayOfWeek; i++) {
      days.push(new Date(year, month + 1, i))
    }

    return days
  }

  const handleDateSelect = (date: Date) => {
    onChange?.(date)
    setIsOpen(false)
  }

  const isDateDisabled = (date: Date): boolean => {
    if (min && date < min) return true
    if (max && date > max) return true
    return false
  }

  const isSameDay = (d1: Date, d2: Date): boolean => {
    return d1.getDate() === d2.getDate() && d1.getMonth() === d2.getMonth() && d1.getFullYear() === d2.getFullYear()
  }

  const days = getDaysInMonth(viewDate.getFullYear(), viewDate.getMonth())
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
        <div className={`slds-datepicker-trigger slds-dropdown-trigger slds-dropdown-trigger_click ${isOpen ? 'slds-is-open' : ''}`}>
          <div className="slds-input-has-icon slds-input-has-icon_right">
            <input
              type="text"
              id={inputId}
              className="slds-input"
              placeholder={placeholder}
              value={formatDate(value)}
              readOnly
              disabled={disabled}
              onClick={() => !disabled && setIsOpen(!isOpen)}
            />
            <button
              className="slds-button slds-button_icon slds-input__icon slds-input__icon_right"
              onClick={() => !disabled && setIsOpen(!isOpen)}
              disabled={disabled}
            >
              <svg className="slds-button__icon" aria-hidden="true">
                <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#event"></use>
              </svg>
              <span className="slds-assistive-text">Select a date</span>
            </button>
          </div>
          {isOpen && (
            <div className="slds-datepicker slds-dropdown slds-dropdown_left" aria-hidden="false">
              <div className="slds-datepicker__filter slds-grid">
                <div className="slds-datepicker__filter_month slds-grid slds-grid_align-spread slds-grow">
                  <div className="slds-align-middle">
                    <button
                      className="slds-button slds-button_icon slds-button_icon-container"
                      onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1))}
                    >
                      <svg className="slds-button__icon" aria-hidden="true">
                        <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#left"></use>
                      </svg>
                      <span className="slds-assistive-text">Previous Month</span>
                    </button>
                  </div>
                  <h2 className="slds-align-middle">
                    {MONTHS[viewDate.getMonth()]} {viewDate.getFullYear()}
                  </h2>
                  <div className="slds-align-middle">
                    <button
                      className="slds-button slds-button_icon slds-button_icon-container"
                      onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1))}
                    >
                      <svg className="slds-button__icon" aria-hidden="true">
                        <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#right"></use>
                      </svg>
                      <span className="slds-assistive-text">Next Month</span>
                    </button>
                  </div>
                </div>
              </div>
              <table className="slds-datepicker__month" role="grid">
                <thead>
                  <tr>
                    {DAYS.map((day) => (
                      <th key={day} scope="col">
                        <abbr title={day}>{day}</abbr>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: Math.ceil(days.length / 7) }, (_, weekIndex) => (
                    <tr key={weekIndex}>
                      {days.slice(weekIndex * 7, weekIndex * 7 + 7).map((date, dayIndex) => {
                        const isCurrentMonth = date.getMonth() === viewDate.getMonth()
                        const isToday = isSameDay(date, new Date())
                        const isSelected = value && isSameDay(date, value)
                        const isDisabled = isDateDisabled(date)

                        return (
                          <td
                            key={dayIndex}
                            className={`${!isCurrentMonth ? 'slds-disabled-text' : ''}`}
                            role="gridcell"
                            aria-disabled={isDisabled}
                            aria-selected={isSelected}
                          >
                            <span
                              className={`slds-day ${isToday ? 'slds-is-today' : ''} ${isSelected ? 'slds-is-selected' : ''}`}
                              onClick={() => !isDisabled && handleDateSelect(date)}
                            >
                              {date.getDate()}
                            </span>
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
              <button
                className="slds-button slds-align_absolute-center slds-text-link"
                onClick={() => handleDateSelect(new Date())}
              >
                Today
              </button>
            </div>
          )}
        </div>
      </div>
      {helpText && !error && <div className="slds-form-element__help">{helpText}</div>}
      {error && <div className="slds-form-element__help">{error}</div>}
    </div>
  )
}
