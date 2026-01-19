import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { ListColumnConfig, ObjectDefinition, RecordData } from '../../types'

interface DataTableProps {
  objectDef: ObjectDefinition
  columns: ListColumnConfig[]
  records: RecordData[]
  onSort?: (field: string, direction: 'asc' | 'desc') => void
  sortField?: string
  sortDirection?: 'asc' | 'desc'
}

export function DataTable({
  objectDef,
  columns,
  records,
  onSort,
  sortField,
  sortDirection,
}: DataTableProps) {
  const navigate = useNavigate()
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())

  const toggleRow = (id: string) => {
    const newSelected = new Set(selectedRows)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedRows(newSelected)
  }

  const toggleAll = () => {
    if (selectedRows.size === records.length) {
      setSelectedRows(new Set())
    } else {
      setSelectedRows(new Set(records.map((r) => r.Id)))
    }
  }

  const handleSort = (field: string) => {
    if (!onSort) return
    const newDirection = sortField === field && sortDirection === 'asc' ? 'desc' : 'asc'
    onSort(field, newDirection)
  }

  const handleRowClick = (recordId: string) => {
    navigate(`/object/${objectDef.apiName}/${recordId}`)
  }

  // Format cell value based on field type
  const formatCellValue = (value: unknown, fieldName: string): string => {
    if (value === null || value === undefined || value === '') {
      return '—'
    }

    const fieldDef = objectDef.fields.find((f) => f.apiName === fieldName)
    if (!fieldDef) return String(value)

    switch (fieldDef.type) {
      case 'currency':
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
        }).format(Number(value))
      case 'percent':
        return `${value}%`
      case 'date':
        return new Date(String(value)).toLocaleDateString()
      case 'checkbox':
        return value ? 'Yes' : 'No'
      default:
        return String(value)
    }
  }

  return (
    <table className="slds-table slds-table_cell-buffer slds-table_bordered slds-table_fixed-layout">
      <thead>
        <tr className="slds-line-height_reset">
          <th className="slds-text-align_right" scope="col" style={{ width: '3.25rem' }}>
            <div className="slds-checkbox">
              <input
                type="checkbox"
                id="select-all"
                checked={selectedRows.size === records.length && records.length > 0}
                onChange={toggleAll}
              />
              <label className="slds-checkbox__label" htmlFor="select-all">
                <span className="slds-checkbox_faux"></span>
                <span className="slds-assistive-text">Select All</span>
              </label>
            </div>
          </th>
          {columns.map((col) => {
            const fieldDef = objectDef.fields.find((f) => f.apiName === col.field)
            const isSorted = sortField === col.field
            return (
              <th
                key={col.field}
                scope="col"
                className={col.sortable !== false ? 'slds-is-sortable' : ''}
                style={col.width ? { width: `${col.width}px` } : undefined}
                onClick={() => col.sortable !== false && handleSort(col.field)}
              >
                <a className="slds-th__action slds-text-link_reset" role="button" tabIndex={0}>
                  <span className="slds-assistive-text">Sort by: </span>
                  <div className="slds-grid slds-grid_vertical-align-center slds-has-flexi-truncate">
                    <span className="slds-truncate" title={col.label || fieldDef?.label || col.field}>
                      {col.label || fieldDef?.label || col.field}
                    </span>
                    {col.sortable !== false && (
                      <span className="slds-icon_container slds-icon-utility-arrowdown">
                        <svg
                          className={`slds-icon slds-icon-text-default slds-is-sortable__icon ${
                            isSorted && sortDirection === 'desc' ? 'slds-is-sorted_desc' : ''
                          }`}
                          aria-hidden="true"
                          style={{
                            opacity: isSorted ? 1 : 0.5,
                            transform: isSorted && sortDirection === 'desc' ? 'rotate(180deg)' : 'none',
                          }}
                        >
                          <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#arrowdown"></use>
                        </svg>
                      </span>
                    )}
                  </div>
                </a>
              </th>
            )
          })}
          <th scope="col" style={{ width: '3.25rem' }}>
            <span className="slds-assistive-text">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {records.map((record) => (
          <tr
            key={record.Id}
            className={`slds-hint-parent ${selectedRows.has(record.Id) ? 'slds-is-selected' : ''}`}
          >
            <td className="slds-text-align_right" style={{ width: '3.25rem' }}>
              <div className="slds-checkbox">
                <input
                  type="checkbox"
                  id={`select-${record.Id}`}
                  checked={selectedRows.has(record.Id)}
                  onChange={() => toggleRow(record.Id)}
                />
                <label className="slds-checkbox__label" htmlFor={`select-${record.Id}`}>
                  <span className="slds-checkbox_faux"></span>
                  <span className="slds-assistive-text">Select row</span>
                </label>
              </div>
            </td>
            {columns.map((col, colIndex) => (
              <td key={col.field} data-label={col.label || col.field}>
                <div className="slds-truncate" title={formatCellValue(record[col.field], col.field)}>
                  {colIndex === 0 ? (
                    <a
                      onClick={(e) => {
                        e.preventDefault()
                        handleRowClick(record.Id)
                      }}
                      href="#"
                      style={{ color: '#0070d2' }}
                    >
                      {formatCellValue(record[col.field], col.field)}
                    </a>
                  ) : (
                    formatCellValue(record[col.field], col.field)
                  )}
                </div>
              </td>
            ))}
            <td>
              <button className="slds-button slds-button_icon slds-button_icon-border-filled slds-button_icon-x-small">
                <svg className="slds-button__icon" aria-hidden="true">
                  <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#down"></use>
                </svg>
                <span className="slds-assistive-text">Show actions</span>
              </button>
            </td>
          </tr>
        ))}
        {records.length === 0 && (
          <tr>
            <td colSpan={columns.length + 2} className="slds-text-align_center slds-p-around_medium">
              <p className="slds-text-color_weak">No records found.</p>
            </td>
          </tr>
        )}
      </tbody>
    </table>
  )
}
