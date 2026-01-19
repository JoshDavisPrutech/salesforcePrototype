import { useState } from 'react'
import { Icon } from './Icon'

export type ActivityType = 'call' | 'email' | 'event' | 'task'

export interface ActivityTimelineItem {
  id: string
  type: ActivityType
  title: string
  description?: string
  datetime: string
  user?: {
    id: string
    name: string
  }
  hasError?: boolean
  details?: React.ReactNode
  fields?: Array<{
    label: string
    value: string
  }>
}

interface ActivityTimelineProps {
  items: ActivityTimelineItem[]
  variant?: 'default' | 'narrow'
  onItemClick?: (item: ActivityTimelineItem) => void
}

interface GroupedActivities {
  key: string
  label: string
  sublabel?: string
  items: ActivityTimelineItem[]
}

const activityIconMap: Record<ActivityType, { icon: string; bgClass: string }> = {
  call: { icon: 'log_a_call', bgClass: 'slds-icon-standard-log-a-call' },
  email: { icon: 'email', bgClass: 'slds-icon-standard-email' },
  event: { icon: 'event', bgClass: 'slds-icon-standard-event' },
  task: { icon: 'task', bgClass: 'slds-icon-standard-task' },
}

function formatDateTime(datetime: string): string {
  const date = new Date(datetime)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays === 0) {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  } else if (diffDays === 1) {
    return 'Yesterday'
  } else if (diffDays < 7) {
    return date.toLocaleDateString('en-US', { weekday: 'long' })
  } else {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }
}

function groupActivitiesByDate(items: ActivityTimelineItem[]): GroupedActivities[] {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const currentMonth = now.getMonth()
  const currentYear = now.getFullYear()

  const groups: Map<string, GroupedActivities> = new Map()

  // Sort items by date (newest first)
  const sortedItems = [...items].sort((a, b) =>
    new Date(b.datetime).getTime() - new Date(a.datetime).getTime()
  )

  for (const item of sortedItems) {
    const itemDate = new Date(item.datetime)
    const itemDay = new Date(itemDate.getFullYear(), itemDate.getMonth(), itemDate.getDate())

    let groupKey: string
    let groupLabel: string
    let sublabel: string | undefined

    // Check if item is in the future (upcoming)
    if (itemDay >= today) {
      groupKey = 'upcoming'
      groupLabel = 'Upcoming & Overdue'
    } else {
      const itemMonth = itemDate.getMonth()
      const itemYear = itemDate.getFullYear()

      // Format: "January • 2026"
      const monthName = itemDate.toLocaleDateString('en-US', { month: 'long' })
      groupKey = `${itemYear}-${String(itemMonth).padStart(2, '0')}`
      groupLabel = `${monthName} • ${itemYear}`

      // Add "This Month" sublabel for current month
      if (itemMonth === currentMonth && itemYear === currentYear) {
        sublabel = 'This Month'
      }
    }

    if (!groups.has(groupKey)) {
      groups.set(groupKey, {
        key: groupKey,
        label: groupLabel,
        sublabel,
        items: []
      })
    }
    groups.get(groupKey)!.items.push(item)
  }

  // Convert to array and sort (upcoming first, then by date descending)
  const groupArray = Array.from(groups.values())
  groupArray.sort((a, b) => {
    if (a.key === 'upcoming') return -1
    if (b.key === 'upcoming') return 1
    return b.key.localeCompare(a.key)
  })

  return groupArray
}

