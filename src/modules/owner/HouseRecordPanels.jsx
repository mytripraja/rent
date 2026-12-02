import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { listEbBillCycles, listEbMeterReadings } from '../../services/ebBillService'
import { listWaterBillCycles } from '../../services/waterBillService'
import { listActiveNoticesForHouses, noticeAppliesTo } from '../../services/noticeService'
import { listDocumentsForHouse } from '../../services/documentService'
import { getAgreementForHouse } from '../../services/agreementService'

export default function HouseRecordPanels({ house, tab }) {
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  useEffect(() => {
    let current = true
    const id = house.id
    Promise.allSettled([
      listWaterBillCycles(id), listEbBillCycles(id), listEbMeterReadings(id),
      listActiveNoticesForHouses([id], house.propertyId || 'default'),
      listDocumentsForHouse(id), getAgreementForHouse(id),
    ]).then(([water, eb, meter, notices, documents, agreement]) => {
      if (current) setData({ water: water.value, eb: eb.value, meter: meter.value, notices: notices.value?.filter(notice => noticeAppliesTo(notice, id)), documents: documents.value, agreement: agreement.value })
    })
    return () => { current = false }
  }, [house.id, house.propertyId])

  if (!data) return <p className="rm-workspace-subtitle" role="status">Loading house records…</p>
  if (tab === 'meters') return <section className="rm-workspace-card space-y-3"><h3 className="font-semibold">Meter-reading history</h3>
    {data.meter?.slice(0, 12).map(entry => <p className="rm-workspace-subtitle" key={entry.id}>{entry.readingDate || 'Date unavailable'} · {entry.reading} kWh</p>)}
    {!data.meter?.length && <p className="rm-workspace-subtitle">{data.meter ? 'No readings recorded.' : 'Meter readings are unavailable.'}</p>}
  </section>
  if (tab === 'notices') return <section className="rm-workspace-card space-y-3"><h3 className="font-semibold">Linked house notices</h3>
    {data.notices?.map(notice => <div key={notice.id}><p className="font-semibold">{notice.title}</p><p className="rm-workspace-subtitle">{notice.message}</p></div>)}
    {!data.notices?.length && <p className="rm-workspace-subtitle">{data.notices ? 'No active notices.' : 'Notices are unavailable.'}</p>}
    <button className="ov-link" onClick={() => navigate('/owner/notices', { state: { preselectHouses: [house.id] } })}>Manage notices →</button>
  </section>
  if (tab === 'documents') return <section className="rm-workspace-card space-y-3"><h3 className="font-semibold">Documents</h3>
    {data.agreement && <button className="ov-link" onClick={() => navigate('/owner/tenants', { state: { houseId: house.id } })}>Rental agreement →</button>}
    {data.documents?.map(document => <p key={document.id} className="rm-workspace-subtitle">{document.docType || 'Resident document'}{document.status && ' · ' + document.status}</p>)}
    {!data.agreement && !data.documents?.length && <p className="rm-workspace-subtitle">No documents available.</p>}
    <button className="ov-link" onClick={() => navigate('/owner/documents')}>Manage documents →</button>
  </section>
  return <section className="rm-workspace-card space-y-2">
    <h3 className="font-semibold">Utilities</h3>
    {[['Water', 'water', data.water], ['Electricity / EB', 'eb', data.eb]].map(([label, slug, bills]) => {
      const bill = bills?.[0]
      const share = bill?.shares?.find(entry => entry.houseId === house.id)
      const direct = bill?.paymentEnabled === false || bill?.billingMode === 'individual-house'
      return <button type="button" key={slug} className="tenant-home-row" onClick={() => navigate('/owner/' + slug + '-bill')}>
        <span><strong>{label}</strong><small>{direct ? 'Provider-direct · informational' : bill?.cycleLabel || 'No bill available'}</small></span>
        {share && <strong>₹{Number(share.shareAmount || 0).toLocaleString('en-IN')}</strong>}
      </button>
    })}
  </section>
}
