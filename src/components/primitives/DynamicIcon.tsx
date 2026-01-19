export type DynamicIconType =
  | 'ellie'
  | 'eq'
  | 'score'
  | 'strength'
  | 'trend'
  | 'waffle'

export type DynamicIconOption =
  | 'positive'
  | 'negative'
  | 'neutral'

interface DynamicIconProps {
  type: DynamicIconType
  option?: DynamicIconOption
  title?: string
  assistiveText?: string
  className?: string
}

export function DynamicIcon({
  type,
  option,
  title,
  assistiveText,
  className = '',
}: DynamicIconProps) {
  const optionClass = option ? `slds-icon-${type}_${option}` : ''

  // Some dynamic icons require animation or special rendering
  // For simplicity, we render SVG-based implementations

  if (type === 'waffle') {
    return (
      <button className={`slds-button slds-icon-waffle_container ${className}`} title={title || 'App Launcher'}>
        <span className="slds-icon-waffle">
          <span className="slds-r1"></span>
          <span className="slds-r2"></span>
          <span className="slds-r3"></span>
          <span className="slds-r4"></span>
          <span className="slds-r5"></span>
          <span className="slds-r6"></span>
          <span className="slds-r7"></span>
          <span className="slds-r8"></span>
          <span className="slds-r9"></span>
        </span>
        <span className="slds-assistive-text">{assistiveText || 'Open App Launcher'}</span>
      </button>
    )
  }

  if (type === 'eq') {
    return (
      <div className={`slds-icon-eq ${optionClass} ${className}`} title={title}>
        <div className="slds-icon-eq__bar"></div>
        <div className="slds-icon-eq__bar"></div>
        <div className="slds-icon-eq__bar"></div>
        <span className="slds-assistive-text">{assistiveText || 'Equalizer'}</span>
      </div>
    )
  }

  if (type === 'score') {
    return (
      <div className={`slds-icon-score ${optionClass} ${className}`} title={title}>
        <span className="slds-icon-score__positive" title="Positive"></span>
        <span className="slds-icon-score__negative" title="Negative"></span>
        <span className="slds-assistive-text">{assistiveText || 'Score'}</span>
      </div>
    )
  }

  if (type === 'strength') {
    return (
      <div className={`slds-icon-strength ${optionClass} ${className}`} title={title}>
        <span className="slds-icon-strength__bar" data-active=""></span>
        <span className="slds-icon-strength__bar" data-active=""></span>
        <span className="slds-icon-strength__bar" data-active=""></span>
        <span className="slds-assistive-text">{assistiveText || 'Strength'}</span>
      </div>
    )
  }

  if (type === 'trend') {
    return (
      <span className={`slds-icon-trend ${optionClass} ${className}`} title={title}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          {option === 'positive' && (
            <path className="slds-icon-trend__arrow" d="M.75 8H11M8 4.5L11.5 8 8 11.5" />
          )}
          {option === 'negative' && (
            <path className="slds-icon-trend__arrow" d="M.75 8H11M8 4.5L11.5 8 8 11.5" transform="rotate(180 6 8)" />
          )}
          {(!option || option === 'neutral') && (
            <path className="slds-icon-trend__arrow" d="M.75 8H11M8 4.5L11.5 8 8 11.5" transform="rotate(0 6 8)" />
          )}
        </svg>
        <span className="slds-assistive-text">{assistiveText || `Trend: ${option || 'neutral'}`}</span>
      </span>
    )
  }

  if (type === 'ellie') {
    return (
      <div className={`slds-icon-ellie ${className}`} title={title}>
        <svg aria-hidden="true" viewBox="0 0 280 14">
          <circle cx="7" cy="7" r="4"></circle>
          <circle cx="7" cy="7" r="3"></circle>
          <circle cx="21" cy="7" r="4"></circle>
          <circle cx="21" cy="7" r="3"></circle>
          <circle cx="35" cy="7" r="4"></circle>
          <circle cx="35" cy="7" r="3"></circle>
        </svg>
        <span className="slds-assistive-text">{assistiveText || 'Loading'}</span>
      </div>
    )
  }

  return null
}
