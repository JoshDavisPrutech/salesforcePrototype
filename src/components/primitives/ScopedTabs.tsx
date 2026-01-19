import { ReactNode, useState } from 'react'

export interface ScopedTabItem {
  id: string
  label: string
  content: ReactNode
  disabled?: boolean
}

interface ScopedTabsProps {
  tabs: ScopedTabItem[]
  defaultTab?: string
  size?: 'medium' | 'large'
  className?: string
  onTabChange?: (tabId: string) => void
}

export function ScopedTabs({
  tabs,
  defaultTab,
  size,
  className = '',
  onTabChange,
}: ScopedTabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id)

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId)
    onTabChange?.(tabId)
  }

  const sizeClass = size ? `slds-tabs_${size}` : ''

  return (
    <div className={`slds-tabs_scoped ${sizeClass} ${className}`}>
      <ul className="slds-tabs_scoped__nav" role="tablist">
        {tabs.map((tab) => (
          <li
            key={tab.id}
            className={`slds-tabs_scoped__item ${activeTab === tab.id ? 'slds-is-active' : ''}`}
            title={tab.label}
            role="presentation"
          >
            <a
              className="slds-tabs_scoped__link"
              href="#"
              role="tab"
              tabIndex={activeTab === tab.id ? 0 : -1}
              aria-selected={activeTab === tab.id}
              aria-controls={`scoped-tab-panel-${tab.id}`}
              id={`scoped-tab-${tab.id}`}
              aria-disabled={tab.disabled}
              onClick={(e) => {
                e.preventDefault()
                if (!tab.disabled) handleTabClick(tab.id)
              }}
            >
              {tab.label}
            </a>
          </li>
        ))}
      </ul>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          id={`scoped-tab-panel-${tab.id}`}
          className={`slds-tabs_scoped__content ${activeTab === tab.id ? 'slds-show' : 'slds-hide'}`}
          role="tabpanel"
          aria-labelledby={`scoped-tab-${tab.id}`}
        >
          {tab.content}
        </div>
      ))}
    </div>
  )
}
