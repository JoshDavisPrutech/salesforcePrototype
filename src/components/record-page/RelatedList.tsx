import { useNavigate } from 'react-router-dom'
import { usePrototypeStore } from '../../store/prototypeStore'
import { Icon, Button } from '../primitives'
import type { RelatedListConfig, RecordData } from '../../types'

interface RelatedListProps {
  config: RelatedListConfig
  parentRecord: RecordData
}

export function RelatedList({ config, parentRecord: _parentRecord }: RelatedListProps) {
  const navigate = useNavigate()
  const { getObject, getRecords } = usePrototypeStore()

  const objectDef = getObject(config.object)
  const allRecords = getRecords(config.object)

  // Filter records that belong to this parent (mock relationship)
  // In a real implementation, this would use the relationship field
  const relatedRecords = allRecords.slice(0, config.limit || 5)

  // Determine which columns to show
  const columns = config.columns || objectDef?.fields.slice(0, 3).map((f) => f.apiName) || ['Name']

  const handleViewAll = () => {
    navigate(`/object/${config.object}`)
  }

  const handleRecordClick = (recordId: string) => {
    navigate(`/object/${config.object}/${recordId}`)
  }

  const handleNew = () => {
    // Would open a modal in a real implementation
    console.log('New record')
  }

  return (
    <article className="slds-card slds-m-top_medium">
      <div className="slds-card__header slds-grid">
        <header className="slds-media slds-media_center slds-has-flexi-truncate">
          <div className="slds-media__figure">
            {objectDef && <Icon name={objectDef.icon} size="small" />}
          </div>
          <div className="slds-media__body">
            <h2 className="slds-card__header-title">
              <a
                className="slds-card__header-link slds-truncate"
                onClick={(e) => {
                  e.preventDefault()
                  handleViewAll()
                }}
                href="#"
              >
                <span>{objectDef?.pluralLabel || `${config.object}s`}</span>
                <span className="slds-text-title slds-m-left_xx-small">({relatedRecords.length})</span>
              </a>
            </h2>
          </div>
          <div className="slds-no-flex">
            <Button variant="neutral" onClick={handleNew}>
              New
            </Button>
          </div>
        </header>
      </div>
      <div className="slds-card__body">
        {relatedRecords.length > 0 ? (
          <table className="slds-table slds-table_cell-buffer slds-table_bordered slds-no-row-hover">
            <thead>
              <tr className="slds-line-height_reset">
                {columns.map((col) => {
                  const fieldDef = objectDef?.fields.find((f) => f.apiName === col)
                  return (
                    <th key={col} scope="col">
                      <div className="slds-truncate" title={fieldDef?.label || col}>
                        {fieldDef?.label || col}
                      </div>
                    </th>
                  )
                })}
                <th scope="col" style={{ width: '3.25rem' }}>
                  <span className="slds-assistive-text">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {relatedRecords.map((record) => (
                <tr key={record.Id} className="slds-hint-parent">
                  {columns.map((col, index) => (
                    <td key={col} data-label={col}>
                      <div className="slds-truncate">
                        {index === 0 ? (
                          <a
                            onClick={(e) => {
                              e.preventDefault()
                              handleRecordClick(record.Id)
                            }}
                            href="#"
                            style={{ color: '#0070d2' }}
                          >
                            {String(record[col] || '—')}
                          </a>
                        ) : (
                          String(record[col] || '—')
                        )}
                      </div>
                    </td>
                  ))}
                  <td>
                    <button className="slds-button slds-button_icon slds-button_icon-border-filled slds-button_icon-x-small">
                      <svg className="slds-button__icon" aria-hidden="true">
                        <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#down"></use>
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="slds-card__body_inner">
            <p className="slds-text-color_weak">No {objectDef?.pluralLabel?.toLowerCase() || 'records'} found.</p>
          </div>
        )}
      </div>
      <footer className="slds-card__footer">
        <a
          className="slds-card__footer-action"
          onClick={(e) => {
            e.preventDefault()
            handleViewAll()
          }}
          href="#"
        >
          View All
          <span className="slds-assistive-text">{objectDef?.pluralLabel || config.object}</span>
        </a>
      </footer>
    </article>
  )
}
