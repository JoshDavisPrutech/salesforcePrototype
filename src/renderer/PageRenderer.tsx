import { useParams } from 'react-router-dom'
import { usePrototypeStore } from '../store/prototypeStore'
import { RecordPage } from '../components/record-page'
import { ListView } from '../components/list-view'
import { HomePage } from '../components/home-page'
import type { RecordPageDefinition, ListPageDefinition, HomePageDefinition } from '../types'

interface PageRendererProps {
  pageId?: string
  pageType?: 'record' | 'list'
}

export function PageRenderer({ pageId, pageType }: PageRendererProps) {
  const { objectName, recordId } = useParams()
  const { getPage, getObject, getRecords, getRecord, getApproval, getActivities } = usePrototypeStore()

  // Home page
  if (pageId === 'home') {
    const homePageConfig = getPage('home') as HomePageDefinition | undefined
    return <HomePage pageConfig={homePageConfig} />
  }

  // Object-based pages
  if (objectName) {
    const objectDef = getObject(objectName)

    if (!objectDef) {
      return (
        <div className="slds-notify slds-notify_alert slds-alert_warning" role="alert">
          <h2>Object not found: {objectName}</h2>
        </div>
      )
    }

    // Record page
    if (pageType === 'record' && recordId) {
      const record = getRecord(objectName, recordId)
      const pageConfigId = `${objectName.toLowerCase()}-record`
      const pageConfig = getPage(pageConfigId) as RecordPageDefinition | undefined

      if (!record) {
        return (
          <div className="slds-notify slds-notify_alert slds-alert_warning" role="alert">
            <h2>Record not found: {recordId}</h2>
          </div>
        )
      }

      // Use default page config if not found - default to TwoColumn (2/3 + 1/3) layout
      const finalPageConfig: RecordPageDefinition = pageConfig || {
        type: 'RecordPage',
        object: objectName,
        layout: 'TwoColumn',
        header: {
          type: 'RecordHeader',
          showHighlights: true,
          highlightFields: objectDef.fields.slice(1, 4).map((f) => f.apiName),
        },
        leftRegions: [
          {
            type: 'Tabs',
            tabs: [
              {
                label: 'Details',
                sections: [
                  {
                    label: `${objectDef.label} Information`,
                    columns: 2,
                    fields: objectDef.fields.map((f) => f.apiName),
                  },
                ],
              },
            ],
          },
        ],
        rightRegions: [],
      }

      // Get approval data and activities for this record
      const approvalData = getApproval(recordId)
      const activities = getActivities(recordId)

      return <RecordPage pageConfig={finalPageConfig} objectDef={objectDef} record={record} approvalData={approvalData} activities={activities} />
    }

    // List page
    if (pageType === 'list' || !recordId) {
      const records = getRecords(objectName)
      const pageConfigId = `${objectName.toLowerCase()}-list`
      const pageConfig = getPage(pageConfigId) as ListPageDefinition | undefined

      // Use default page config if not found
      const finalPageConfig: ListPageDefinition = pageConfig || {
        type: 'ListPage',
        object: objectName,
        columns: objectDef.fields.slice(0, 5).map((f) => ({
          field: f.apiName,
          label: f.label,
          sortable: true,
        })),
      }

      return <ListView pageConfig={finalPageConfig} objectDef={objectDef} records={records} />
    }
  }

  // Fallback to home
  return <HomePage />
}
