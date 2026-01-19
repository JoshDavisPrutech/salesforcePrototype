import { useRef, useState, DragEvent } from 'react'

interface FileSelectorProps {
  label?: string
  accept?: string
  multiple?: boolean
  disabled?: boolean
  required?: boolean
  error?: string
  helpText?: string
  onFilesSelected?: (files: File[]) => void
  variant?: 'base' | 'integrated'
  className?: string
}

export function FileSelector({
  label,
  accept,
  multiple = false,
  disabled = false,
  required = false,
  error,
  helpText,
  onFilesSelected,
  variant = 'base',
  className = '',
}: FileSelectorProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [files, setFiles] = useState<File[]>([])
  const inputRef = useRef<HTMLInputElement>(null)
  const inputId = useRef(`file-selector-${Math.random().toString(36).substr(2, 9)}`).current

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList) return
    const newFiles = Array.from(fileList)
    setFiles(newFiles)
    onFilesSelected?.(newFiles)
  }

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault()
    if (!disabled) setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    if (!disabled) handleFiles(e.dataTransfer.files)
  }

  const hasError = !!error

  if (variant === 'integrated') {
    return (
      <div className={`slds-form-element ${hasError ? 'slds-has-error' : ''} ${className}`}>
        {label && (
          <span className="slds-form-element__label">
            {required && <abbr className="slds-required" title="required">* </abbr>}
            {label}
          </span>
        )}
        <div className="slds-form-element__control">
          <div
            className={`slds-file-selector slds-file-selector_integrated ${isDragging ? 'slds-has-drag-over' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="slds-file-selector__dropzone">
              <input
                ref={inputRef}
                type="file"
                id={inputId}
                className="slds-file-selector__input slds-assistive-text"
                accept={accept}
                multiple={multiple}
                disabled={disabled}
                onChange={(e) => handleFiles(e.target.files)}
              />
              <label className="slds-file-selector__body" htmlFor={inputId}>
                <span className="slds-file-selector__button slds-button slds-button_neutral">
                  <svg className="slds-button__icon slds-button__icon_left" aria-hidden="true">
                    <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#upload"></use>
                  </svg>
                  Upload Files
                </span>
                <span className="slds-file-selector__text slds-medium-show">
                  or Drop Files
                </span>
              </label>
            </div>
          </div>
        </div>
        {files.length > 0 && (
          <div className="slds-file-selector__files slds-m-top_small">
            {files.map((file, index) => (
              <span key={index} className="slds-pill slds-m-right_x-small">
                <span className="slds-pill__label">{file.name}</span>
              </span>
            ))}
          </div>
        )}
        {helpText && !error && <div className="slds-form-element__help">{helpText}</div>}
        {error && <div className="slds-form-element__help">{error}</div>}
      </div>
    )
  }

  return (
    <div className={`slds-form-element ${hasError ? 'slds-has-error' : ''} ${className}`}>
      {label && (
        <span className="slds-form-element__label">
          {required && <abbr className="slds-required" title="required">* </abbr>}
          {label}
        </span>
      )}
      <div className="slds-form-element__control">
        <div className="slds-file-selector slds-file-selector_files">
          <div
            className={`slds-file-selector__dropzone ${isDragging ? 'slds-has-drag-over' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input
              ref={inputRef}
              type="file"
              id={inputId}
              className="slds-file-selector__input slds-assistive-text"
              accept={accept}
              multiple={multiple}
              disabled={disabled}
              onChange={(e) => handleFiles(e.target.files)}
            />
            <label className="slds-file-selector__body" htmlFor={inputId}>
              <span className="slds-file-selector__button slds-button slds-button_neutral">
                <svg className="slds-button__icon slds-button__icon_left" aria-hidden="true">
                  <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#upload"></use>
                </svg>
                Upload Files
              </span>
              <span className="slds-file-selector__text slds-medium-show">
                or Drop Files
              </span>
            </label>
          </div>
        </div>
      </div>
      {files.length > 0 && (
        <div className="slds-file-selector__files slds-m-top_small">
          {files.map((file, index) => (
            <span key={index} className="slds-pill slds-m-right_x-small">
              <span className="slds-pill__label">{file.name}</span>
            </span>
          ))}
        </div>
      )}
      {helpText && !error && <div className="slds-form-element__help">{helpText}</div>}
      {error && <div className="slds-form-element__help">{error}</div>}
    </div>
  )
}
