import { useEffect, useState } from 'react'
import { X, Printer, MessageCircle, Download } from 'lucide-react'
import { getAppConfig } from '../../services/configService'
import { sendWhatsAppMessage } from '../../services/whatsappService'
import { buildReceipt, receiptFilename } from '../../utils/rentReceipt'

export default function RentReceipt({ payment, house, onClose }) {
  const [config, setConfig] = useState(null)
  const [downloading, setDownloading] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    getAppConfig().then(value => { if (active) setConfig(value) }).catch(() => {})
    return () => { active = false }
  }, [])
  useEffect(() => {
    const key = event => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [onClose])
  const receipt = buildReceipt(payment, house, config)
  if (!receipt) return <div role="dialog" aria-label="Receipt unavailable" className="fixed inset-0 z-[100] grid place-items-center bg-black/50 p-4"><div className="bg-paper-raised rounded-xl p-5 max-w-sm"><p>Only valid approved payments have receipts.</p><button className="ov-primary mt-3" onClick={onClose}>Close</button></div></div>

  async function download() {
    if (downloading) return
    setDownloading(true); setError('')
    try {
      const { downloadReceipt } = await import('../../utils/rentReceiptPdf')
      await downloadReceipt(receipt, receiptFilename(receipt))
    } catch { setError('Could not download the PDF on this device. Use Print / Save as PDF instead.') }
    finally { setDownloading(false) }
  }

  return <div role="dialog" aria-modal="true" aria-label="Rent payment receipt" className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-3 sm:p-6 print:p-0 print:bg-white print:block">
    <div className="bg-paper-raised w-full max-w-xl max-h-[90vh] overflow-auto rounded-2xl shadow-xl border border-[var(--rm-border)] print:overflow-visible print:max-h-none print:shadow-none print:border-none print:max-w-none">
      <div className="sticky top-0 z-10 bg-paper-raised border-b border-[var(--rm-border)] p-3 flex flex-wrap items-center gap-2 print:hidden">
        <h2 className="font-semibold mr-auto">Rent receipt</h2>
        <button className="ov-primary inline-flex gap-1 items-center" disabled={downloading} onClick={download}><Download size={17}/>{downloading ? 'Preparing…' : 'PDF'}</button>
        <button type="button" className="rm-secondary-button" onClick={() => window.print()} aria-label="Print receipt"><Printer size={18}/></button>
        <button type="button" className="rm-secondary-button" onClick={() => sendWhatsAppMessage('', [receipt.name, 'Approved rent payment', 'Amount: ₹' + receipt.amount, ...receipt.rows.slice(0,4).map(([k,v])=>k+': '+v), 'Receipt: '+receipt.reference].join('\n'))} aria-label="Choose WhatsApp recipient"><MessageCircle size={18}/></button>
        <button type="button" className="p-2" onClick={onClose} aria-label="Close receipt"><X size={20}/></button>
      </div>
      {error && <p role="alert" className="px-4 pt-2 text-sm text-stamp-red print:hidden">{error}</p>}
      <article id="receipt-content" className="p-5 sm:p-8 bg-paper-raised space-y-4 print:space-y-3">
        <style>{`@media print{body *{visibility:hidden}#receipt-content,#receipt-content *{visibility:visible}#receipt-content{position:absolute;left:0;top:0;width:100%;color:#172b24;background:white;box-shadow:none}}`}</style>
        <header className="border-b border-[var(--rm-border)] pb-4">
          <p className="text-sm font-semibold text-ink-soft">{receipt.name}</p>
          {receipt.address && <p className="text-xs text-ink-soft break-words">{receipt.address}</p>}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2"><h2 className="font-display text-xl font-bold">Rent payment receipt</h2><span className="stamp stamp-green">Approved</span></div>
          <p className="text-xs text-ink-soft mt-2 break-all">Reference: {receipt.reference}</p>
        </header>
        <div><p className="text-sm text-ink-soft">Approved payment amount</p><strong className="font-display text-4xl break-all">₹{receipt.amount}</strong></div>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3">
          {receipt.rows.map(([label,value])=><div key={label} className="border-b border-[var(--rm-border)] pb-2 min-w-0"><dt className="text-xs text-ink-soft">{label}</dt><dd className="text-sm font-semibold break-words mt-1">{value}</dd></div>)}
        </dl>
        <p className="text-xs text-ink-soft leading-relaxed">{receipt.note}</p>
      </article>
    </div>
  </div>
}
