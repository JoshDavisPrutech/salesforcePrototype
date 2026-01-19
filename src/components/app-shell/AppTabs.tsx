import { useNavigate, useLocation } from 'react-router-dom'
import { usePrototypeStore } from '../../store/prototypeStore'
import { Icon } from '../primitives'

export function AppTabs() {
  const { appConfig } = usePrototypeStore()
  const navigate = useNavigate()
  const location = useLocation()

  const navigation = appConfig?.navigation || []

  const isActive = (item: { page?: string; object?: string }) => {
    if (item.page === 'home') {
      return location.pathname === '/'
    }
    if (item.page === 'components') {
      return location.pathname === '/components'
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
    <div className="app-tabs" style={{ background: 'white', borderBottom: '1px solid #dddbda' }}>
      <nav className="slds-context-bar" style={{ borderTop: 'none' }}>
        <div className="slds-context-bar__primary">
          <div className="slds-context-bar__item slds-context-bar__dropdown-trigger slds-dropdown-trigger slds-dropdown-trigger_click slds-no-hover">
            <div className="slds-context-bar__icon-action">
              <button className="slds-button slds-icon-waffle_container slds-context-bar__button" title="App Launcher">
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
            <span className="slds-context-bar__label-action slds-context-bar__app-name">
              <span className="slds-truncate" title={appConfig?.name || 'Sales'}>
                {appConfig?.name || 'Sales'}
              </span>
            </span>
          </div>
        </div>
        <div className="slds-context-bar__secondary">
          <ul className="slds-grid">
            {navigation.map((item, index) => {
              const active = isActive(item)
              return (
                <li
                  key={index}
                  className={`slds-context-bar__item ${active ? 'slds-is-active' : ''}`}
                  style={{ cursor: 'pointer' }}
                >
                  <a
                    href="#"
                    className="slds-context-bar__label-action"
                    title={item.label}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(item)
                    }}
                  >
                    {item.icon && (
                      <span style={{ marginRight: '0.5rem' }}>
                        <Icon name={item.icon} size="x-small" />
                      </span>
                    )}
                    <span className="slds-truncate">{item.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </nav>
    </div>
  )
}
