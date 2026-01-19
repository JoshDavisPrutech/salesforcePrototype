import { ReactNode, useState, useRef } from 'react'

export interface CarouselPanel {
  id: string
  content: ReactNode
  header?: string
}

interface CarouselProps {
  panels: CarouselPanel[]
  autoplay?: boolean
  autoplayInterval?: number
  className?: string
}

export function Carousel({
  panels,
  autoplay = false,
  autoplayInterval = 4000,
  className = '',
}: CarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const goToPanel = (index: number) => {
    setActiveIndex(index)
  }

  const goToPrevious = () => {
    setActiveIndex((prev) => (prev === 0 ? panels.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setActiveIndex((prev) => (prev === panels.length - 1 ? 0 : prev + 1))
  }

  const startAutoplay = () => {
    if (autoplay && !intervalRef.current) {
      intervalRef.current = setInterval(goToNext, autoplayInterval)
    }
  }

  const stopAutoplay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  return (
    <div
      className={`slds-carousel ${className}`}
      onMouseEnter={stopAutoplay}
      onMouseLeave={startAutoplay}
    >
      <div className="slds-carousel__stage">
        <span className="slds-carousel__autoplay">
          <button
            className="slds-button slds-button_icon slds-button_icon-border-filled slds-button_icon-x-small"
            aria-pressed={autoplay}
            title={autoplay ? 'Stop auto-play' : 'Start auto-play'}
            onClick={() => (autoplay ? stopAutoplay() : startAutoplay())}
          >
            <svg className="slds-button__icon" aria-hidden="true">
              <use xlinkHref={`/assets/icons/utility-sprite/svg/symbols.svg#${autoplay ? 'pause' : 'play'}`}></use>
            </svg>
            <span className="slds-assistive-text">{autoplay ? 'Stop' : 'Start'} auto-play</span>
          </button>
        </span>
        <div className="slds-carousel__panels" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
          {panels.map((panel, index) => (
            <div
              key={panel.id}
              id={`carousel-panel-${panel.id}`}
              className="slds-carousel__panel"
              role="tabpanel"
              aria-hidden={index !== activeIndex}
              aria-labelledby={`carousel-indicator-${panel.id}`}
            >
              <div className="slds-carousel__content">
                {panel.header && <h2 className="slds-carousel__content-title">{panel.header}</h2>}
                {panel.content}
              </div>
            </div>
          ))}
        </div>
        <ul className="slds-carousel__indicators" role="tablist">
          {panels.map((panel, index) => (
            <li key={panel.id} className="slds-carousel__indicator" role="presentation">
              <a
                id={`carousel-indicator-${panel.id}`}
                className={`slds-carousel__indicator-action ${index === activeIndex ? 'slds-is-active' : ''}`}
                href="#"
                role="tab"
                tabIndex={index === activeIndex ? 0 : -1}
                aria-selected={index === activeIndex}
                aria-controls={`carousel-panel-${panel.id}`}
                title={`Panel ${index + 1}`}
                onClick={(e) => {
                  e.preventDefault()
                  goToPanel(index)
                }}
              >
                <span className="slds-assistive-text">Panel {index + 1}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <button
        className="slds-button slds-button_icon slds-button_icon-container slds-carousel__navigation slds-carousel__navigation_left"
        onClick={goToPrevious}
      >
        <svg className="slds-button__icon" aria-hidden="true">
          <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#left"></use>
        </svg>
        <span className="slds-assistive-text">Previous Panel</span>
      </button>
      <button
        className="slds-button slds-button_icon slds-button_icon-container slds-carousel__navigation slds-carousel__navigation_right"
        onClick={goToNext}
      >
        <svg className="slds-button__icon" aria-hidden="true">
          <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#right"></use>
        </svg>
        <span className="slds-assistive-text">Next Panel</span>
      </button>
    </div>
  )
}
