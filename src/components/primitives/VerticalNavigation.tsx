export interface NavItem {
  id: string
  label: string
  href?: string
  onClick?: () => void
  iconName?: string
  badge?: number
  active?: boolean
  disabled?: boolean
}

export interface NavSection {
  id: string
  label: string
  items: NavItem[]
  collapsed?: boolean
}

interface VerticalNavigationProps {
  sections: NavSection[]
  selectedItem?: string
  onItemSelect?: (itemId: string) => void
  shaded?: boolean
  compact?: boolean
  className?: string
}

export function VerticalNavigation({
  sections,
  selectedItem,
  onItemSelect,
  shaded = false,
  compact = false,
  className = '',
}: VerticalNavigationProps) {
  const shadedClass = shaded ? 'slds-nav-vertical_shade' : ''
  const compactClass = compact ? 'slds-nav-vertical_compact' : ''

  return (
    <nav className={`slds-nav-vertical ${shadedClass} ${compactClass} ${className}`} aria-label="Navigation">
      {sections.map((section) => (
        <div key={section.id} className="slds-nav-vertical__section">
          <h2 id={`nav-heading-${section.id}`} className="slds-nav-vertical__title">
            {section.label}
          </h2>
          <ul aria-labelledby={`nav-heading-${section.id}`}>
            {section.items.map((item) => {
              const isActive = item.active || selectedItem === item.id

              return (
                <li key={item.id} className={`slds-nav-vertical__item ${isActive ? 'slds-is-active' : ''}`}>
                  <a
                    href={item.href || '#'}
                    className="slds-nav-vertical__action"
                    aria-current={isActive ? 'page' : undefined}
                    aria-disabled={item.disabled}
                    onClick={(e) => {
                      if (!item.href) e.preventDefault()
                      if (!item.disabled) {
                        item.onClick?.()
                        onItemSelect?.(item.id)
                      }
                    }}
                  >
                    {item.iconName && (
                      <span className="slds-icon_container slds-line-height_reset">
                        <svg className="slds-icon slds-icon_x-small slds-icon-text-default" aria-hidden="true">
                          <use xlinkHref={`/assets/icons/utility-sprite/svg/symbols.svg#${item.iconName}`}></use>
                        </svg>
                      </span>
                    )}
                    <span className="slds-nav-vertical__action-text">{item.label}</span>
                    {item.badge !== undefined && (
                      <span className="slds-badge slds-col_bump-left">{item.badge}</span>
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
