import { ReactNode, useState } from 'react'

export interface TabItem {
  id: string
  label: string
  content: ReactNode
  disabled?: boolean
}

interface TabsProps {
  tabs: TabItem[]
  defaultTab?: string
  variant?: 'default' | 'scoped'
  className?: string
  onTabChange?: (tabId: string) => void
}

export function Tabs({
  tabs,
  defaultTab,
  variant = 'default',
  className = '',
  onTabChange,
}: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id)

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId)
    onTabChange?.(tabId)
  }

  const variantClass = variant === 'scoped' ? 'slds-tabs_scoped' : 'slds-tabs_default'

  return (
    <div className={`${variantClass} ${className}`}>
      <ul className={`${variantClass}__nav`} role="tablist">
        {tabs.map((tab) => (
          <li
            key={tab.id}
            className={`${variantClass}__item ${activeTab === tab.id ? 'slds-is-active' : ''}`}
            title={tab.label}
            role="presentation"
          >
            <a
              className={`${variantClass}__link`}
              href="#"
              role="tab"
              tabIndex={activeTab === tab.id ? 0 : -1}
              aria-selected={activeTab === tab.id}
              aria-controls={`tab-panel-${tab.id}`}
              id={`tab-${tab.id}`}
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
          id={`tab-panel-${tab.id}`}
          className={`${variantClass}__content ${activeTab === tab.id ? 'slds-show' : 'slds-hide'}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
        >
          {tab.content}
        </div>
      ))}
    </div>
  )
}
