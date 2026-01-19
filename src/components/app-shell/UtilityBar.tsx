import { useState } from 'react'

interface UtilityItem {
  id: string
  label: string
  icon: string
  panel?: React.ReactNode
}

const defaultUtilities: UtilityItem[] = [
  { id: 'history', label: 'History', icon: 'clock' },
  { id: 'notes', label: 'Notes', icon: 'note' },
]

interface UtilityPanelProps {
  utility: UtilityItem
  onClose: () => void
}

function UtilityPanel({ utility, onClose }: UtilityPanelProps) {
  return (
    <section
      className="slds-utility-panel slds-grid slds-grid_vertical slds-is-open"
      role="dialog"
      aria-labelledby={`utility-panel-${utility.id}`}
      style={{
        position: 'absolute',
        bottom: '100%',
        left: 0,
        width: '320px',
        height: '400px',
        backgroundColor: 'white',
        borderRadius: '0.25rem 0.25rem 0 0',
        boxShadow: '0 -2px 8px rgba(0,0,0,0.16)',
        zIndex: 8000,
      }}
    >
      <header className="slds-utility-panel__header slds-grid slds-shrink-none">
        <div className="slds-media slds-media_center">
          <div className="slds-media__figure">
            <span className="slds-icon_container">
              <svg className="slds-icon slds-icon_small slds-icon-text-default" aria-hidden="true">
                <use xlinkHref={`/assets/icons/utility-sprite/svg/symbols.svg#${utility.icon}`}></use>
              </svg>
            </span>
          </div>
          <div className="slds-media__body">
            <h2 id={`utility-panel-${utility.id}`}>{utility.label}</h2>
          </div>
        </div>
        <div className="slds-utility-panel__header-actions">
          <button className="slds-button slds-button_icon slds-button_icon-small" title="Close" onClick={onClose}>
            <svg className="slds-button__icon" aria-hidden="true">
              <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#minimize_window"></use>
            </svg>
            <span className="slds-assistive-text">Close Panel</span>
          </button>
        </div>
      </header>
      <div className="slds-utility-panel__body" style={{ padding: '1rem', overflowY: 'auto', flex: 1 }}>
        {utility.id === 'history' && (
          <div>
            <p className="slds-text-color_weak slds-m-bottom_small">Recently Viewed</p>
            <ul className="slds-has-dividers_bottom-space">
              <li className="slds-item">
                <a href="#" className="slds-truncate" style={{ color: '#0070d2' }}>Acme Corporation</a>
                <p className="slds-text-body_small slds-text-color_weak">Account • Viewed 2 mins ago</p>
              </li>
              <li className="slds-item">
                <a href="#" className="slds-truncate" style={{ color: '#0070d2' }}>John Smith</a>
                <p className="slds-text-body_small slds-text-color_weak">Contact • Viewed 5 mins ago</p>
              </li>
              <li className="slds-item">
                <a href="#" className="slds-truncate" style={{ color: '#0070d2' }}>Global Media - Platform Upgrade</a>
                <p className="slds-text-body_small slds-text-color_weak">Opportunity • Viewed 10 mins ago</p>
              </li>
            </ul>
          </div>
        )}
        {utility.id === 'notes' && (
          <div>
            <div className="slds-form-element slds-m-bottom_small">
              <label className="slds-form-element__label">Quick Note</label>
              <div className="slds-form-element__control">
                <textarea className="slds-textarea" placeholder="Type a note..." rows={4}></textarea>
              </div>
            </div>
            <button className="slds-button slds-button_brand">Save Note</button>
          </div>
        )}
        {utility.id === 'phone' && (
          <div>
            <div className="slds-form-element slds-m-bottom_small">
              <label className="slds-form-element__label">Phone Number</label>
              <div className="slds-form-element__control">
                <input type="tel" className="slds-input" placeholder="Enter phone number" />
              </div>
            </div>
            <button className="slds-button slds-button_brand slds-button_stretch">
              <svg className="slds-button__icon slds-button__icon_left" aria-hidden="true">
                <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#call"></use>
              </svg>
              Call
            </button>
          </div>
        )}
        {utility.id === 'omni' && (
          <div>
            <div className="slds-text-align_center slds-p-around_medium">
              <span className="slds-badge slds-badge_success">Available</span>
              <p className="slds-m-top_small slds-text-color_weak">Ready to receive work</p>
            </div>
            <div className="slds-m-top_medium">
              <p className="slds-text-title_caps slds-m-bottom_x-small">Channels</p>
              <ul>
                <li className="slds-p-vertical_xx-small">
                  <span className="slds-icon_container slds-icon-utility-chat slds-m-right_x-small">
                    <svg className="slds-icon slds-icon_x-small slds-icon-text-default" aria-hidden="true">
                      <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#chat"></use>
                    </svg>
                  </span>
                  Chat - Available
                </li>
                <li className="slds-p-vertical_xx-small">
                  <span className="slds-icon_container slds-icon-utility-email slds-m-right_x-small">
                    <svg className="slds-icon slds-icon_x-small slds-icon-text-default" aria-hidden="true">
                      <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#email"></use>
                    </svg>
                  </span>
                  Email - Available
                </li>
                <li className="slds-p-vertical_xx-small">
                  <span className="slds-icon_container slds-icon-utility-call slds-m-right_x-small">
                    <svg className="slds-icon slds-icon_x-small slds-icon-text-default" aria-hidden="true">
                      <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#call"></use>
                    </svg>
                  </span>
                  Voice - Available
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export function UtilityBar() {
  const [openUtility, setOpenUtility] = useState<string | null>(null)

  const toggleUtility = (id: string) => {
    setOpenUtility(openUtility === id ? null : id)
  }

  const openUtilityItem = defaultUtilities.find(u => u.id === openUtility)

  return (
    <footer
      className="slds-utility-bar_container"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 8001,
      }}
    >
      {/* Utility Panel */}
      {openUtilityItem && (
        <div style={{ position: 'relative' }}>
          <UtilityPanel
            utility={openUtilityItem}
            onClose={() => setOpenUtility(null)}
          />
        </div>
      )}

      {/* Utility Bar */}
      <ul className="slds-utility-bar" style={{
        display: 'flex',
        backgroundColor: '#ffffff',
        borderTop: '1px solid #c9c7c5',
        height: '2.5rem',
      }}>
        {defaultUtilities.map((utility) => {
          const isOpen = openUtility === utility.id
          return (
            <li
              key={utility.id}
              className={`slds-utility-bar__item ${isOpen ? 'slds-is-open' : ''}`}
              style={{
                borderRight: '1px solid #c9c7c5',
              }}
            >
              <button
                className="slds-button slds-utility-bar__action"
                onClick={() => toggleUtility(utility.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0 1rem',
                  height: '100%',
                  color: '#3e3e3c',
                  backgroundColor: isOpen ? '#f3f3f3' : 'transparent',
                }}
              >
                <svg className="slds-button__icon" aria-hidden="true" style={{ fill: '#706e6b', width: '1rem', height: '1rem' }}>
                  <use xlinkHref={`/assets/icons/utility-sprite/svg/symbols.svg#${utility.icon}`}></use>
                </svg>
                <span className="slds-utility-bar__text">{utility.label}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </footer>
  )
}
