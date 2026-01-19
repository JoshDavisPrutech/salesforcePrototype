import { useState, useMemo } from 'react'
import { DataTable } from './DataTable'
import { Icon, Button } from '../primitives'
import type { ListPageDefinition, ObjectDefinition, RecordData } from '../../types'

interface ListViewProps {
  pageConfig: ListPageDefinition
  objectDef: ObjectDefinition
  records: RecordData[]
}

export function ListView({ pageConfig, objectDef, records }: ListViewProps) {
  const [sortField, setSortField] = useState(pageConfig.defaultSort?.field || pageConfig.columns[0]?.field || 'Name')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>(pageConfig.defaultSort?.direction || 'asc')
  const [searchTerm, setSearchTerm] = useState('')

  // Filter and sort records
  const filteredRecords = useMemo(() => {
    let result = [...records]

    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      result = result.filter((record) =>
        Object.values(record).some((val) => String(val).toLowerCase().includes(term))
      )
    }

    // Apply sorting
    result.sort((a, b) => {
      const aVal = a[sortField]
      const bVal = b[sortField]

      if (aVal === null || aVal === undefined) return 1
      if (bVal === null || bVal === undefined) return -1

      let comparison = 0
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        comparison = aVal - bVal
      } else {
        comparison = String(aVal).localeCompare(String(bVal))
      }

      return sortDirection === 'asc' ? comparison : -comparison
    })

    return result
  }, [records, searchTerm, sortField, sortDirection])

  const handleSort = (field: string, direction: 'asc' | 'desc') => {
    setSortField(field)
    setSortDirection(direction)
  }

  const handleNew = () => {
    // Would open a modal or navigate to new record page
    console.log('New record')
  }

  return (
    <div className="list-view-container">
      {/* List View Header */}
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
                    <h1>
                      <span className="slds-page-header__title slds-truncate" title={objectDef.pluralLabel}>
                        {objectDef.pluralLabel}
                      </span>
                    </h1>
                  </div>
                </div>
                <p className="slds-page-header__name-meta">
                  {filteredRecords.length} {filteredRecords.length === 1 ? 'item' : 'items'} • Sorted by{' '}
                  {objectDef.fields.find((f) => f.apiName === sortField)?.label || sortField}
                </p>
              </div>
            </div>
          </div>
          <div className="slds-page-header__col-actions">
            <div className="slds-page-header__controls">
              <div className="slds-page-header__control">
                <div
                  className="slds-form-element slds-lookup"
                  style={{ maxWidth: '200px', marginRight: '0.5rem' }}
                >
                  <div className="slds-form-element__control slds-input-has-icon slds-input-has-icon_left">
                    <svg
                      className="slds-icon slds-input__icon slds-input__icon_left slds-icon-text-default"
                      aria-hidden="true"
                    >
                      <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#search"></use>
                    </svg>
                    <input
                      type="search"
                      className="slds-input"
                      placeholder="Search this list..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
              </div>
              <div className="slds-page-header__control">
                <ul className="slds-button-group-list">
                  <li>
                    <Button variant="neutral" onClick={handleNew}>
                      New
                    </Button>
                  </li>
                  <li>
                    <button className="slds-button slds-button_icon slds-button_icon-border-filled" title="Refresh">
                      <svg className="slds-button__icon" aria-hidden="true">
                        <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#refresh"></use>
                      </svg>
                      <span className="slds-assistive-text">Refresh</span>
                    </button>
                  </li>
                  <li>
                    <button className="slds-button slds-button_icon slds-button_icon-border-filled" title="Filters">
                      <svg className="slds-button__icon" aria-hidden="true">
                        <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#filterList"></use>
                      </svg>
                      <span className="slds-assistive-text">Filters</span>
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <DataTable
        objectDef={objectDef}
        columns={pageConfig.columns}
        records={filteredRecords}
        onSort={handleSort}
        sortField={sortField}
        sortDirection={sortDirection}
      />
    </div>
  )
}
