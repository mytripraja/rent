// CSV is generated only on the owner's device, from their already-authorized rows.
// Protect spreadsheet users against formula execution in user-entered text.
function csvText(value) {
  let text = String(value ?? '')
  if (/^[\s\u0000-\u001f]*[=+\-@]/.test(text) || /^[\t\r\n]/.test(text)) text = "'" + text
  return '"' + text.replaceAll('"', '""') + '"'
}
const number = value => (Number.isFinite(value) ? value : 0).toFixed(2)

export function rentReportCsv(month, rows) {
  return '\uFEFF' + [
    ['Month', 'House', 'Tenant', 'Expected (INR)', 'Approved received (INR)', 'Pending approval (INR)', 'Outstanding (INR)', 'Excess / unallocated (INR)', 'Status', 'Review'].map(csvText).join(','),
    ...rows.map(row => [
      csvText(month), csvText(row.door), csvText(row.tenant), number(row.expected), number(row.collected),
      number(row.pending), number(row.outstanding), number(row.excess), csvText(row.status),
      csvText(row.needsReview ? 'Multiple tenancies in month - review allocation' : ''),
    ].join(',')),
  ].join('\r\n') + '\r\n'
}

export function downloadRentReport(month, rows) {
  const url = URL.createObjectURL(new Blob([rentReportCsv(month, rows)], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'rental-manager-rent-' + month + '.csv'
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
