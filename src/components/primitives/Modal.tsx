import { ReactNode, useEffect } from 'react'
import { Button } from './Button'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
  footer?: ReactNode
  size?: 'small' | 'medium' | 'large'
}

export function Modal({ isOpen, onClose, title, children, footer, size = 'medium' }: ModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const sizeClass = size !== 'medium' ? `slds-modal_${size}` : ''

  return (
    <>
      <section
        role="dialog"
        tabIndex={-1}
        aria-modal="true"
        aria-labelledby="modal-heading"
        className={`slds-modal slds-fade-in-open ${sizeClass}`}
      >
        <div className="slds-modal__container">
          <header className="slds-modal__header">
            <button className="slds-button slds-button_icon slds-modal__close slds-button_icon-inverse" onClick={onClose}>
              <svg className="slds-button__icon slds-button__icon_large" aria-hidden="true">
                <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#close"></use>
              </svg>
              <span className="slds-assistive-text">Close</span>
            </button>
            <h2 id="modal-heading" className="slds-modal__title slds-hyphenate">
              {title}
            </h2>
          </header>
          <div className="slds-modal__content slds-p-around_medium">{children}</div>
          {footer && <footer className="slds-modal__footer">{footer}</footer>}
        </div>
      </section>
      <div className="slds-backdrop slds-backdrop_open" onClick={onClose}></div>
    </>
  )
}

interface ConfirmModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: string
  confirmLabel?: string
  cancelLabel?: string
  variant?: 'destructive' | 'brand'
}

export function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'brand',
}: ConfirmModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      footer={
        <>
          <Button variant="neutral" onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button variant={variant} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <p>{message}</p>
    </Modal>
  )
}
