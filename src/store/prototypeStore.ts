import { create } from 'zustand'
import type { AppDefinition, ObjectDefinition, PageDefinition, RecordData, ApprovalProcessData } from '../types'
import type { ActivityTimelineItem } from '../components/primitives'

interface PrototypeState {
  // Data
  appConfig: AppDefinition | null
  objects: Record<string, ObjectDefinition>
  pages: Record<string, PageDefinition>
  mockData: Record<string, RecordData[]>
  approvals: Record<string, ApprovalProcessData>
  activities: Record<string, ActivityTimelineItem[]>

  // Loading state
  isLoading: boolean
  error: string | null
  currentPrototype: string | null

  // Actions
  loadPrototype: (prototypeName: string) => Promise<void>
  getObject: (apiName: string) => ObjectDefinition | undefined
  getPage: (pageId: string) => PageDefinition | undefined
  getRecords: (objectName: string) => RecordData[]
  getRecord: (objectName: string, recordId: string) => RecordData | undefined
  getApproval: (recordId: string) => ApprovalProcessData | undefined
  getActivities: (recordId: string) => ActivityTimelineItem[]
}

// Helper to load JSON files from the prototypes folder
async function loadJson<T>(path: string): Promise<T> {
  const response = await fetch(path)
  if (!response.ok) {
    throw new Error(`Failed to load ${path}: ${response.statusText}`)
  }
  return response.json()
}

export const usePrototypeStore = create<PrototypeState>((set, get) => ({
  // Initial state
  appConfig: null,
  objects: {},
  pages: {},
  mockData: {},
  approvals: {},
  activities: {},
  isLoading: false,
  error: null,
  currentPrototype: null,

  // Load a prototype from the prototypes folder
  loadPrototype: async (prototypeName: string) => {
    set({ isLoading: true, error: null })

    try {
      const basePath = `/prototypes/${prototypeName}`

      // Load app.json
      const appConfig = await loadJson<AppDefinition>(`${basePath}/app.json`)

      // Load objects
      const objects: Record<string, ObjectDefinition> = {}
      const objectNames = ['Account', 'Contact', 'Opportunity', 'Case']

      for (const objName of objectNames) {
        try {
          const objDef = await loadJson<ObjectDefinition>(`${basePath}/objects/${objName}.json`)
          objects[objDef.apiName] = objDef
        } catch {
          // Object doesn't exist, skip it
        }
      }

      // Load pages
      const pages: Record<string, PageDefinition> = {}
      const pageFiles = ['home', 'account-record', 'account-list', 'contact-record', 'contact-list', 'case-record', 'case-list']

      for (const pageName of pageFiles) {
        try {
          const pageDef = await loadJson<PageDefinition>(`${basePath}/pages/${pageName}.json`)
          pages[pageName] = pageDef
        } catch {
          // Page doesn't exist, skip it
        }
      }

      // Load mock data
      const mockData: Record<string, RecordData[]> = {}
      const dataFileMapping: Record<string, string> = {
        'accounts': 'Account',
        'contacts': 'Contact',
        'opportunities': 'Opportunity',
        'cases': 'Case'
      }

      for (const [dataFile, objectName] of Object.entries(dataFileMapping)) {
        try {
          const data = await loadJson<{ records: RecordData[] }>(`${basePath}/data/${dataFile}.json`)
          mockData[objectName] = data.records
        } catch {
          // Data file doesn't exist, skip it
        }
      }

      // Load approval data
      let approvals: Record<string, ApprovalProcessData> = {}
      try {
        const approvalsData = await loadJson<{ approvals: Record<string, ApprovalProcessData> }>(`${basePath}/data/approvals.json`)
        approvals = approvalsData.approvals
      } catch {
        // Approvals file doesn't exist, skip it
      }

      // Load activities data
      let activities: Record<string, ActivityTimelineItem[]> = {}
      try {
        const activitiesData = await loadJson<{ activities: Record<string, ActivityTimelineItem[]> }>(`${basePath}/data/activities.json`)
        activities = activitiesData.activities
      } catch {
        // Activities file doesn't exist, skip it
      }

      set({
        appConfig,
        objects,
        pages,
        mockData,
        approvals,
        activities,
        isLoading: false,
        currentPrototype: prototypeName,
      })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to load prototype',
        isLoading: false,
      })
    }
  },

  // Get an object definition by API name
  getObject: (apiName: string) => {
    return get().objects[apiName]
  },

  // Get a page definition by ID
  getPage: (pageId: string) => {
    return get().pages[pageId]
  },

  // Get all records for an object
  getRecords: (objectName: string) => {
    return get().mockData[objectName] || []
  },

  // Get a specific record by ID
  getRecord: (objectName: string, recordId: string) => {
    const records = get().mockData[objectName] || []
    return records.find((r) => r.Id === recordId)
  },

  // Get approval data for a specific record
  getApproval: (recordId: string) => {
    return get().approvals[recordId]
  },

  // Get activities for a specific record
  getActivities: (recordId: string) => {
    return get().activities[recordId] || []
  },
}))
