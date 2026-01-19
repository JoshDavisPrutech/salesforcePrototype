import { useState } from 'react'
import { Button, Modal } from '../primitives'
import type { ApprovalProcessConfig, ApprovalProcessData } from '../../types'

interface ApprovalProcessProps {
  config: ApprovalProcessConfig
  approvalData?: ApprovalProcessData
}

export function ApprovalProcess({ config: _config, approvalData }: ApprovalProcessProps) {
  const [showApproveModal, setShowApproveModal] = useState(false)
  const [showRejectModal, setShowRejectModal] = useState(false)
  const [showMoreActionsMenu, setShowMoreActionsMenu] = useState(false)
  const [comments, setComments] = useState('')

  const handleApprove = () => {
    console.log('Approved with comments:', comments)
    setShowApproveModal(false)
    setComments('')
  }

  const handleReject = () => {
    console.log('Rejected with comments:', comments)
    setShowRejectModal(false)
    setComments('')
  }

  const handleReassign = () => {
    console.log('Reassign clicked')
    setShowMoreActionsMenu(false)
  }

  const handleRecall = () => {
    console.log('Recall clicked')
    setShowMoreActionsMenu(false)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'numeric',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    })
  }

  // Build approval history rows from steps and history
  const buildApprovalRows = () => {
    if (!approvalData) return []

    const rows: Array<{
      id: string
      stepName: string
      date: string
      status: string
      assignedTo: string
    }> = []

    // Add current/pending steps
    approvalData.steps.forEach((step) => {
      if (step.status === 'pending' || step.status === 'approved' || step.status === 'rejected') {
        rows.push({
          id: step.id,
          stepName: step.name,
          date: step.completedDate || new Date().toISOString(),
          status: step.status === 'pending' ? 'Pending' : step.status === 'approved' ? 'Approved' : 'Rejected',
          assignedTo: step.assignedTo?.name || '',
        })
      }
    })

    // Add submitted entry from history
    const submittedEntry = approvalData.history?.find(h => h.action === 'submitted')
    if (submittedEntry) {
      rows.push({
        id: submittedEntry.id,
        stepName: 'Approval Request Submitted',
        date: submittedEntry.timestamp,
        status: 'Submitted',
        assignedTo: submittedEntry.actor.name,
      })
    }

    return rows
  }

  const approvalRows = buildApprovalRows()
  const rowCount = approvalRows.length
  const isPending = approvalData?.status === 'pending'
  const canApprove = approvalData?.isCurrentUserApprover && isPending

  return (
    <div className="approval-process">
      {/* Approval History Card - Salesforce Style */}
      <article className="slds-card">
        <div className="slds-card__header slds-grid">
          <header className="slds-media slds-media_center slds-has-flexi-truncate">
            <div className="slds-media__figure">
              <span className="slds-icon_container slds-icon-standard-approval" title="Approval History">
                <svg className="slds-icon slds-icon_small" aria-hidden="true">
                  <use xlinkHref="/assets/icons/standard-sprite/svg/symbols.svg#approval"></use>
                </svg>
              </span>
            </div>
            <div className="slds-media__body">
              <h2 className="slds-card__header-title">
                <a href="#" className="slds-card__header-link slds-truncate" title="Approval History">
                  <span>Approval History</span>
                  {rowCount > 0 && <span className="slds-m-left_xx-small">({rowCount})</span>}
                </a>
              </h2>
            </div>
            {canApprove && (
              <div className="slds-no-flex">
                <div className="slds-button-group">
                  <Button variant="neutral" onClick={() => setShowApproveModal(true)}>
                    Approve
                  </Button>
                  <Button variant="neutral" onClick={() => setShowRejectModal(true)}>
                    Reject
                  </Button>
                  <div className={`slds-dropdown-trigger slds-dropdown-trigger_click ${showMoreActionsMenu ? 'slds-is-open' : ''}`}>
                    <button
                      className="slds-button slds-button_icon slds-button_icon-border-filled"
                      aria-haspopup="true"
                      aria-expanded={showMoreActionsMenu}
                      title="More Actions"
                      onClick={() => setShowMoreActionsMenu(!showMoreActionsMenu)}
                    >
                      <svg className="slds-button__icon" aria-hidden="true">
                        <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#down"></use>
                      </svg>
                      <span className="slds-assistive-text">More Actions</span>
                    </button>
                    {showMoreActionsMenu && (
                      <div className="slds-dropdown slds-dropdown_right">
                        <ul className="slds-dropdown__list" role="menu">
                          <li className="slds-dropdown__item" role="presentation">
                            <a href="#" role="menuitem" onClick={(e) => { e.preventDefault(); handleReassign(); }}>
                              <span className="slds-truncate" title="Reassign">Reassign</span>
                            </a>
                          </li>
                          <li className="slds-dropdown__item" role="presentation">
                            <a href="#" role="menuitem" onClick={(e) => { e.preventDefault(); handleRecall(); }}>
                              <span className="slds-truncate" title="Recall">Recall</span>
                            </a>
                          </li>
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </header>
        </div>

        <div className="slds-card__body">
          {rowCount === 0 ? (
            <div className="slds-card__body_inner">
              <p className="slds-text-body_regular slds-text-color_weak">
                No approval history for this record.
              </p>
            </div>
          ) : (
            <table className="slds-table slds-table_cell-buffer slds-table_bordered slds-table_fixed-layout">
              <thead>
                <tr className="slds-line-height_reset">
                  <th scope="col" style={{ width: '25%' }}>
                    <div className="slds-truncate" title="Step Name">Step Name</div>
                  </th>
                  <th scope="col" style={{ width: '20%' }}>
                    <div className="slds-truncate" title="Date">Date</div>
                  </th>
                  <th scope="col" style={{ width: '15%' }}>
                    <div className="slds-truncate" title="Status">Status</div>
                  </th>
                  <th scope="col" style={{ width: '20%' }}>
                    <div className="slds-truncate" title="Assigned To">Assigned To</div>
                  </th>
                  <th scope="col" style={{ width: '60px' }}>
                    <div className="slds-assistive-text">Actions</div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {approvalRows.map((row) => (
                  <tr key={row.id} className="slds-hint-parent">
                    <th scope="row" data-label="Step Name">
                      <div className="slds-truncate" title={row.stepName}>
                        <a href="#">{row.stepName}</a>
                      </div>
                    </th>
                    <td data-label="Date">
                      <div className="slds-truncate" title={formatDate(row.date)}>
                        {formatDate(row.date)}
                      </div>
                    </td>
                    <td data-label="Status">
                      <div className="slds-truncate" title={row.status}>
                        {row.status}
                      </div>
                    </td>
                    <td data-label="Assigned To">
                      <div className="slds-truncate" title={row.assignedTo}>
                        <a href="#">{row.assignedTo}</a>
                      </div>
                    </td>
                    <td>
                      <div className="slds-dropdown-trigger slds-dropdown-trigger_click">
                        <button className="slds-button slds-button_icon slds-button_icon-border-filled slds-button_icon-x-small" aria-haspopup="true" title="Show Actions">
                          <svg className="slds-button__icon" aria-hidden="true">
                            <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#down"></use>
                          </svg>
                          <span className="slds-assistive-text">Show Actions</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {rowCount > 0 && (
          <footer className="slds-card__footer">
            <a className="slds-card__footer-action" href="#">
              View All
              <span className="slds-assistive-text">Approval History</span>
            </a>
          </footer>
        )}
      </article>

      {/* Approve Modal */}
      <Modal
        isOpen={showApproveModal}
        onClose={() => setShowApproveModal(false)}
        title="Approve Request"
        size="small"
        footer={
          <>
            <Button variant="neutral" onClick={() => setShowApproveModal(false)}>
              Cancel
            </Button>
            <Button variant="success" onClick={handleApprove}>
              Approve
            </Button>
          </>
        }
      >
        <div className="slds-form slds-form_stacked">
          <div className="slds-form-element">
            <label className="slds-form-element__label" htmlFor="approve-comments">
              Comments (optional)
            </label>
            <div className="slds-form-element__control">
              <textarea
                id="approve-comments"
                className="slds-textarea"
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Add any comments for this approval..."
                rows={3}
              />
            </div>
          </div>
        </div>
      </Modal>

      {/* Reject Modal */}
      <Modal
        isOpen={showRejectModal}
        onClose={() => setShowRejectModal(false)}
        title="Reject Request"
        size="small"
        footer={
          <>
            <Button variant="neutral" onClick={() => setShowRejectModal(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleReject}>
              Reject
            </Button>
          </>
        }
      >
        <div className="slds-form slds-form_stacked">
          <div className="slds-form-element">
            <label className="slds-form-element__label" htmlFor="reject-comments">
              <abbr className="slds-required" title="required">*</abbr>
              Reason for Rejection
            </label>
            <div className="slds-form-element__control">
              <textarea
                id="reject-comments"
                className="slds-textarea"
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Please provide a reason for rejection..."
                rows={3}
                required
              />
            </div>
          </div>
        </div>
      </Modal>
    </div>
  )
}
