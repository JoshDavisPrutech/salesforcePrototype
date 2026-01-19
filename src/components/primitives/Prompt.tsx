import { ReactNode } from 'react'

export type PromptTheme = 'info' | 'success' | 'warning' | 'error' | 'offline'

interface PromptProps {
  isOpen: boolean
  onClose: () => void
  title: string
  message: ReactNode
  theme?: PromptTheme
  actionLabel?: string
  onAction?: () => void
}

export function Prompt({
  isOpen,
  onClose,
  title,
  message,
  theme = 'info',
  actionLabel = 'Okay',
  onAction,
}: PromptProps) {
  if (!isOpen) return null

  const themeClass = `slds-theme_${theme}`
  const handleAction = () => {
    onAction?.()
    onClose()
  }

  return (
    <>
      <section
        role="alertdialog"
        tabIndex={-1}
        aria-modal="true"
        aria-labelledby="prompt-heading"
        aria-describedby="prompt-message"
        className="slds-modal slds-fade-in-open slds-modal_prompt"
      >
        <div className="slds-modal__container">
          <header className={`slds-modal__header ${themeClass} slds-theme_alert-texture`}>
            <button
              className="slds-button slds-button_icon slds-modal__close slds-button_icon-inverse"
              onClick={onClose}
            >
              <svg className="slds-button__icon slds-button__icon_large" aria-hidden="true">
                <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#close"></use>
              </svg>
              <span className="slds-assistive-text">Close</span>
            </button>
            <h2 id="prompt-heading" className="slds-text-heading_medium">
              {title}
            </h2>
          </header>
          <div
            id="prompt-message"
            className="slds-modal__content slds-p-around_medium"
          >
            {typeof message === 'string' ? <p>{message}</p> : message}
          </div>
          <footer className={`slds-modal__footer ${themeClass} slds-theme_default`}>
            <button className="slds-button slds-button_neutral" onClick={handleAction}>
              {actionLabel}
            </button>
          </footer>
        </div>
      </section>
      <div className="slds-backdrop slds-backdrop_open" onClick={onClose}></div>
    </>
  )
}
