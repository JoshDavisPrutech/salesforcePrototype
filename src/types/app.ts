export interface AppTheme {
  brandColor: string
  headerColor: string
}

export interface NavigationItem {
  label: string
  page?: string
  object?: string
  icon?: string
}

export interface AppDefinition {
  name: string
  theme: AppTheme
  navigation: NavigationItem[]
}
