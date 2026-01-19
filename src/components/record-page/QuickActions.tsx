import { useState } from 'react'
import { Button, Modal, Icon } from '../primitives'
import type { QuickActionsConfig, QuickActionConfig } from '../../types'

interface QuickActionsProps {
  config: QuickActionsConfig
  onAction?: (actionId: string, action?: string) => void
}

export function QuickActions({ config, onAction }: QuickActionsProps) {
  const [activeModal, setActiveModal] = useState<QuickActionConfig | null>(null)
  const [showOverflow, setShowOverflow] = useState(false)

  const maxVisible = config.maxVisible || 6
  const visibleActions = config.actions.slice(0, maxVisible)
  const overflowActions = config.actions.slice(maxVisible)
  const hasOverflow = overflowActions.length > 0

  const handleActionClick = (action: QuickActionConfig) => {
    if (action.modalConfig) {
      setActiveModal(action)
    } else if (onAction) {
      onAction(action.id, action.action)
    }
  }

  const handleModalClose = () => {
    setActiveModal(null)
  }

  const handleModalSubmit = () => {
    if (activeModal && onAction) {
      onAction(activeModal.id, activeModal.action)
    }
    setActiveModal(null)
  }

  const renderActionButton = (action: QuickActionConfig) => {
    const iconName = action.iconName?.replace('utility:', '') || 'add'

    return (
      <li key={action.id} className="slds-button-group-item">
        <Button
          variant="neutral"
          iconName={iconName}
          onClick={() => handleActionClick(action)}
        >
          {action.label}
        </Button>
      </li>
    )
  }

  const renderDropdownItem = (action: QuickActionConfig) => {
    const iconName = action.iconName?.replace('utility:', '') || 'add'

    return (
      <li key={action.id} className="slds-dropdown__item" role="presentation">
        <a
          role="menuitem"
          tabIndex={0}
          onClick={() => {
            handleActionClick(action)
            setShowOverflow(false)
          }}
        >
          <span className="slds-truncate" title={action.label}>
            <Icon name={iconName} category="utility" size="x-small" className="slds-m-right_x-small" />
            {action.label}
          </span>
        </a>
      </li>
    )
  }

  return (
    <div className="quick-actions slds-m-bottom_medium">
      <div className="slds-card">
        <div className="slds-card__header slds-grid">
          <header className="slds-media slds-media_center slds-has-flexi-truncate">
            <div className="slds-media__body">
              <h2 className="slds-card__header-title">
                <span className="slds-text-heading_small">Quick Actions</span>
              </h2>
            </div>
          </header>
        </div>
        <div className="slds-card__body slds-card__body_inner">
          {config.layout === 'dropdown' ? (
            // Dropdown layout
            <div className="slds-dropdown-trigger slds-dropdown-trigger_click slds-is-open">
              <Button
                variant="neutral"
                iconName="down"
                iconPosition="right"
                onClick={() => setShowOverflow(!showOverflow)}
              >
                Actions
              </Button>
              {showOverflow && (
                <div className="slds-dropdown slds-dropdown_left">
                  <ul className="slds-dropdown__list" role="menu">
                    {config.actions.map(renderDropdownItem)}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            // Horizontal button group layout (default)
            <div className="slds-button-group-row">
              <ul className="slds-button-group-list">
                {visibleActions.map(renderActionButton)}
                {hasOverflow && (
                  <li className="slds-button-group-item">
                    <div
                      className={`slds-dropdown-trigger slds-dropdown-trigger_click ${showOverflow ? 'slds-is-open' : ''}`}
                      style={{ position: 'relative' }}
                    >
                      <Button
                        variant="icon"
                        iconName="down"
                        onClick={() => setShowOverflow(!showOverflow)}
                        aria-haspopup="true"
                        className="slds-button slds-button_icon slds-button_icon-border-filled"
                      />
                      {showOverflow && (
                        <div className="slds-dropdown slds-dropdown_right" style={{ position: 'absolute', top: '100%', right: 0 }}>
                          <ul className="slds-dropdown__list" role="menu">
                            {overflowActions.map(renderDropdownItem)}
                          </ul>
                        </div>
                      )}
                    </div>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Action Modal */}
      <Modal
        isOpen={activeModal !== null}
        onClose={handleModalClose}
        title={activeModal?.modalConfig?.title || activeModal?.label || 'Action'}
        size="medium"
        footer={
          <>
            <Button variant="neutral" onClick={handleModalClose}>
              Cancel
            </Button>
            <Button variant="brand" onClick={handleModalSubmit}>
              Save
            </Button>
          </>
        }
      >
        <div className="slds-form slds-form_stacked">
          {activeModal?.modalConfig?.fields?.map((field) => (
            <div key={field} className="slds-form-element">
              <label className="slds-form-element__label" htmlFor={`field-${field}`}>
                {field}
              </label>
              <div className="slds-form-element__control">
                <input
                  type="text"
                  id={`field-${field}`}
                  className="slds-input"
                  placeholder={`Enter ${field.toLowerCase()}`}
                />
              </div>
            </div>
          )) || (
            <p className="slds-text-body_regular">
              Perform "{activeModal?.label}" action on this record.
            </p>
          )}
        </div>
      </Modal>
    </div>
  )
}
