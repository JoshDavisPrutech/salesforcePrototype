import { useState } from 'react'
import { RecordHeader } from './RecordHeader'
import { RecordTabs } from './RecordTabs'
import { RelatedList } from './RelatedList'
import { Modal, Button, ActivityTimeline, Card } from '../primitives'
import type { ActivityTimelineItem } from '../primitives'
import type { RecordPageDefinition, ObjectDefinition, RecordData, TabsRegionConfig, RegionConfig, RelatedListConfig, QuickActionsConfig, ApprovalProcessData, ActivityTimelineRegionConfig } from '../../types'

interface RecordPageProps {
  pageConfig: RecordPageDefinition
  objectDef: ObjectDefinition
  record: RecordData
  approvalData?: ApprovalProcessData
  activities?: ActivityTimelineItem[]
}

// Render a region (tabs, related list, or other component)
function RenderRegion({
  region,
  objectDef,
  record,
  isEditing,
  approvalData,
  activities
}: {
  region: RegionConfig
  objectDef: ObjectDefinition
  record: RecordData
  isEditing: boolean
  approvalData?: ApprovalProcessData
  activities?: ActivityTimelineItem[]
}) {
  if (region.type === 'Tabs') {
    const tabsRegion = region as TabsRegionConfig
    return <RecordTabs tabs={tabsRegion.tabs} objectDef={objectDef} record={record} isEditing={isEditing} approvalData={approvalData} />
  }

  if (region.type === 'RelatedList') {
    const relatedConfig = region as unknown as RelatedListConfig
    return <RelatedList config={relatedConfig} parentRecord={record} />
  }

  if (region.type === 'ActivityTimeline') {
    const timelineConfig = region as unknown as ActivityTimelineRegionConfig
    return (
      <Card title={timelineConfig.title || 'Activity'}>
        {/* Activity Publisher - Action buttons like Salesforce */}
        <div className="slds-p-horizontal_medium slds-p-top_small slds-p-bottom_x-small">
          <div className="activity-publisher">
            <div className="activity-action-group">
              <button className="activity-action-btn activity-action-btn--task" title="New Task">
                <span className="slds-icon_container">
                  <svg aria-hidden="true">
                    <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#task"></use>
                  </svg>
                </span>
              </button>
              <button className="activity-action-btn activity-action-btn--dropdown" title="More Task Actions">
                <svg aria-hidden="true">
                  <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#down"></use>
                </svg>
              </button>
            </div>
            <div className="activity-action-group">
              <button className="activity-action-btn activity-action-btn--event" title="New Event">
                <span className="slds-icon_container">
                  <svg aria-hidden="true">
                    <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#event"></use>
                  </svg>
                </span>
              </button>
              <button className="activity-action-btn activity-action-btn--dropdown" title="More Event Actions">
                <svg aria-hidden="true">
                  <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#down"></use>
                </svg>
              </button>
            </div>
            <div className="activity-action-group">
              <button className="activity-action-btn activity-action-btn--email" title="Email">
                <span className="slds-icon_container">
                  <svg aria-hidden="true">
                    <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#email"></use>
                  </svg>
                </span>
              </button>
              <button className="activity-action-btn activity-action-btn--dropdown" title="More Email Actions">
                <svg aria-hidden="true">
                  <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#down"></use>
                </svg>
              </button>
            </div>
          </div>
        </div>
        {activities && activities.length > 0 ? (
          <ActivityTimeline items={activities} />
        ) : (
          <p className="slds-text-body_regular slds-text-color_weak slds-p-around_medium">
            No activities to display.
          </p>
        )}
      </Card>
    )
  }

  // QuickActions are rendered in the header, not as a region
  if (region.type === 'QuickActions') {
    return null
  }

  return null
}

export function RecordPage({ pageConfig, objectDef, record, approvalData, activities }: RecordPageProps) {
  const [isEditing, setIsEditing] = useState(false)

  // Determine layout - default to TwoColumn (2/3 + 1/3)
  const layout = pageConfig.layout || 'TwoColumn'
  const isFullWidth = layout === 'FullWidth'

  // Get regions for each side
  // If leftRegions/rightRegions are specified, use those
  // Otherwise, for backward compatibility, put all regions on the left
  const allLeftRegions = pageConfig.leftRegions || pageConfig.regions || []
  const rightRegions = pageConfig.rightRegions || []

  // Extract quick actions from regions to pass to header
  const quickActionsRegion = allLeftRegions.find((r) => r.type === 'QuickActions') as QuickActionsConfig | undefined
  const quickActions = quickActionsRegion?.actions || []

  // Filter out QuickActions from leftRegions (they're rendered in header)
  const leftRegions = allLeftRegions.filter((r) => r.type !== 'QuickActions')

  // For backward compat: extract tabs from old regions format
  const tabsRegion = pageConfig.regions?.find((r) => r.type === 'Tabs') as TabsRegionConfig | undefined
  const tabs = tabsRegion?.tabs || []

  const handleEdit = () => {
    setIsEditing(true)
  }

  const handleSave = () => {
    // In a real app, this would save the record
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
  }

  return (
    <div className="record-page">
      <RecordHeader
        config={pageConfig.header}
        objectDef={objectDef}
        record={record}
        onEdit={handleEdit}
        quickActions={quickActions}
      />

      <div className="slds-p-horizontal_medium slds-p-bottom_medium">
        {isFullWidth ? (
          // Full width layout
          <div>
            {leftRegions.map((region, idx) => (
              <RenderRegion
                key={idx}
                region={region}
                objectDef={objectDef}
                record={record}
                isEditing={isEditing}
                approvalData={approvalData}
                activities={activities}
              />
            ))}
          </div>
        ) : (
          // Two column layout (2/3 + 1/3)
          <div className="slds-grid slds-gutters">
            {/* Left column - 2/3 width */}
            <div className="slds-col slds-size_1-of-1 slds-large-size_8-of-12">
              {leftRegions.map((region, idx) => (
                <RenderRegion
                  key={idx}
                  region={region}
                  objectDef={objectDef}
                  record={record}
                  isEditing={isEditing}
                  approvalData={approvalData}
                  activities={activities}
                />
              ))}
            </div>

            {/* Right column - 1/3 width */}
            <div className="slds-col slds-size_1-of-1 slds-large-size_4-of-12">
              {rightRegions.map((region, idx) => (
                <RenderRegion
                  key={idx}
                  region={region}
                  objectDef={objectDef}
                  record={record}
                  isEditing={isEditing}
                  approvalData={approvalData}
                  activities={activities}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      <Modal
        isOpen={isEditing}
        onClose={handleCancel}
        title={`Edit ${objectDef.label}`}
        size="large"
        footer={
          <>
            <Button variant="neutral" onClick={handleCancel}>
              Cancel
            </Button>
            <Button variant="brand" onClick={handleSave}>
              Save
            </Button>
          </>
        }
      >
        {tabs.length > 0 && (
          <RecordTabs tabs={tabs} objectDef={objectDef} record={record} isEditing={true} />
        )}
      </Modal>
    </div>
  )
}
