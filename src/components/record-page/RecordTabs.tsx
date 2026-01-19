import { useState } from 'react'
import { FieldSection } from './FieldSection'
import { RelatedList } from './RelatedList'
import { ApprovalProcess } from './ApprovalProcess'
import type { TabConfig, ObjectDefinition, RecordData, RelatedListConfig, ApprovalProcessConfig, ApprovalProcessData } from '../../types'

interface RecordTabsProps {
  tabs: TabConfig[]
  objectDef: ObjectDefinition
  record: RecordData
  isEditing?: boolean
  approvalData?: ApprovalProcessData
}

export function RecordTabs({ tabs, objectDef, record, isEditing = false, approvalData }: RecordTabsProps) {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <div className="slds-tabs_default">
      <ul className="slds-tabs_default__nav" role="tablist">
        {tabs.map((tab, index) => (
          <li
            key={index}
            className={`slds-tabs_default__item ${activeTab === index ? 'slds-is-active' : ''}`}
            role="presentation"
          >
            <a
              className="slds-tabs_default__link"
              role="tab"
              tabIndex={activeTab === index ? 0 : -1}
              aria-selected={activeTab === index}
              onClick={(e) => {
                e.preventDefault()
                setActiveTab(index)
              }}
              href="#"
            >
              {tab.label}
            </a>
          </li>
        ))}
      </ul>

      {tabs.map((tab, index) => (
        <div
          key={index}
          className={`slds-tabs_default__content ${activeTab === index ? 'slds-show' : 'slds-hide'}`}
          role="tabpanel"
        >
          {/* Render field sections */}
          {tab.sections?.map((section, sIndex) => (
            <FieldSection
              key={sIndex}
              config={section}
              objectDef={objectDef}
              record={record}
              isEditing={isEditing}
            />
          ))}

          {/* Render components (related lists, approval process, etc.) */}
          {tab.components?.map((component, cIndex) => {
            if (component.type === 'RelatedList') {
              const relatedConfig = component as RelatedListConfig
              return (
                <RelatedList
                  key={cIndex}
                  config={relatedConfig}
                  parentRecord={record}
                />
              )
            }
            if (component.type === 'ApprovalProcess') {
              const approvalConfig = component as ApprovalProcessConfig
              return (
                <ApprovalProcess
                  key={cIndex}
                  config={approvalConfig}
                  approvalData={approvalData}
                />
              )
            }
            return null
          })}
        </div>
      ))}
    </div>
  )
}
