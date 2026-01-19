import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { usePrototypeStore } from '../../store/prototypeStore'
import { Avatar, Icon } from '../primitives'

export function GlobalNavigation() {
  const { appConfig, objects } = usePrototypeStore()
  const navigate = useNavigate()
  const location = useLocation()
  const [searchValue, setSearchValue] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)
  const [showAppLauncher, setShowAppLauncher] = useState(false)
  const [showAppSelector, setShowAppSelector] = useState(false)

  const navigation = appConfig?.navigation || []
  const appName = appConfig?.name || 'Sales Console'
  const brandColor = appConfig?.theme?.brandColor || '#0070D2'

  const isActive = (item: { page?: string; object?: string }) => {
    if (item.page === 'home') {
      return location.pathname === '/'
    }
    if (item.page) {
      return location.pathname === `/${item.page}`
    }
    if (item.object) {
      return location.pathname.startsWith(`/object/${item.object}`)
    }
    return false
  }

  const handleNavClick = (item: { page?: string; object?: string }) => {
    if (item.page === 'home') {
      navigate('/')
    } else if (item.page) {
      navigate(`/${item.page}`)
    } else if (item.object) {
      navigate(`/object/${item.object}`)
    }
  }

  return (
    <div className="slds-global-navigation" style={{ position: 'relative' }}>
      {/* Global Header Bar */}
      <header className="slds-global-header_container" style={{ backgroundColor: brandColor }}>
        <div className="slds-global-header slds-grid slds-grid_align-spread">
          {/* Left: Salesforce Logo */}
          <div className="slds-global-header__item" style={{ display: 'flex', alignItems: 'center' }}>
            <div
              className="slds-global-header__logo"
              style={{
                backgroundImage: 'url(/assets/images/salesforce-logo.svg)',
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                width: '2rem',
                height: '2rem',
                marginLeft: '0.5rem',
              }}
            >
              {/* Fallback inline SVG if image doesn't load */}
              <svg viewBox="0 0 24 24" style={{ width: '2rem', height: '2rem', fill: 'white' }}>
                <path d="M10.006 5.415a4.195 4.195 0 013.045-1.306c1.56 0 2.954.9 3.69 2.205.63-.3 1.35-.45 2.1-.45 2.85 0 5.159 2.34 5.159 5.22s-2.31 5.22-5.176 5.22a5.12 5.12 0 01-1.665-.285 4.036 4.036 0 01-3.705 2.415 4.1 4.1 0 01-2.19-.63 4.445 4.445 0 01-3.96 2.43A4.481 4.481 0 012.85 16.77c0-.48.074-.944.209-1.38A4.206 4.206 0 011 12.315c0-2.31 1.874-4.2 4.2-4.2.39 0 .78.06 1.14.15.57-1.17 1.755-1.98 3.135-1.98.27 0 .54.03.795.09a4.178 4.178 0 01-.264-1.46z"/>
              </svg>
            </div>
          </div>

          {/* Center: Global Search */}
          <div className="slds-global-header__item slds-global-header__item_search">
            <div className="slds-form-element slds-lookup" style={{ maxWidth: '480px', margin: '0 auto' }}>
              <div className="slds-form-element__control slds-input-has-icon slds-input-has-icon_left">
                <svg
                  className="slds-icon slds-input__icon slds-input__icon_left"
                  aria-hidden="true"
                  style={{ fill: searchFocused ? '#706e6b' : 'rgba(255,255,255,0.7)' }}
                >
                  <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#search"></use>
                </svg>
                <input
                  type="search"
                  className="slds-input"
                  placeholder="Search..."
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                  style={{
                    borderRadius: '0.25rem',
                    backgroundColor: searchFocused ? 'white' : 'rgba(0,0,0,0.16)',
                    border: searchFocused ? '1px solid #0070d2' : '1px solid transparent',
                    color: searchFocused ? '#080707' : 'white',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Right: Global Actions */}
          <div className="slds-global-header__item">
            <ul className="slds-global-actions">
              <li className="slds-global-actions__item">
                <button className="slds-button slds-button_icon slds-button_icon-container slds-button_icon-small" title="Favorites">
                  <svg className="slds-button__icon" aria-hidden="true" style={{ fill: 'white' }}>
                    <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#favorite"></use>
                  </svg>
                  <span className="slds-assistive-text">Favorites</span>
                </button>
              </li>
              <li className="slds-global-actions__item">
                <button className="slds-button slds-button_icon slds-button_icon-container slds-button_icon-small" title="Global Actions">
                  <svg className="slds-button__icon" aria-hidden="true" style={{ fill: 'white' }}>
                    <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#add"></use>
                  </svg>
                  <span className="slds-assistive-text">Global Actions</span>
                </button>
              </li>
              <li className="slds-global-actions__item">
                <button className="slds-button slds-button_icon slds-button_icon-container slds-button_icon-small" title="Notifications">
                  <svg className="slds-button__icon" aria-hidden="true" style={{ fill: 'white' }}>
                    <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#notification"></use>
                  </svg>
                  <span className="slds-assistive-text">Notifications</span>
                </button>
              </li>
              <li className="slds-global-actions__item">
                <button className="slds-button slds-button_icon slds-button_icon-container slds-button_icon-small" title="Help">
                  <svg className="slds-button__icon" aria-hidden="true" style={{ fill: 'white' }}>
                    <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#question"></use>
                  </svg>
                  <span className="slds-assistive-text">Help</span>
                </button>
              </li>
              <li className="slds-global-actions__item">
                <button className="slds-button slds-button_icon slds-button_icon-container slds-button_icon-small" title="Setup">
                  <svg className="slds-button__icon" aria-hidden="true" style={{ fill: 'white' }}>
                    <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#settings"></use>
                  </svg>
                  <span className="slds-assistive-text">Setup</span>
                </button>
              </li>
              <li className="slds-global-actions__item">
                <button className="slds-button" title="User" style={{ padding: '0.25rem' }}>
                  <Avatar initials="JD" size="small" />
                </button>
              </li>
            </ul>
          </div>
        </div>
      </header>

      {/* Navigation Bar with App Launcher, App Name, and Tabs */}
      <nav className="slds-context-bar">
        {/* Primary section: App Launcher + App Name */}
        <div className="slds-context-bar__primary">
          {/* App Launcher (Waffle) */}
          <div className="slds-context-bar__item slds-context-bar__dropdown-trigger slds-dropdown-trigger slds-dropdown-trigger_click slds-no-hover" style={{ position: 'relative' }}>
            <div className="slds-context-bar__icon-action">
              <button
                className="slds-button slds-icon-waffle_container slds-context-bar__button"
                title="App Launcher"
                onClick={() => { setShowAppLauncher(!showAppLauncher); setShowAppSelector(false); }}
                style={{ padding: '0 0.75rem', height: '100%' }}
              >
                <span className="slds-icon-waffle">
                  <span className="slds-r1"></span>
                  <span className="slds-r2"></span>
                  <span className="slds-r3"></span>
                  <span className="slds-r4"></span>
                  <span className="slds-r5"></span>
                  <span className="slds-r6"></span>
                  <span className="slds-r7"></span>
                  <span className="slds-r8"></span>
                  <span className="slds-r9"></span>
                </span>
                <span className="slds-assistive-text">App Launcher</span>
              </button>
            </div>

            {/* App Launcher Dropdown */}
            {showAppLauncher && (
              <div
                className="slds-dropdown slds-dropdown_left slds-dropdown_large"
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  zIndex: 9001,
                  minWidth: '320px',
                  marginTop: '0.25rem'
                }}
              >
                <div className="slds-dropdown__header">
                  <span className="slds-text-title_caps">Apps</span>
                </div>
                <ul className="slds-dropdown__list" role="menu">
                  <li className="slds-dropdown__item" role="presentation">
                    <a role="menuitem" onClick={() => { setShowAppLauncher(false); navigate('/'); }}>
                      <span className="slds-truncate" title="Sales Console">
                        <Icon name="standard:sales_path" size="small" />
                        <span style={{ marginLeft: '0.5rem' }}>Sales Console</span>
                      </span>
                    </a>
                  </li>
                  <li className="slds-dropdown__item" role="presentation">
                    <a role="menuitem">
                      <span className="slds-truncate" title="Service Console">
                        <Icon name="standard:service_contract" size="small" />
                        <span style={{ marginLeft: '0.5rem' }}>Service Console</span>
                      </span>
                    </a>
                  </li>
                  <li className="slds-dropdown__item" role="presentation">
                    <a role="menuitem">
                      <span className="slds-truncate" title="Marketing">
                        <Icon name="standard:campaign" size="small" />
                        <span style={{ marginLeft: '0.5rem' }}>Marketing</span>
                      </span>
                    </a>
                  </li>
                </ul>
                <div className="slds-dropdown__header slds-border_top">
                  <span className="slds-text-title_caps">All Items</span>
                </div>
                <ul className="slds-dropdown__list" role="menu">
                  {Object.values(objects).map((obj) => (
                    <li key={obj.apiName} className="slds-dropdown__item" role="presentation">
                      <a
                        role="menuitem"
                        onClick={() => {
                          setShowAppLauncher(false);
                          navigate(`/object/${obj.apiName}`);
                        }}
                      >
                        <span className="slds-truncate" title={obj.pluralLabel}>
                          <Icon name={obj.icon} size="small" />
                          <span style={{ marginLeft: '0.5rem' }}>{obj.pluralLabel}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* App Name with Selector */}
          <div className="slds-context-bar__item slds-context-bar__dropdown-trigger slds-dropdown-trigger slds-dropdown-trigger_click slds-no-hover" style={{ position: 'relative' }}>
            <button
              className="slds-context-bar__label-action slds-context-bar__app-name"
              onClick={() => { setShowAppSelector(!showAppSelector); setShowAppLauncher(false); }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              <span className="slds-truncate">{appName}</span>
              <svg style={{ width: '0.625rem', height: '0.625rem', fill: '#706e6b' }} viewBox="0 0 52 52">
                <path d="M47.6 17.8L27.1 38.5c-.6.6-1.6.6-2.2 0L4.4 17.8c-.6-.6-.6-1.6 0-2.2l2.2-2.2c.6-.6 1.6-.6 2.2 0l16.1 16.3c.6.6 1.6.6 2.2 0l16.1-16.3c.6-.6 1.6-.6 2.2 0l2.2 2.2c.6.6.6 1.6 0 2.2z"/>
              </svg>
            </button>

            {/* App Selector Dropdown */}
            {showAppSelector && (
              <div
                className="slds-dropdown slds-dropdown_left"
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  zIndex: 9001,
                  minWidth: '200px',
                  marginTop: '0.25rem'
                }}
              >
                <ul className="slds-dropdown__list" role="menu">
                  <li className="slds-dropdown__item slds-is-selected" role="presentation">
                    <a role="menuitem" onClick={() => setShowAppSelector(false)}>
                      <span className="slds-truncate" title="Sales Console">
                        <svg className="slds-icon slds-icon_x-small slds-icon-text-default slds-m-right_x-small" aria-hidden="true" style={{ fill: '#0070d2' }}>
                          <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#check"></use>
                        </svg>
                        Sales Console
                      </span>
                    </a>
                  </li>
                  <li className="slds-dropdown__item" role="presentation">
                    <a role="menuitem">
                      <span className="slds-truncate" title="Service Console" style={{ marginLeft: '1.25rem' }}>
                        Service Console
                      </span>
                    </a>
                  </li>
                  <li className="slds-dropdown__item" role="presentation">
                    <a role="menuitem">
                      <span className="slds-truncate" title="Marketing" style={{ marginLeft: '1.25rem' }}>
                        Marketing
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Secondary section: Navigation Tabs */}
        <div className="slds-context-bar__secondary" style={{ paddingLeft: '0.5rem' }}>
          <ul className="slds-grid" role="tablist">
            {navigation.map((item, index) => {
              const active = isActive(item)
              return (
                <li
                  key={index}
                  className={`slds-context-bar__item ${active ? 'slds-is-active' : ''}`}
                  role="presentation"
                >
                  <a
                    className="slds-context-bar__label-action"
                    role="tab"
                    title={item.label}
                    aria-selected={active}
                    tabIndex={active ? 0 : -1}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(item)
                    }}
                    href="#"
                  >
                    <span className="slds-truncate" title={item.label}>{item.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </nav>

      {/* Click outside to close dropdowns */}
      {(showAppLauncher || showAppSelector) && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9000
          }}
          onClick={() => {
            setShowAppLauncher(false)
            setShowAppSelector(false)
          }}
        />
      )}
    </div>
  )
}
