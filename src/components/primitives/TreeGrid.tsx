import { useState, ReactNode } from 'react'

export interface TreeGridColumn {
  key: string
  label: string
  width?: string
}

export interface TreeGridRow {
  id: string
  cells: Record<string, ReactNode>
  children?: TreeGridRow[]
  disabled?: boolean
}

interface TreeGridProps {
  columns: TreeGridColumn[]
  rows: TreeGridRow[]
  defaultExpanded?: string[]
  onRowSelect?: (row: TreeGridRow) => void
  selectedRowId?: string
  className?: string
}

export function TreeGrid({
  columns,
  rows,
  defaultExpanded = [],
  onRowSelect,
  selectedRowId,
  className = '',
}: TreeGridProps) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(defaultExpanded))

  const toggleExpand = (rowId: string) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(rowId)) {
        next.delete(rowId)
      } else {
        next.add(rowId)
      }
      return next
    })
  }

  const renderRows = (rowList: TreeGridRow[], level: number = 1): ReactNode => {
    return rowList.map((row) => {
      const hasChildren = row.children && row.children.length > 0
      const isExpanded = expanded.has(row.id)
      const isSelected = selectedRowId === row.id

      return (
        <>
          <tr
            key={row.id}
            className={`slds-hint-parent ${isSelected ? 'slds-is-selected' : ''}`}
            aria-level={level}
            aria-expanded={hasChildren ? isExpanded : undefined}
            aria-selected={isSelected}
            onClick={() => onRowSelect?.(row)}
          >
            {columns.map((column, colIndex) => (
              <td
                key={column.key}
                data-label={column.label}
                style={{ paddingLeft: colIndex === 0 ? `${level * 1.5}rem` : undefined }}
              >
                {colIndex === 0 && hasChildren && (
                  <button
                    className="slds-button slds-button_icon slds-button_icon-x-small slds-m-right_x-small"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleExpand(row.id)
                    }}
                  >
                    <svg className="slds-button__icon slds-button__icon_small" aria-hidden="true">
                      <use
                        xlinkHref={`/assets/icons/utility-sprite/svg/symbols.svg#${isExpanded ? 'chevrondown' : 'chevronright'}`}
                      ></use>
                    </svg>
                    <span className="slds-assistive-text">Toggle</span>
                  </button>
                )}
                {colIndex === 0 && !hasChildren && (
                  <span className="slds-m-left_large"></span>
                )}
                {row.cells[column.key]}
              </td>
            ))}
          </tr>
          {hasChildren && isExpanded && renderRows(row.children!, level + 1)}
        </>
      )
    })
  }

  return (
    <table className={`slds-table slds-table_bordered slds-table_cell-buffer slds-tree slds-table_tree ${className}`} role="treegrid">
      <thead>
        <tr className="slds-line-height_reset">
          {columns.map((column) => (
            <th key={column.key} scope="col" style={{ width: column.width }}>
              <div className="slds-truncate" title={column.label}>
                {column.label}
              </div>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{renderRows(rows)}</tbody>
    </table>
  )
}
