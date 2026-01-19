import type { FieldDefinition, FieldType } from '../../types'

interface FieldProps {
  definition: FieldDefinition
  value: unknown
  isEditing?: boolean
  onChange?: (value: unknown) => void
}

// Format value based on field type
function formatValue(value: unknown, type: FieldType): string {
  if (value === null || value === undefined || value === '') {
    return '—'
  }

  switch (type) {
    case 'currency':
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(Number(value))

    case 'percent':
      return `${value}%`

    case 'phone':
      return String(value)

    case 'date':
      return new Date(String(value)).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })

    case 'datetime':
      return new Date(String(value)).toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      })

    case 'checkbox':
      return value ? 'Yes' : 'No'

    case 'url':
      return String(value)

    case 'email':
      return String(value)

    default:
      return String(value)
  }
}

// Render clickable fields (email, phone, url)
function renderClickableValue(value: unknown, type: FieldType): React.ReactNode {
  const stringValue = String(value)

  switch (type) {
    case 'email':
      return (
        <a href={`mailto:${stringValue}`} className="slds-truncate" style={{ color: '#0070d2' }}>
          {stringValue}
        </a>
      )

    case 'phone':
      return (
        <a href={`tel:${stringValue}`} className="slds-truncate" style={{ color: '#0070d2' }}>
          {stringValue}
        </a>
      )

    case 'url':
      const url = stringValue.startsWith('http') ? stringValue : `https://${stringValue}`
      return (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="slds-truncate"
          style={{ color: '#0070d2' }}
        >
          {stringValue}
        </a>
      )

    case 'checkbox':
      return (
        <span className={`slds-checkbox_faux ${value ? 'slds-is-selected' : ''}`}>
          {value ? (
            <svg className="slds-icon slds-icon_x-small slds-icon-text-success" aria-hidden="true">
              <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#check"></use>
            </svg>
          ) : null}
        </span>
      )

    default:
      return formatValue(value, type)
  }
}

export function Field({ definition, value, isEditing = false }: FieldProps) {
  const { label, type } = definition

  if (isEditing) {
    // Edit mode - render input
    return (
      <div className="field-item">
        <div className="slds-form-element">
          <label className="slds-form-element__label">
            {definition.required && (
              <abbr className="slds-required" title="required">
                *{' '}
              </abbr>
            )}
            {label}
          </label>
          <div className="slds-form-element__control">
            {type === 'textarea' ? (
              <textarea className="slds-textarea" defaultValue={String(value || '')} />
            ) : type === 'picklist' ? (
              <select className="slds-select" defaultValue={String(value || '')}>
                <option value="">--None--</option>
                {definition.options?.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : type === 'checkbox' ? (
              <div className="slds-checkbox">
                <input type="checkbox" defaultChecked={Boolean(value)} id={`field-${definition.apiName}`} />
                <label className="slds-checkbox__label" htmlFor={`field-${definition.apiName}`}>
                  <span className="slds-checkbox_faux"></span>
                </label>
              </div>
            ) : (
              <input
                type={type === 'number' || type === 'currency' || type === 'percent' ? 'number' : 'text'}
                className="slds-input"
                defaultValue={String(value || '')}
              />
            )}
          </div>
        </div>
      </div>
    )
  }

  // View mode - render read-only field
  return (
    <div className="field-item">
      <div className="field-label">{label}</div>
      <div className="field-value">
        {['email', 'phone', 'url', 'checkbox'].includes(type)
          ? renderClickableValue(value, type)
          : formatValue(value, type)}
      </div>
    </div>
  )
}
