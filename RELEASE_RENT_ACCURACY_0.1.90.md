# Rental Manager 0.1.90 — rent accuracy and reports

## Changes
- Tenant and owner rent totals use the same read-only integer-paise calculation. A partial approved payment is not full payment; pending/rejected/corrected records do not reduce outstanding rent.
- Applied rent revisions respect their effective month, explicit historical move-in dates take precedence over data-entry timestamps, and month boundaries use Asia/Kolkata.
- Collection percentage is based on amounts applied to each home's expected rent, not excess receipts from another home. Historical/pre-tracking receipts remain in the ledger; overpayments/unallocated receipts are shown separately.
- The Rent Pending tenant list checks unpaid/partial months over the last 12 months, including gaps before newer paid months, starting at known move-in and tracking dates. If the move-in date is unavailable, only the current month is assessed.
- Owner payment calendar includes expected, approved, pending and outstanding totals, historical resident search, status filtering and filtered CSV export. Monthly report has rent CSV export and a month input. CSV text fields are escaped to avoid spreadsheet formula injection.
- Tenant summary uses one authenticated, uncached API call instead of separate profile/history reads. Status-only accounts do not receive rent amounts. The linked house comes from the authenticated account rather than the request.
- A known same-month tenancy handover is flagged for owner review; the tenant summary does not display potentially ambiguous receipts. Owner reports remain house-level, with no automatic proration or reallocation.

## Verification
Run `npm test` and `npm run build`. New automated tests cover partial and excess receipts, arrears gaps, month boundaries, effective revisions, CSV escaping, house scoping and permissions using synthetic data and an injected in-memory database. These tests do not constitute a full Firestore emulator or authenticated production end-to-end test.

No database migration, production data edits, new infrastructure or paid services are required.
