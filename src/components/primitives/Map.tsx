/**
 * Map Component (Placeholder)
 *
 * This is a placeholder component for displaying geographic maps.
 * In a production implementation, you would integrate with a mapping
 * library like Leaflet, Google Maps, or Mapbox.
 *
 * For Salesforce applications, consider using the Lightning Map component
 * or integrating with Salesforce Maps.
 */

export interface MapMarker {
  location: {
    latitude: number
    longitude: number
  }
  title?: string
  description?: string
  icon?: string
}

interface MapProps {
  markers?: MapMarker[]
  center?: {
    latitude: number
    longitude: number
  }
  zoom?: number
  height?: string
  className?: string
}

export function Map({
  markers = [],
  center = { latitude: 37.7749, longitude: -122.4194 },
  zoom = 12,
  height = '400px',
  className = '',
}: MapProps) {
  return (
    <div
      className={`slds-map ${className}`}
      style={{
        height,
        backgroundColor: '#e5e5e5',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid #d8dde6',
        borderRadius: '4px',
      }}
    >
      <div className="slds-text-align_center slds-p-around_medium">
        <svg
          className="slds-icon slds-icon_large slds-icon-text-default slds-m-bottom_small"
          aria-hidden="true"
          style={{ display: 'block', margin: '0 auto' }}
        >
          <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#location"></use>
        </svg>
        <p className="slds-text-heading_small slds-text-color_weak">
          Map Placeholder
        </p>
        <p className="slds-text-body_small slds-text-color_weak slds-m-top_x-small">
          Center: {center.latitude.toFixed(4)}, {center.longitude.toFixed(4)}
        </p>
        <p className="slds-text-body_small slds-text-color_weak">
          Zoom: {zoom} | Markers: {markers.length}
        </p>
        <p className="slds-text-body_small slds-text-color_weak slds-m-top_small">
          Integrate with Leaflet, Google Maps, or Mapbox for full functionality
        </p>
      </div>
    </div>
  )
}
