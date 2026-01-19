import { ReactNode, useState, useRef, useEffect } from 'react'

export interface MenuItem {
  label: string
  value: string
  iconName?: string
  disabled?: boolean
  divider?: boolean
}

interface MenuProps {
  trigger: ReactNode
  items: MenuItem[]
  onSelect: (value: string) => void
  align?: 'left' | 'right' | 'center'
  className?: string
}

export function Menu({
  trigger,
  items,
  onSelect,
  align = 'left',
  className = '',
}: MenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  const handleSelect = (value: string) => {
    onSelect(value)
    setIsOpen(false)
  }

  const alignClass = align === 'right' ? 'slds-dropdown_right' : align === 'center' ? 'slds-dropdown_center' : 'slds-dropdown_left'

  return (
    <div ref={menuRef} className={`slds-dropdown-trigger slds-dropdown-trigger_click ${isOpen ? 'slds-is-open' : ''} ${className}`}>
      <div onClick={() => setIsOpen(!isOpen)} aria-haspopup="true" aria-expanded={isOpen}>
        {trigger}
      </div>
      {isOpen && (
        <div className={`slds-dropdown ${alignClass}`}>
          <ul className="slds-dropdown__list" role="menu" aria-label="Menu">
            {items.map((item, index) => {
              if (item.divider) {
                return <li key={index} className="slds-has-divider_top-space" role="separator"></li>
              }

              return (
                <li key={item.value} className="slds-dropdown__item" role="presentation">
                  <a
                    href="#"
                    role="menuitem"
                    tabIndex={item.disabled ? -1 : 0}
                    aria-disabled={item.disabled}
                    onClick={(e) => {
                      e.preventDefault()
                      if (!item.disabled) handleSelect(item.value)
                    }}
                  >
                    <span className="slds-truncate" title={item.label}>
                      {item.iconName && (
                        <svg className="slds-icon slds-icon_x-small slds-icon-text-default slds-m-right_x-small" aria-hidden="true">
                          <use xlinkHref={`/assets/icons/utility-sprite/svg/symbols.svg#${item.iconName}`}></use>
                        </svg>
                      )}
                      {item.label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}
