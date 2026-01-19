import { ReactNode, Children } from 'react'

interface ButtonGroupProps {
  children: ReactNode
  className?: string
}

export function ButtonGroup({ children, className = '' }: ButtonGroupProps) {
  return (
    <div className={`slds-button-group ${className}`} role="group">
      {children}
    </div>
  )
}

interface ButtonGroupRowProps {
  children: ReactNode
  className?: string
}

export function ButtonGroupRow({ children, className = '' }: ButtonGroupRowProps) {
  return (
    <div className={`slds-button-group-row ${className}`}>
      {children}
    </div>
  )
}

interface ButtonGroupListProps {
  children: ReactNode
  className?: string
}

export function ButtonGroupList({ children, className = '' }: ButtonGroupListProps) {
  return (
    <ul className={`slds-button-group-list ${className}`}>
      {Children.map(children, (child) => (
        <li>{child}</li>
      ))}
    </ul>
  )
}
