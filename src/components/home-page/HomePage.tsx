import { useNavigate } from 'react-router-dom'
import { Card, Button, Icon } from '../primitives'
import { usePrototypeStore } from '../../store/prototypeStore'
import type { HomePageDefinition } from '../../types'

interface HomePageProps {
  pageConfig?: HomePageDefinition
}

export function HomePage({ pageConfig: _pageConfig }: HomePageProps) {
  const navigate = useNavigate()
  const { objects, getRecords } = usePrototypeStore()

  // Get quick access cards for each object
  const objectCards = Object.values(objects).slice(0, 4)

  return (
    <div className="slds-p-around_medium">
      {/* Welcome Section */}
      <div className="slds-m-bottom_large">
        <h1 className="slds-text-heading_large slds-m-bottom_small">Welcome back!</h1>
        <p className="slds-text-body_regular slds-text-color_weak">
          Here's an overview of your Sales Console prototype.
        </p>
      </div>

      {/* Quick Access Cards */}
      <div className="slds-grid slds-wrap slds-gutters">
        {objectCards.map((obj) => {
          const records = getRecords(obj.apiName)
          return (
            <div key={obj.apiName} className="slds-col slds-size_1-of-1 slds-medium-size_1-of-2 slds-large-size_1-of-4 slds-m-bottom_medium">
              <Card
                title={obj.pluralLabel}
                icon={obj.icon}
                actions={
                  <Button variant="neutral" onClick={() => navigate(`/object/${obj.apiName}`)}>
                    View All
                  </Button>
                }
              >
                <div className="slds-text-align_center slds-p-vertical_medium">
                  <p className="slds-text-heading_large slds-m-bottom_x-small">{records.length}</p>
                  <p className="slds-text-color_weak">Total Records</p>
                </div>
              </Card>
            </div>
          )
        })}
      </div>

      {/* Recent Items */}
      <div className="slds-m-top_large">
        <Card title="Recent Items" icon="utility:clock">
          <div className="slds-p-around_small">
            {Object.entries(objects).map(([objName, objDef]) => {
              const records = getRecords(objName).slice(0, 3)
              if (records.length === 0) return null

              return (
                <div key={objName} className="slds-m-bottom_medium">
                  <h3 className="slds-text-title_caps slds-m-bottom_x-small">{objDef.pluralLabel}</h3>
                  <ul className="slds-has-dividers_bottom-space">
                    {records.map((record) => (
                      <li key={record.Id} className="slds-item">
                        <a
                          className="slds-grid slds-grid_align-spread"
                          onClick={(e) => {
                            e.preventDefault()
                            navigate(`/object/${objName}/${record.Id}`)
                          }}
                          href="#"
                          style={{ color: '#0070d2', textDecoration: 'none' }}
                        >
                          <span className="slds-grid slds-grid_vertical-align-center">
                            <span className="slds-m-right_small">
                              <Icon name={objDef.icon} size="small" />
                            </span>
                            {String(record.Name || record.Id)}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </Card>
      </div>

      {/* Prototype Info */}
      <div className="slds-m-top_large">
        <Card title="About This Prototype" icon="utility:info">
          <div className="slds-text-longform">
            <p>
              This is a Salesforce Lightning prototype built with React and the Salesforce Lightning Design System (SLDS).
            </p>
            <p className="slds-m-top_small">
              <strong>Objects Available:</strong> {Object.keys(objects).join(', ') || 'None'}
            </p>
            <p className="slds-m-top_small">
              Edit the JSON files in the <code>/prototypes/sales-app/</code> folder to customize this prototype.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
