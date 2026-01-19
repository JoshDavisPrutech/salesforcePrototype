import { ReactNode, useState, useRef } from 'react'

export type TooltipPlacement = 'top' | 'top-left' | 'top-right' | 'bottom' | 'bottom-left' | 'bottom-right' | 'left' | 'right'

interface TooltipProps {
  content: ReactNode
  children: ReactNode
  placement?: TooltipPlacement
  className?: string
}

export function Tooltip({
  content,
  children,
  placement = 'top',
  className = '',
}: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false)
  const tooltipId = useRef(`tooltip-${Math.random().toString(36).substr(2, 9)}`).current

  const placementClass = `slds-nubbin_${getNubbinPosition(placement)}`

  return (
    <div
      className={`slds-tooltip-trigger ${className}`}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
    >
      <div aria-describedby={tooltipId}>{children}</div>
      {isVisible && (
        <div
          id={tooltipId}
          className={`slds-popover slds-popover_tooltip ${placementClass}`}
          role="tooltip"
          style={{
            position: 'absolute',
            ...getPositionStyles(placement),
          }}
        >
          <div className="slds-popover__body">{content}</div>
        </div>
      )}
    </div>
  )
}

function getNubbinPosition(placement: TooltipPlacement): string {
  const map: Record<TooltipPlacement, string> = {
    'top': 'bottom',
    'top-left': 'bottom-left',
    'top-right': 'bottom-right',
    'bottom': 'top',
    'bottom-left': 'top-left',
    'bottom-right': 'top-right',
    'left': 'right',
    'right': 'left',
  }
  return map[placement]
}

function getPositionStyles(placement: TooltipPlacement): React.CSSProperties {
  const styles: Record<TooltipPlacement, React.CSSProperties> = {
    'top': { bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '8px' },
    'top-left': { bottom: '100%', left: '0', marginBottom: '8px' },
    'top-right': { bottom: '100%', right: '0', marginBottom: '8px' },
    'bottom': { top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: '8px' },
    'bottom-left': { top: '100%', left: '0', marginTop: '8px' },
    'bottom-right': { top: '100%', right: '0', marginTop: '8px' },
    'left': { right: '100%', top: '50%', transform: 'translateY(-50%)', marginRight: '8px' },
    'right': { left: '100%', top: '50%', transform: 'translateY(-50%)', marginLeft: '8px' },
  }
  return styles[placement]
}
