export type PageType = 'RecordPage' | 'ListPage' | 'HomePage'
export type LayoutType = 'FullWidth' | 'TwoColumn' | 'ThreeColumn'

export interface RecordHeaderConfig {
  type: 'RecordHeader'
  showHighlights?: boolean
  highlightFields?: string[]
}

export interface FieldSectionConfig {
  label: string
  columns?: 1 | 2  // Constrain to max 2 columns (like Salesforce)
  fields: string[]
  collapsible?: boolean
  collapsed?: boolean
}

// Quick Actions types
export interface QuickActionConfig {
  id: string
  label: string
  iconName?: string
  type: 'standard' | 'custom'
  action?: 'new' | 'edit' | 'delete' | 'clone'
  modalConfig?: {
    title: string
    fields?: string[]
  }
}

export interface QuickActionsConfig {
  type: 'QuickActions'
  actions: QuickActionConfig[]
  layout?: 'horizontal' | 'dropdown'
  maxVisible?: number
}

// Approval Process types
export type ApprovalStatus = 'draft' | 'pending' | 'approved' | 'rejected' | 'recalled'

export interface ApprovalStep {
  id: string
  stepNumber: number
  name: string
  status: ApprovalStatus
  assignedTo: { id: string; name: string }
  completedBy?: { id: string; name: string }
  completedDate?: string
  comments?: string
}

export interface ApprovalHistoryItem {
  id: string
  action: 'submitted' | 'approved' | 'rejected' | 'recalled'
  actor: { id: string; name: string }
  timestamp: string
  comments?: string
  stepName?: string
}

export interface ApprovalProcessData {
  id: string
  recordId: string
  processName: string
  status: ApprovalStatus
  currentStep: number
  totalSteps: number
  submittedBy?: { id: string; name: string }
  submittedDate?: string
  steps: ApprovalStep[]
  history: ApprovalHistoryItem[]
  isCurrentUserApprover: boolean
  canSubmit: boolean
  canRecall: boolean
}

export interface ApprovalProcessConfig {
  type: 'ApprovalProcess'
  showTimeline?: boolean
  showHistory?: boolean
}

export interface ActivityTimelineRegionConfig {
  type: 'ActivityTimeline'
  title?: string
  showFilter?: boolean
  limit?: number
}

export interface RelatedListConfig {
  type: 'RelatedList'
  object: string
  relationship: string
  columns?: string[]
  limit?: number
}

export interface TabConfig {
  label: string
  sections?: FieldSectionConfig[]
  components?: (RelatedListConfig | ComponentConfig)[]
}

export interface TabsRegionConfig {
  type: 'Tabs'
  tabs: TabConfig[]
}

export type RegionConfig = TabsRegionConfig | ComponentConfig

export interface ComponentConfig {
  type: string
  [key: string]: unknown
}

export interface RecordPageDefinition {
  type: 'RecordPage'
  object: string
  layout?: LayoutType
  header?: RecordHeaderConfig
  regions?: RegionConfig[]
  // For TwoColumn layout (default): left is 2/3, right is 1/3
  leftRegions?: RegionConfig[]
  rightRegions?: RegionConfig[]
}

export interface ListColumnConfig {
  field: string
  label?: string
  width?: number
  sortable?: boolean
}

export interface ListPageDefinition {
  type: 'ListPage'
  object: string
  columns: ListColumnConfig[]
  defaultSort?: {
    field: string
    direction: 'asc' | 'desc'
  }
  filters?: FilterConfig[]
  pageSize?: number
}

export interface FilterConfig {
  field: string
  operator: 'equals' | 'contains' | 'startsWith' | 'greaterThan' | 'lessThan'
  value?: unknown
}

export interface HomeWidgetConfig {
  type: 'ReportChart' | 'RecordList' | 'QuickActions' | 'Assistant'
  title: string
  size?: 'small' | 'medium' | 'large'
  config?: Record<string, unknown>
}

export interface HomePageDefinition {
  type: 'HomePage'
  widgets?: HomeWidgetConfig[]
  layout?: string
}

export type PageDefinition = RecordPageDefinition | ListPageDefinition | HomePageDefinition
