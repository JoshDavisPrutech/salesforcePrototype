export interface ProgressStep {
  label: string
  assistiveText?: string
  hasError?: boolean
}

interface ProgressIndicatorProps {
  steps: ProgressStep[]
  currentStep: number
  variant?: 'base' | 'vertical' | 'modal'
  className?: string
}

export function ProgressIndicator({
  steps,
  currentStep,
  variant = 'base',
  className = '',
}: ProgressIndicatorProps) {
  const variantClass = variant !== 'base' ? `slds-progress_${variant}` : ''
  const progressPercent = ((currentStep) / (steps.length - 1)) * 100

  if (variant === 'modal') {
    return (
      <div className={`slds-progress ${className}`}>
        <ol className="slds-progress__list">
          {steps.map((step, index) => (
            <ProgressIndicatorStep
              key={index}
              step={step}
              index={index}
              currentStep={currentStep}
            />
          ))}
        </ol>
        <div className="slds-progress-bar slds-progress-bar_x-small" aria-hidden="true">
          <span className="slds-progress-bar__value" style={{ width: `${progressPercent}%` }}></span>
        </div>
      </div>
    )
  }

  return (
    <div className={`slds-progress ${variantClass} ${className}`}>
      <ol className="slds-progress__list">
        {steps.map((step, index) => (
          <ProgressIndicatorStep
            key={index}
            step={step}
            index={index}
            currentStep={currentStep}
          />
        ))}
      </ol>
      {variant !== 'vertical' && (
        <div className="slds-progress-bar slds-progress-bar_x-small" aria-hidden="true">
          <span className="slds-progress-bar__value" style={{ width: `${progressPercent}%` }}></span>
        </div>
      )}
    </div>
  )
}

interface ProgressIndicatorStepProps {
  step: ProgressStep
  index: number
  currentStep: number
}

function ProgressIndicatorStep({ step, index, currentStep }: ProgressIndicatorStepProps) {
  const isComplete = index < currentStep
  const isCurrent = index === currentStep
  const hasError = step.hasError

  let itemClass = 'slds-progress__item'
  if (isComplete) itemClass += ' slds-is-completed'
  if (isCurrent) itemClass += ' slds-is-active'
  if (hasError) itemClass += ' slds-has-error'

  return (
    <li className={itemClass}>
      <button className="slds-button slds-button_icon slds-progress__marker" title={step.label}>
        {isComplete && !hasError && (
          <svg className="slds-button__icon" aria-hidden="true">
            <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#success"></use>
          </svg>
        )}
        {hasError && (
          <svg className="slds-button__icon" aria-hidden="true">
            <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#error"></use>
          </svg>
        )}
        <span className="slds-assistive-text">{step.assistiveText || step.label}</span>
      </button>
      <div className="slds-progress__item_content slds-grid slds-grid_align-spread">
        {step.label}
      </div>
    </li>
  )
}
