import { useState } from 'react'
import { Avatar } from '../primitives'
import { usePrototypeStore } from '../../store/prototypeStore'

interface AppHeaderProps {
  onMenuToggle?: () => void
}

export function AppHeader({ onMenuToggle }: AppHeaderProps) {
  const { appConfig } = usePrototypeStore()
  const [searchValue, setSearchValue] = useState('')

  const appName = appConfig?.name || 'Salesforce Prototype'
  const brandColor = appConfig?.theme?.brandColor || '#0070D2'
  const headerColor = appConfig?.theme?.headerColor || '#FFFFFF'

  return (
    <header
      className="slds-global-header_container"
      style={{
        backgroundColor: brandColor,
        borderBottom: `3px solid ${brandColor}`,
      }}
    >
      <div className="slds-global-header slds-grid slds-grid_align-spread">
        <div className="slds-global-header__item">
          <div className="slds-global-header__logo" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {onMenuToggle && (
              <button
                className="slds-button slds-button_icon slds-button_icon-inverse"
                title="Toggle Menu"
                onClick={onMenuToggle}
              >
                <svg className="slds-button__icon" aria-hidden="true">
                  <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#rows"></use>
                </svg>
                <span className="slds-assistive-text">Toggle Menu</span>
              </button>
            )}
            <span
              style={{
                color: headerColor,
                fontSize: '1.125rem',
                fontWeight: 700,
                letterSpacing: '0.025em',
              }}
            >
              {appName}
            </span>
          </div>
        </div>

        <div className="slds-global-header__item slds-global-header__item_search">
          <div className="slds-form-element slds-lookup" style={{ maxWidth: '400px', margin: '0 auto' }}>
            <div className="slds-form-element__control slds-input-has-icon slds-input-has-icon_left">
              <svg className="slds-icon slds-input__icon slds-input__icon_left slds-icon-text-default" aria-hidden="true">
                <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#search"></use>
              </svg>
              <input
                type="search"
                className="slds-input"
                placeholder="Search Salesforce..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                style={{ borderRadius: '0.25rem' }}
              />
            </div>
          </div>
        </div>

        <div className="slds-global-header__item">
          <ul className="slds-global-actions">
            <li className="slds-global-actions__item">
              <button className="slds-button slds-button_icon slds-button_icon-inverse" title="Notifications">
                <svg className="slds-button__icon" aria-hidden="true">
                  <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#notification"></use>
                </svg>
                <span className="slds-assistive-text">Notifications</span>
              </button>
            </li>
            <li className="slds-global-actions__item">
              <button className="slds-button slds-button_icon slds-button_icon-inverse" title="Help">
                <svg className="slds-button__icon" aria-hidden="true">
                  <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#question"></use>
                </svg>
                <span className="slds-assistive-text">Help</span>
              </button>
            </li>
            <li className="slds-global-actions__item">
              <button className="slds-button slds-button_icon slds-button_icon-inverse" title="Settings">
                <svg className="slds-button__icon" aria-hidden="true">
                  <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#settings"></use>
                </svg>
                <span className="slds-assistive-text">Settings</span>
              </button>
            </li>
            <li className="slds-global-actions__item">
              <div className="slds-dropdown-trigger slds-dropdown-trigger_click">
                <button className="slds-button" title="User Menu" style={{ padding: '0.25rem' }}>
                  <Avatar initials="JD" size="small" />
                </button>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}
