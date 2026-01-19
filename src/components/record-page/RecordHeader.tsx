import { useState } from 'react'
import { Icon, Button, Modal } from '../primitives'
import type { RecordHeaderConfig, ObjectDefinition, RecordData, FieldDefinition, QuickActionConfig } from '../../types'

interface RecordHeaderProps {
  config?: RecordHeaderConfig
  objectDef: ObjectDefinition
  record: RecordData
  onEdit?: () => void
  quickActions?: QuickActionConfig[]
}

// Format highlight field value
function formatHighlightValue(value: unknown, fieldDef: FieldDefinition | undefined): string {
  if (value === null || value === undefined || value === '') {
    return '—'
  }

  if (!fieldDef) return String(value)

  switch (fieldDef.type) {
    case 'currency':
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(Number(value))
    case 'percent':
      return `${value}%`
    case 'date':
      return new Date(String(value)).toLocaleDateString()
    default:
      return String(value)
  }
}

export function RecordHeader({ config, objectDef, record, onEdit, quickActions = [] }: RecordHeaderProps) {
  const [activeModal, setActiveModal] = useState<QuickActionConfig | null>(null)
  const [showOverflow, setShowOverflow] = useState(false)

  const recordName = record.Name || record[objectDef.nameField || 'Name'] || 'Untitled'
  const highlightFields = config?.highlightFields || []

  const handleActionClick = (action: QuickActionConfig) => {
    if (action.modalConfig) {
      setActiveModal(action)
    }
    setShowOverflow(false)
  }

  const handleModalClose = () => {
    setActiveModal(null)
  }

  const handleModalSubmit = () => {
    // In a real app, this would perform the action
    setActiveModal(null)
  }

  // Show first 3 quick actions as buttons, rest in overflow menu
  const visibleActions = quickActions.slice(0, 3)
  const overflowActions = quickActions.slice(3)
  const hasOverflow = overflowActions.length > 0

  return (
    <div className="slds-page-header">
      <div className="slds-page-header__row">
        <div className="slds-page-header__col-title">
          <div className="slds-media">
            <div className="slds-media__figure">
              <Icon name={objectDef.icon} size="large" />
            </div>
            <div className="slds-media__body">
              <div className="slds-page-header__name">
                <div className="slds-page-header__name-title">
                  <span className="slds-page-header__name-meta">{objectDef.label}</span>
                  <h1>
                    <span className="slds-page-header__title slds-truncate" title={String(recordName)}>
                      {String(recordName)}
                    </span>
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="slds-page-header__col-actions">
          <div className="slds-page-header__controls">
            <div className="slds-page-header__control">
              <ul className="slds-button-group-list">
                {/* Quick Action buttons */}
                {visibleActions.map((action) => {
                  const iconName = action.iconName?.replace('utility:', '') || 'add'
                  return (
                    <li key={action.id}>
                      <Button variant="neutral" iconName={iconName} onClick={() => handleActionClick(action)}>
                        {action.label}
                      </Button>
                    </li>
                  )
                })}
                <li>
                  <Button variant="neutral" onClick={onEdit}>
                    Edit
                  </Button>
                </li>
                <li>
                  <div
                    className={`slds-dropdown-trigger slds-dropdown-trigger_click ${showOverflow ? 'slds-is-open' : ''}`}
                    style={{ position: 'relative' }}
                  >
                    <Button
                      variant="icon"
                      iconName="down"
                      className="slds-button_icon-border-filled"
                      onClick={() => setShowOverflow(!showOverflow)}
                    />
                    {showOverflow && (hasOverflow || true) && (
                      <div className="slds-dropdown slds-dropdown_right slds-dropdown_actions" style={{ position: 'absolute', top: '100%', right: 0, minWidth: '12rem' }}>
                        <ul className="slds-dropdown__list" role="menu">
                          {overflowActions.map((action) => {
                            const iconName = action.iconName?.replace('utility:', '') || 'add'
                            return (
                              <li key={action.id} className="slds-dropdown__item" role="presentation">
                                <a role="menuitem" tabIndex={0} onClick={() => handleActionClick(action)}>
                                  <span className="slds-truncate" title={action.label}>
                                    <Icon name={iconName} category="utility" size="x-small" className="slds-m-right_x-small" />
                                    {action.label}
                                  </span>
                                </a>
                              </li>
                            )
                          })}
                          <li className="slds-dropdown__item" role="presentation">
                            <a role="menuitem" tabIndex={0}>
                              <span className="slds-truncate" title="Delete">
                                <Icon name="delete" category="utility" size="x-small" className="slds-m-right_x-small" />
                                Delete
                              </span>
                            </a>
                          </li>
                          <li className="slds-dropdown__item" role="presentation">
                            <a role="menuitem" tabIndex={0}>
                              <span className="slds-truncate" title="Clone">
                                <Icon name="copy" category="utility" size="x-small" className="slds-m-right_x-small" />
                                Clone
                              </span>
                            </a>
                          </li>
                        </ul>
                      </div>
                    )}
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {config?.showHighlights && highlightFields.length > 0 && (
        <div className="slds-page-header__row slds-page-header__row_gutters">
          <div className="slds-page-header__col-details">
            <ul className="slds-page-header__detail-row">
              {highlightFields.map((fieldName) => {
                const fieldDef = objectDef.fields.find((f) => f.apiName === fieldName)
                const value = record[fieldName]
                return (
                  <li key={fieldName} className="slds-page-header__detail-block">
                    <p className="slds-text-title slds-truncate" title={fieldDef?.label || fieldName}>
                      {fieldDef?.label || fieldName}
                    </p>
                    <p className="slds-text-body_regular slds-truncate" title={String(value || '—')}>
                      {formatHighlightValue(value, fieldDef)}
                    </p>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      )}

      {/* Quick Action Modal */}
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
