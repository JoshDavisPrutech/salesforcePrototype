import { useState, useRef, useEffect } from 'react'

interface ColorPickerProps {
  label?: string
  value?: string
  onChange?: (color: string) => void
  swatches?: string[]
  disabled?: boolean
  required?: boolean
  error?: string
  helpText?: string
  className?: string
}

const DEFAULT_SWATCHES = [
  '#e3abec', '#c2dbf7', '#9fd6ff', '#9de7da', '#9df0bf',
  '#fff099', '#fed49a', '#d073df', '#86baf3', '#5ebbff',
  '#44d8be', '#3be281', '#ffe654', '#ffb758', '#bd35bd',
  '#5778c1', '#1b96ff', '#00aea9', '#3ba755', '#f4bc25',
  '#f99120', '#580d8c', '#001870', '#0a2399', '#097476',
  '#096a50', '#b67d11', '#b85d0d',
]

export function ColorPicker({
  label,
  value = '#ffffff',
  onChange,
  swatches = DEFAULT_SWATCHES,
  disabled = false,
  required = false,
  error,
  helpText,
  className = '',
}: ColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [customColor, setCustomColor] = useState(value)
  const containerRef = useRef<HTMLDivElement>(null)
  const inputId = useRef(`colorpicker-${Math.random().toString(36).substr(2, 9)}`).current

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSwatchClick = (color: string) => {
    setCustomColor(color)
    onChange?.(color)
    setIsOpen(false)
  }

  const handleCustomColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const color = e.target.value
    setCustomColor(color)
    onChange?.(color)
  }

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
        <div className={`slds-color-picker ${isOpen ? 'slds-is-open' : ''}`}>
          <div className="slds-color-picker__summary">
            <label className="slds-color-picker__summary-label" htmlFor={inputId}>
              Choose Color
            </label>
            <button
              className="slds-color-picker__summary-button slds-button slds-button_icon slds-button_icon-more"
              disabled={disabled}
              onClick={() => setIsOpen(!isOpen)}
            >
              <span className="slds-swatch" style={{ background: value }}>
                <span className="slds-assistive-text">{value}</span>
              </span>
              <svg className="slds-button__icon slds-button__icon_small" aria-hidden="true">
                <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#down"></use>
              </svg>
              <span className="slds-assistive-text">Choose a color</span>
            </button>
            <input
              type="text"
              id={inputId}
              className="slds-input slds-color-picker__summary-input"
              value={value}
              onChange={(e) => onChange?.(e.target.value)}
              disabled={disabled}
              placeholder="#FFFFFF"
            />
          </div>
          {isOpen && (
            <section className="slds-popover slds-color-picker__selector" role="dialog">
              <div className="slds-popover__body">
                <div className="slds-color-picker__selector-inner">
                  <div className="slds-color-picker__custom">
                    <p className="slds-color-picker__range-text slds-m-bottom_x-small">
                      Custom Color
                    </p>
                    <div className="slds-color-picker__custom-inputs">
                      <input
                        type="color"
                        className="slds-m-right_x-small"
                        value={customColor}
                        onChange={handleCustomColorChange}
                        style={{ width: '32px', height: '32px', padding: 0, border: 'none' }}
                      />
                      <input
                        type="text"
                        className="slds-input"
                        value={customColor}
                        onChange={(e) => {
                          setCustomColor(e.target.value)
                          onChange?.(e.target.value)
                        }}
                        placeholder="#FFFFFF"
                      />
                    </div>
                  </div>
                  <div className="slds-color-picker__swatches">
                    <p className="slds-color-picker__range-text slds-m-bottom_x-small">
                      Swatches
                    </p>
                    <ul className="slds-color-picker__swatches-list">
                      {swatches.map((color) => (
                        <li key={color} className="slds-color-picker__swatch">
                          <button
                            className={`slds-button slds-color-picker__swatch-trigger ${value === color ? 'slds-is-selected' : ''}`}
                            onClick={() => handleSwatchClick(color)}
                          >
                            <span className="slds-swatch" style={{ background: color }}>
                              <span className="slds-assistive-text">{color}</span>
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <footer className="slds-popover__footer">
                <div className="slds-color-picker__selector-footer">
                  <button
                    className="slds-button slds-button_neutral"
                    onClick={() => setIsOpen(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="slds-button slds-button_brand"
                    onClick={() => {
                      onChange?.(customColor)
                      setIsOpen(false)
                    }}
                  >
                    Done
                  </button>
                </div>
              </footer>
            </section>
          )}
        </div>
      </div>
      {helpText && !error && <div className="slds-form-element__help">{helpText}</div>}
      {error && <div className="slds-form-element__help">{error}</div>}
    </div>
  )
}
