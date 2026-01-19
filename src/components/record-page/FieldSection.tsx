import { useState } from 'react'
import { Field } from './Field'
import type { FieldSectionConfig, ObjectDefinition, RecordData } from '../../types'

interface FieldSectionProps {
  config: FieldSectionConfig
  objectDef: ObjectDefinition
  record: RecordData
  isEditing?: boolean
}

export function FieldSection({ config, objectDef, record, isEditing = false }: FieldSectionProps) {
  const [isCollapsed, setIsCollapsed] = useState(config.collapsed || false)
  // Enforce max 2 columns like Salesforce
  const columns = Math.min(config.columns || 2, 2) as 1 | 2

  // Get field definitions for fields in this section
  const sectionFields = config.fields
    .map((fieldName) => objectDef.fields.find((f) => f.apiName === fieldName))
    .filter(Boolean)

  return (
    <div className="slds-section slds-is-open">
      <h3 className="slds-section__title">
        <button
          type="button"
          className="slds-button slds-section__title-action"
          onClick={() => config.collapsible !== false && setIsCollapsed(!isCollapsed)}
        >
          <svg
            className={`slds-section__title-action-icon slds-button__icon slds-button__icon_left ${
              isCollapsed ? '' : 'slds-rotate-180'
            }`}
            aria-hidden="true"
            style={{ transform: isCollapsed ? 'rotate(-90deg)' : 'rotate(0deg)' }}
          >
            <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#chevrondown"></use>
          </svg>
          <span className="slds-truncate" title={config.label}>
            {config.label}
          </span>
        </button>
      </h3>
      <div
        className="slds-section__content"
        style={{ display: isCollapsed ? 'none' : 'block', padding: '0.75rem 1rem' }}
      >
        <div className={`field-grid columns-${columns}`}>
          {sectionFields.map((fieldDef) => (
            <Field
              key={fieldDef!.apiName}
              definition={fieldDef!}
              value={record[fieldDef!.apiName]}
              isEditing={isEditing}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
