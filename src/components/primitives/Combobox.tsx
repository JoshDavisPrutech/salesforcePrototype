import { useState, useRef, useEffect } from 'react'

export interface ComboboxOption {
  id: string
  label: string
  value: string
  disabled?: boolean
  iconName?: string
}

interface ComboboxProps {
  label?: string
  placeholder?: string
  options: ComboboxOption[]
  value?: string
  onChange?: (value: string, option?: ComboboxOption) => void
  onSearch?: (term: string) => void
  disabled?: boolean
  required?: boolean
  error?: string
  helpText?: string
  multiple?: boolean
  className?: string
}

export function Combobox({
  label,
  placeholder = 'Select an option',
  options,
  value,
  onChange,
  onSearch,
  disabled = false,
  required = false,
  error,
  helpText,
  // multiple - reserved for future multi-select support
  className = '',
}: ComboboxProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const inputId = useRef(`combobox-${Math.random().toString(36).substr(2, 9)}`).current

  const selectedOption = options.find((opt) => opt.value === value)

  const filteredOptions = searchTerm
    ? options.filter((opt) => opt.label.toLowerCase().includes(searchTerm.toLowerCase()))
    : options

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value
    setSearchTerm(term)
    setIsOpen(true)
    onSearch?.(term)
  }

  const handleSelect = (option: ComboboxOption) => {
    if (option.disabled) return
    onChange?.(option.value, option)
    setIsOpen(false)
    setSearchTerm('')
    inputRef.current?.focus()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setIsOpen(true)
        setHighlightedIndex((prev) => Math.min(prev + 1, filteredOptions.length - 1))
        break
      case 'ArrowUp':
        e.preventDefault()
        setHighlightedIndex((prev) => Math.max(prev - 1, 0))
        break
      case 'Enter':
        e.preventDefault()
        if (highlightedIndex >= 0 && filteredOptions[highlightedIndex]) {
          handleSelect(filteredOptions[highlightedIndex])
        }
        break
      case 'Escape':
        setIsOpen(false)
        setSearchTerm('')
        break
    }
  }

  const hasError = !!error

  return (
    <div ref={containerRef} className={`slds-form-element ${hasError ? 'slds-has-error' : ''} ${className}`}>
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
        <div
          className={`slds-combobox_container ${isOpen ? 'slds-has-input-focus' : ''}`}
        >
          <div
            className={`slds-combobox slds-dropdown-trigger slds-dropdown-trigger_click ${isOpen ? 'slds-is-open' : ''}`}
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            role="combobox"
          >
            <div className="slds-combobox__form-element slds-input-has-icon slds-input-has-icon_right" role="none">
              <input
                ref={inputRef}
                type="text"
                id={inputId}
                className="slds-input slds-combobox__input"
                aria-autocomplete="list"
                aria-controls={`listbox-${inputId}`}
                autoComplete="off"
                placeholder={placeholder}
                disabled={disabled}
                value={searchTerm || (isOpen ? '' : selectedOption?.label || '')}
                onChange={handleInputChange}
                onFocus={() => setIsOpen(true)}
                onKeyDown={handleKeyDown}
              />
              <span className="slds-icon_container slds-icon-utility-down slds-input__icon slds-input__icon_right">
                <svg className="slds-icon slds-icon slds-icon_x-small slds-icon-text-default" aria-hidden="true">
                  <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#down"></use>
                </svg>
              </span>
            </div>
            {isOpen && filteredOptions.length > 0 && (
              <div
                id={`listbox-${inputId}`}
                className="slds-dropdown slds-dropdown_length-5 slds-dropdown_fluid"
                role="listbox"
              >
                <ul className="slds-listbox slds-listbox_vertical" role="presentation">
                  {filteredOptions.map((option, index) => (
                    <li key={option.id} role="presentation" className="slds-listbox__item">
                      <div
                        id={`option-${option.id}`}
                        className={`slds-media slds-listbox__option slds-listbox__option_plain slds-media_small ${
                          highlightedIndex === index ? 'slds-has-focus' : ''
                        } ${option.value === value ? 'slds-is-selected' : ''}`}
                        role="option"
                        aria-selected={option.value === value}
                        aria-disabled={option.disabled}
                        onClick={() => handleSelect(option)}
                      >
                        {option.iconName && (
                          <span className="slds-media__figure slds-listbox__option-icon">
                            <span className="slds-icon_container">
                              <svg className="slds-icon slds-icon_small" aria-hidden="true">
                                <use xlinkHref={`/assets/icons/utility-sprite/svg/symbols.svg#${option.iconName}`}></use>
                              </svg>
                            </span>
                          </span>
                        )}
                        <span className="slds-media__body">
                          <span className="slds-truncate" title={option.label}>
                            {option.label}
                          </span>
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
      {helpText && !error && (
        <div className="slds-form-element__help">{helpText}</div>
      )}
      {error && (
        <div className="slds-form-element__help">{error}</div>
      )}
    </div>
  )
}
