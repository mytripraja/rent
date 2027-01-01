# Rental Manager v0.1.91 — receipts and approvals

- Owner approval queue removes a payment from its pending list only when the existing atomic server decision succeeds. Updates the already-loaded ledger locally; retains manual refresh to synchronize other devices. Confirmation, rejection and neighbor collection are locked against double taps. A failed decision leaves the record pending and retryable.
- Pending approvals query only the selected authorized apartment and pending status. Uses the previous scoped query if a Firestore index is unavailable. The endpoint explicitly returns 405 with Allow: POST for unsupported methods and 401 for unauthenticated POST. Auth or permission failures no longer trigger an alternate client read. Disabled owners are rejected.
- Approved rent receipts can be opened from tenant history, owner approval history or owner payment history. Direct PDF uses local canvas rendering, with print and WhatsApp sharing as alternatives. Share opens a recipient chooser rather than guessing the current tenant's phone.
- The receipt uses actual payment/approval dates, transaction reference, recorded payer, collector, recorder and approver. Unknown data is labeled Not recorded. Each receipt acknowledges an individual approved payment, not full settlement; an older download may become invalid after a correction. Raster PDF text is not selectable; browser Print remains an alternative.
- Tenant rent history loads via one authenticated, no-store API request and displays only the current household's attributable rows plus unlinked legacy rows after a known move-in month. Unlinked or conflicting legacy rows are left for owner review; their database records remain unchanged. Direct Firestore access rules have not been changed in this release.
- Mobile history has month/reference/status search, approved and pending totals, receipt buttons, loading/error and retry states.

## Validation
Synthetic unit, mocked authorization and workflow tests. Local build. The PDF was generated using the same renderer with a local canvas implementation and opened/rasterized by a PDF reader; no real resident data was used. Native mobile download and authenticated production workflows still require a test account.

No paid dependencies, production database writes, index migrations or hosting changes.
