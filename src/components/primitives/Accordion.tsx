import { ReactNode, useState } from 'react'

export interface AccordionSection {
  id: string
  title: string
  content: ReactNode
  summary?: string
}

interface AccordionProps {
  sections: AccordionSection[]
  defaultOpen?: string[]
  allowMultiple?: boolean
  className?: string
}

export function Accordion({
  sections,
  defaultOpen = [],
  allowMultiple = false,
  className = '',
}: AccordionProps) {
  const [openSections, setOpenSections] = useState<Set<string>>(new Set(defaultOpen))

  const toggleSection = (sectionId: string) => {
    setOpenSections((prev) => {
      const next = new Set(prev)
      if (next.has(sectionId)) {
        next.delete(sectionId)
      } else {
        if (!allowMultiple) {
          next.clear()
        }
        next.add(sectionId)
      }
      return next
    })
  }

  return (
    <ul className={`slds-accordion ${className}`}>
      {sections.map((section) => {
        const isOpen = openSections.has(section.id)

        return (
          <li key={section.id} className="slds-accordion__list-item">
            <section className={`slds-accordion__section ${isOpen ? 'slds-is-open' : ''}`}>
              <div className="slds-accordion__summary">
                <h2 className="slds-accordion__summary-heading">
                  <button
                    className="slds-button slds-button_reset slds-accordion__summary-action"
                    aria-controls={`accordion-content-${section.id}`}
                    aria-expanded={isOpen}
                    onClick={() => toggleSection(section.id)}
                  >
                    <svg
                      className="slds-accordion__summary-action-icon slds-button__icon slds-button__icon_left"
                      aria-hidden="true"
                    >
                      <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#switch"></use>
                    </svg>
                    <span className="slds-accordion__summary-content">{section.title}</span>
                  </button>
                </h2>
                {section.summary && (
                  <span className="slds-accordion__summary-text">{section.summary}</span>
                )}
              </div>
              <div
                id={`accordion-content-${section.id}`}
                className="slds-accordion__content"
                hidden={!isOpen}
              >
                {section.content}
              </div>
            </section>
          </li>
        )
      })}
    </ul>
  )
}
