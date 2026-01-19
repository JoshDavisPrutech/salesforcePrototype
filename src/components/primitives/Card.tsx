import { ReactNode } from 'react'
import { Icon } from './Icon'

interface CardProps {
  title?: string
  icon?: string
  children: ReactNode
  footer?: ReactNode
  actions?: ReactNode
  className?: string
}

export function Card({ title, icon, children, footer, actions, className = '' }: CardProps) {
  return (
    <article className={`slds-card ${className}`}>
      {(title || actions) && (
        <div className="slds-card__header slds-grid">
          <header className="slds-media slds-media_center slds-has-flexi-truncate">
            {icon && (
              <div className="slds-media__figure">
                <Icon name={icon} size="small" />
              </div>
            )}
            <div className="slds-media__body">
              {title && (
                <h2 className="slds-card__header-title">
                  <span className="slds-text-heading_small slds-truncate">{title}</span>
                </h2>
              )}
            </div>
            {actions && <div className="slds-no-flex">{actions}</div>}
          </header>
        </div>
      )}
      <div className="slds-card__body slds-card__body_inner">{children}</div>
      {footer && <footer className="slds-card__footer">{footer}</footer>}
    </article>
  )
}
