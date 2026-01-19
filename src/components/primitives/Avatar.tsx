export type AvatarSize = 'x-small' | 'small' | 'medium' | 'large' | 'x-large'

interface AvatarProps {
  initials?: string
  src?: string
  fallbackIcon?: string
  size?: AvatarSize
  className?: string
}

export function Avatar({ initials, src, fallbackIcon = 'user', size = 'medium', className = '' }: AvatarProps) {
  const sizeClass = `slds-avatar_${size}`

  if (src) {
    return (
      <span className={`slds-avatar ${sizeClass} ${className}`}>
        <img src={src} alt="Avatar" />
      </span>
    )
  }

  if (initials) {
    return (
      <span className={`slds-avatar ${sizeClass} ${className}`}>
        <abbr className="slds-avatar__initials slds-icon-standard-user" title={initials}>
          {initials}
        </abbr>
      </span>
    )
  }

  return (
    <span className={`slds-avatar ${sizeClass} ${className}`}>
      <svg className="slds-icon" aria-hidden="true">
        <use xlinkHref={`/assets/icons/standard-sprite/svg/symbols.svg#${fallbackIcon}`}></use>
      </svg>
    </span>
  )
}