function TimelineItem({
  item,
  isNarrow,
  onItemClick,
}: {
  item: ActivityTimelineItem
  isNarrow: boolean
  onItemClick?: (item: ActivityTimelineItem) => void
}) {
  const [isExpanded, setIsExpanded] = useState(false)
  const { icon, bgClass } = activityIconMap[item.type]
  const hasDetails = item.details || (item.fields && item.fields.length > 0)

  return (
    <li>
      <div
        className={`slds-timeline__item_expandable slds-timeline__item_${item.type} ${isExpanded ? 'slds-is-open' : ''} ${item.hasError ? 'slds-has-error' : ''}`}
      >
        <span className="slds-assistive-text">{item.type}</span>
        <div className="slds-media">
          <div className="slds-media__figure slds-timeline__figure">
            {hasDetails ? (
              <button
                className="slds-button slds-button_icon slds-timeline__expand-btn"
                aria-controls={`timeline-item-${item.id}`}
                aria-expanded={isExpanded}
                onClick={() => setIsExpanded(!isExpanded)}
                title={isExpanded ? 'Collapse' : 'Expand'}
              >
                <svg className="slds-button__icon slds-timeline__details-action-icon" aria-hidden="true">
                  <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#switch"></use>
                </svg>
                <span className="slds-assistive-text">{isExpanded ? 'Collapse' : 'Expand'}</span>
              </button>
            ) : (
              <div className="slds-timeline__expand-btn-placeholder" />
            )}
            <div className="slds-timeline__icon">
              <span className={`slds-icon_container ${bgClass}`} title={item.type}>
                <svg className="slds-icon slds-icon_small" aria-hidden="true">
                  <use xlinkHref={`/assets/icons/standard-sprite/svg/symbols.svg#${icon}`}></use>
                </svg>
              </span>
            </div>
          </div>
          <div className="slds-media__body slds-timeline__body">
            <div className="slds-grid slds-grid_align-spread slds-timeline__trigger">
              <div className="slds-timeline__title-container">
                <h3 className="slds-timeline__title">
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      onItemClick?.(item)
                    }}
                    title={item.title}
                  >
                    <strong>{item.title}</strong>
                  </a>
                </h3>
                {item.hasError && (
                  <div className="slds-m-left_x-small">
                    <span className="slds-icon_container slds-icon-utility-error" title="Error">
                      <Icon name="error" category="utility" size="x-small" className="slds-icon-text-error" />
                    </span>
                  </div>
                )}
              </div>
              <div className="slds-timeline__actions slds-timeline__actions_inline">
                <p className="slds-timeline__date">{formatDateTime(item.datetime)}</p>
                {!isNarrow && (
                  <button className="slds-button slds-button_icon slds-button_icon-border-filled slds-button_icon-x-small" title="More actions">
                    <svg className="slds-button__icon" aria-hidden="true">
                      <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#down"></use>
                    </svg>
                    <span className="slds-assistive-text">More actions</span>
                  </button>
                )}
              </div>
            </div>
            {item.description && !isNarrow && (
              <p className="slds-timeline__description">
                {item.user && <a href="#">{item.user.name}</a>}
                {item.user && ' - '}
                {item.description}
              </p>
            )}
            {hasDetails && (
              <article
                id={`timeline-item-${item.id}`}
                className="slds-box slds-theme_shade slds-m-top_x-small"
                style={{ display: isExpanded ? 'block' : 'none' }}
              >
                {item.fields && item.fields.length > 0 && (
                  <ul className="slds-list_horizontal slds-wrap">
                    {item.fields.map((field, idx) => (
                      <li key={idx} className="slds-m-right_large slds-m-bottom_x-small">
                        <span className="slds-text-title">{field.label}</span>
                        <p className="slds-text-body_medium">{field.value}</p>
                      </li>
                    ))}
                  </ul>
                )}
                {item.details}
              </article>
            )}
          </div>
        </div>
      </div>
    </li>
  )
}

function TimelineSection({
  group,
  isNarrow,
  onItemClick,
}: {
  group: GroupedActivities
  isNarrow: boolean
  onItemClick?: (item: ActivityTimelineItem) => void
}) {
  const [isExpanded, setIsExpanded] = useState(true)

  return (
    <div className="slds-timeline__section">
      <h3 className="slds-timeline__section-header">
        <button
          className="slds-button slds-section__title-action"
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <svg className="slds-button__icon slds-button__icon_left slds-timeline__section-icon" aria-hidden="true">
            <use xlinkHref={`/assets/icons/utility-sprite/svg/symbols.svg#${isExpanded ? 'chevrondown' : 'chevronright'}`}></use>
          </svg>
          <span className="slds-timeline__section-title">{group.label}</span>
          {group.sublabel && (
            <span className="slds-timeline__section-sublabel">{group.sublabel}</span>
          )}
        </button>
      </h3>
      {isExpanded && (
        <ul className="slds-timeline__section-items">
          {group.items.map((item) => (
            <TimelineItem key={item.id} item={item} isNarrow={isNarrow} onItemClick={onItemClick} />
          ))}
        </ul>
      )}
    </div>
  )
}

export function ActivityTimeline({ items, variant = 'default', onItemClick }: ActivityTimelineProps) {
  const isNarrow = variant === 'narrow'
  const groupedItems = groupActivitiesByDate(items)

  return (
    <div className={`slds-timeline ${isNarrow ? 'slds-timeline_narrow' : ''}`}>
      {groupedItems.map((group) => (
        <TimelineSection key={group.key} group={group} isNarrow={isNarrow} onItemClick={onItemClick} />
      ))}
    </div>
  )
}
