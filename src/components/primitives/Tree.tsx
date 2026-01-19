import { useState } from 'react'

export interface TreeItem {
  id: string
  label: string
  iconName?: string
  href?: string
  disabled?: boolean
  children?: TreeItem[]
  metatext?: string
}

interface TreeProps {
  items: TreeItem[]
  selectedItem?: string
  onItemSelect?: (item: TreeItem) => void
  defaultExpanded?: string[]
  className?: string
}

export function Tree({
  items,
  selectedItem,
  onItemSelect,
  defaultExpanded = [],
  className = '',
}: TreeProps) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(defaultExpanded))

  const toggleExpand = (itemId: string) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(itemId)) {
        next.delete(itemId)
      } else {
        next.add(itemId)
      }
      return next
    })
  }

  return (
    <div className={`slds-tree_container ${className}`} role="application">
      <h4 className="slds-assistive-text" id="treeheading">
        Tree Navigation
      </h4>
      <ul
        className="slds-tree"
        role="tree"
        aria-labelledby="treeheading"
      >
        {items.map((item) => (
          <TreeNode
            key={item.id}
            item={item}
            level={1}
            selectedItem={selectedItem}
            onItemSelect={onItemSelect}
            expanded={expanded}
            toggleExpand={toggleExpand}
          />
        ))}
      </ul>
    </div>
  )
}

interface TreeNodeProps {
  item: TreeItem
  level: number
  selectedItem?: string
  onItemSelect?: (item: TreeItem) => void
  expanded: Set<string>
  toggleExpand: (itemId: string) => void
}

function TreeNode({
  item,
  level,
  selectedItem,
  onItemSelect,
  expanded,
  toggleExpand,
}: TreeNodeProps) {
  const hasChildren = item.children && item.children.length > 0
  const isExpanded = expanded.has(item.id)
  const isSelected = selectedItem === item.id

  return (
    <li
      role="treeitem"
      aria-level={level}
      aria-expanded={hasChildren ? isExpanded : undefined}
      aria-selected={isSelected}
    >
      <div className={`slds-tree__item ${isSelected ? 'slds-is-selected' : ''}`}>
        {hasChildren ? (
          <button
            className="slds-button slds-button_icon slds-m-right_x-small"
            aria-hidden="true"
            tabIndex={-1}
            onClick={() => toggleExpand(item.id)}
          >
            <svg className="slds-button__icon slds-button__icon_small" aria-hidden="true">
              <use xlinkHref={`/assets/icons/utility-sprite/svg/symbols.svg#${isExpanded ? 'chevrondown' : 'chevronright'}`}></use>
            </svg>
            <span className="slds-assistive-text">Toggle</span>
          </button>
        ) : (
          <span className="slds-button slds-button_icon slds-m-right_x-small slds-is-disabled" aria-hidden="true"></span>
        )}
        <span className="slds-tree__item-label slds-truncate" title={item.label}>
          <a
            href={item.href || '#'}
            onClick={(e) => {
              if (!item.href) e.preventDefault()
              if (!item.disabled) onItemSelect?.(item)
            }}
            aria-disabled={item.disabled}
          >
            {item.iconName && (
              <span className="slds-icon_container slds-m-right_x-small">
                <svg className="slds-icon slds-icon_x-small slds-icon-text-default" aria-hidden="true">
                  <use xlinkHref={`/assets/icons/utility-sprite/svg/symbols.svg#${item.iconName}`}></use>
                </svg>
              </span>
            )}
            {item.label}
          </a>
        </span>
        {item.metatext && (
          <span className="slds-tree__item-meta slds-truncate" title={item.metatext}>
            {item.metatext}
          </span>
        )}
      </div>
      {hasChildren && isExpanded && (
        <ul role="group">
          {item.children!.map((child) => (
            <TreeNode
              key={child.id}
              item={child}
              level={level + 1}
              selectedItem={selectedItem}
              onItemSelect={onItemSelect}
              expanded={expanded}
              toggleExpand={toggleExpand}
            />
          ))}
        </ul>
      )}
    </li>
  )
}
