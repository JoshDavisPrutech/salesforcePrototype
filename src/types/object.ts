export type FieldType =
  | 'text'
  | 'textarea'
  | 'number'
  | 'currency'
  | 'percent'
  | 'phone'
  | 'email'
  | 'url'
  | 'date'
  | 'datetime'
  | 'checkbox'
  | 'picklist'
  | 'multipicklist'
  | 'lookup'
  | 'masterdetail'

export interface FieldDefinition {
  apiName: string
  label: string
  type: FieldType
  required?: boolean
  options?: string[]
  referenceTo?: string
  defaultValue?: unknown
}

export interface RecordType {
  name: string
  default?: boolean
}

export interface ObjectDefinition {
  apiName: string
  label: string
  pluralLabel: string
  icon: string
  fields: FieldDefinition[]
  recordTypes?: RecordType[]
  nameField?: string
}

export interface RecordData {
  Id: string
  [key: string]: unknown
}

export interface MockDataFile {
  records: RecordData[]
}
