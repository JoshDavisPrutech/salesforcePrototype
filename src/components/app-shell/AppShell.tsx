import { ReactNode } from 'react'
import { GlobalNavigation } from './GlobalNavigation'
import { UtilityBar } from './UtilityBar'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="slds-grid slds-grid_vertical" style={{ minHeight: '100vh' }}>
      <GlobalNavigation />
      <main className="main-content" style={{ paddingBottom: '3rem' }}>
        {children}
      </main>
      <UtilityBar />
    </div>
  )
}
