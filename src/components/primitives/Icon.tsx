export type IconCategory = 'standard' | 'utility' | 'action' | 'custom' | 'doctype'
export type IconSize = 'xx-small' | 'x-small' | 'small' | 'medium' | 'large'

interface IconProps {
  name: string
  category?: IconCategory
  size?: IconSize
  className?: string
  title?: string
  assistiveText?: string
}

// Standard object icon background colors
const standardIconColors: Record<string, string> = {
  account: '#7F8DE1',
  contact: '#A094ED',
  opportunity: '#FCB95B',
  lead: '#F88962',
  case: '#F2CF5B',
  task: '#4BC076',
  event: '#EB7092',
  campaign: '#F49756',
  report: '#2ECBBE',
  dashboard: '#EF6E64',
  user: '#65CAE4',
  home: '#EF6E64',
  default: '#54698D',
}

export function parseIconName(iconName: string): { category: IconCategory; name: string } {
  if (iconName.includes(':')) {
    const [category, name] = iconName.split(':')
    return { category: category as IconCategory, name }
  }
  return { category: 'utility', name: iconName }
}

export function Icon({ name, category, size = 'small', className = '', title, assistiveText }: IconProps) {
  // Parse icon name if it includes category (e.g., "standard:account")
  const parsed = parseIconName(name)
  const iconCategory = category || parsed.category
  const iconName = parsed.name

  const spriteUrl = `/assets/icons/${iconCategory}-sprite/svg/symbols.svg#${iconName}`

  // For standard icons, render with container and background color
  if (iconCategory === 'standard') {
    const bgColor = standardIconColors[iconName] || standardIconColors.default
    return (
      <span
        className={`slds-icon_container slds-icon-${iconCategory}-${iconName} ${className}`}
        title={title || iconName}
        style={{ backgroundColor: bgColor }}
      >
        <svg className={`slds-icon slds-icon_${size}`} aria-hidden="true">
          <use xlinkHref={spriteUrl}></use>
        </svg>
        {assistiveText && <span className="slds-assistive-text">{assistiveText}</span>}
      </span>
    )
  }

  // For utility icons and others
  return (
    <span className={`slds-icon_container ${className}`} title={title || iconName}>
      <svg className={`slds-icon slds-icon-text-default slds-icon_${size}`} aria-hidden="true">
        <use xlinkHref={spriteUrl}></use>
      </svg>
      {assistiveText && <span className="slds-assistive-text">{assistiveText}</span>}
    </span>
  )
}
