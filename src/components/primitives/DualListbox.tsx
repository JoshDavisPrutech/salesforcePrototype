import { useState } from 'react'

export interface DualListboxOption {
  label: string
  value: string
  disabled?: boolean
}

interface DualListboxProps {
  label?: string
  sourceLabel?: string
  selectedLabel?: string
  options: DualListboxOption[]
  value: string[]
  onChange: (selectedValues: string[]) => void
  required?: boolean
  disabled?: boolean
  error?: string
  helpText?: string
  className?: string
}

export function DualListbox({
  label,
  sourceLabel = 'Available',
  selectedLabel = 'Selected',
  options,
  value,
  onChange,
  required = false,
  disabled = false,
  error,
  helpText,
  className = '',
}: DualListboxProps) {
  const [highlightedSource, setHighlightedSource] = useState<Set<string>>(new Set())
  const [highlightedSelected, setHighlightedSelected] = useState<Set<string>>(new Set())

  const sourceOptions = options.filter((opt) => !value.includes(opt.value))
  const selectedOptions = options.filter((opt) => value.includes(opt.value))

  const moveToSelected = () => {
    const newSelected = [...value, ...highlightedSource]
    onChange(newSelected)
    setHighlightedSource(new Set())
  }

  const moveToSource = () => {
    const newSelected = value.filter((v) => !highlightedSelected.has(v))
    onChange(newSelected)
    setHighlightedSelected(new Set())
  }

  const moveUp = () => {
    const newValue = [...value]
    const highlighted = Array.from(highlightedSelected)
    highlighted.sort((a, b) => value.indexOf(a) - value.indexOf(b))

    for (const v of highlighted) {
      const index = newValue.indexOf(v)
      if (index > 0) {
        [newValue[index - 1], newValue[index]] = [newValue[index], newValue[index - 1]]
      }
    }
    onChange(newValue)
  }

  const moveDown = () => {
    const newValue = [...value]
    const highlighted = Array.from(highlightedSelected)
    highlighted.sort((a, b) => value.indexOf(b) - value.indexOf(a))

    for (const v of highlighted) {
      const index = newValue.indexOf(v)
      if (index < newValue.length - 1) {
        [newValue[index], newValue[index + 1]] = [newValue[index + 1], newValue[index]]
      }
    }
    onChange(newValue)
  }

  const toggleHighlight = (set: Set<string>, value: string, setter: (s: Set<string>) => void) => {
    const newSet = new Set(set)
    if (newSet.has(value)) {
      newSet.delete(value)
    } else {
      newSet.add(value)
    }
    setter(newSet)
  }

  const hasError = !!error

  return (
    <div className={`slds-form-element ${hasError ? 'slds-has-error' : ''} ${className}`}>
      {label && (
        <span className="slds-form-element__label">
          {required && <abbr className="slds-required" title="required">* </abbr>}
          {label}
        </span>
      )}
      <div className="slds-form-element__control">
        <div className="slds-dueling-list">
          <div className="slds-dueling-list__column">
            <span className="slds-form-element__label">{sourceLabel}</span>
            <div className="slds-dueling-list__options" style={{ height: '200px', overflowY: 'auto' }}>
              <ul className="slds-listbox slds-listbox_vertical" role="listbox" aria-multiselectable="true">
                {sourceOptions.map((option) => (
                  <li
                    key={option.value}
                    role="presentation"
                    className="slds-listbox__item"
                  >
                    <div
                      className={`slds-listbox__option slds-listbox__option_plain slds-media slds-media_small ${
                        highlightedSource.has(option.value) ? 'slds-is-selected' : ''
                      }`}
                      aria-selected={highlightedSource.has(option.value)}
                      role="option"
                      onClick={() => !disabled && !option.disabled && toggleHighlight(highlightedSource, option.value, setHighlightedSource)}
                    >
                      <span className="slds-media__body">
                        <span className="slds-truncate">{option.label}</span>
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="slds-dueling-list__column">
            <button
              className="slds-button slds-button_icon slds-button_icon-container"
              onClick={moveToSelected}
              disabled={disabled || highlightedSource.size === 0}
              title="Move to Selected"
            >
              <svg className="slds-button__icon" aria-hidden="true">
                <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#right"></use>
              </svg>
            </button>
            <button
              className="slds-button slds-button_icon slds-button_icon-container"
              onClick={moveToSource}
              disabled={disabled || highlightedSelected.size === 0}
              title="Move to Available"
            >
              <svg className="slds-button__icon" aria-hidden="true">
                <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#left"></use>
              </svg>
            </button>
          </div>
          <div className="slds-dueling-list__column">
            <span className="slds-form-element__label">{selectedLabel}</span>
            <div className="slds-dueling-list__options" style={{ height: '200px', overflowY: 'auto' }}>
              <ul className="slds-listbox slds-listbox_vertical" role="listbox" aria-multiselectable="true">
                {selectedOptions.map((option) => (
                  <li
                    key={option.value}
                    role="presentation"
                    className="slds-listbox__item"
                  >
                    <div
                      className={`slds-listbox__option slds-listbox__option_plain slds-media slds-media_small ${
                        highlightedSelected.has(option.value) ? 'slds-is-selected' : ''
                      }`}
                      aria-selected={highlightedSelected.has(option.value)}
                      role="option"
                      onClick={() => !disabled && toggleHighlight(highlightedSelected, option.value, setHighlightedSelected)}
                    >
                      <span className="slds-media__body">
                        <span className="slds-truncate">{option.label}</span>
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="slds-dueling-list__column">
            <button
              className="slds-button slds-button_icon slds-button_icon-container"
              onClick={moveUp}
              disabled={disabled || highlightedSelected.size === 0}
              title="Move Up"
            >
              <svg className="slds-button__icon" aria-hidden="true">
                <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#up"></use>
              </svg>
            </button>
            <button
              className="slds-button slds-button_icon slds-button_icon-container"
              onClick={moveDown}
              disabled={disabled || highlightedSelected.size === 0}
              title="Move Down"
            >
              <svg className="slds-button__icon" aria-hidden="true">
                <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#down"></use>
              </svg>
            </button>
          </div>
        </div>
      </div>
      {helpText && !error && <div className="slds-form-element__help">{helpText}</div>}
      {error && <div className="slds-form-element__help">{error}</div>}
    </div>
  )
}
