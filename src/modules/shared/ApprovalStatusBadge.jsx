// The app's signature element: a rubber-stamp badge instead of a flat pill,
// echoing the passbook/ledger visual language (see index.css .stamp).
const STAMP_CLASS = {
  paid: 'stamp-green',
  partial: 'stamp-amber',
  review: 'stamp-amber',
  no_due: 'stamp-ink',
  vacant: 'stamp-ink',
  waiting_approval: 'stamp-amber',
  not_paid: 'stamp-red',
  approved: 'stamp-green',
  rejected: 'stamp-red',
  not_tracked: 'stamp-ink',
}

const LABELS = {
  paid: 'Paid',
  partial: 'Partially paid',
  review: 'Needs review',
  no_due: 'No rent due',
  vacant: 'Vacant',
  waiting_approval: 'Pending',
  not_paid: 'Not Paid',
  approved: 'Approved',
  rejected: 'Rejected',
  not_tracked: 'Not tracked',
}

export default function ApprovalStatusBadge({ status }) {
  return (
    <span className={`stamp ${STAMP_CLASS[status] || 'stamp-ink'}`}>
      {LABELS[status] || status}
    </span>
  )
}

