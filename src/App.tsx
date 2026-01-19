import { Routes, Route } from 'react-router-dom'
import { AppShell } from './components/app-shell'
import { PageRenderer } from './renderer/PageRenderer'
import { ComponentsDemo } from './components/demo'
import { usePrototypeStore } from './store/prototypeStore'
import { useEffect } from 'react'

function App() {
  const { loadPrototype, isLoading, error } = usePrototypeStore()

  useEffect(() => {
    loadPrototype('sales-app')
  }, [loadPrototype])

  if (isLoading) {
    return (
      <div className="slds-scope">
        <div className="slds-spinner_container">
          <div className="slds-spinner slds-spinner_medium" role="status">
            <span className="slds-assistive-text">Loading</span>
            <div className="slds-spinner__dot-a"></div>
            <div className="slds-spinner__dot-b"></div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="slds-scope">
        <div className="slds-notify slds-notify_alert slds-alert_error" role="alert">
          <h2>Error loading prototype: {error}</h2>
        </div>
      </div>
    )
  }

  return (
    <div className="slds-scope app-container">
      <AppShell>
        <Routes>
          <Route path="/" element={<PageRenderer pageId="home" />} />
          <Route path="/components" element={<ComponentsDemo />} />
          <Route path="/object/:objectName" element={<PageRenderer pageType="list" />} />
          <Route path="/object/:objectName/:recordId" element={<PageRenderer pageType="record" />} />
          <Route path="*" element={<PageRenderer pageId="home" />} />
        </Routes>
      </AppShell>
    </div>
  )
}

export default App
