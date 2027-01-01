import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildReceipt, receiptFilename } from '../src/utils/rentReceipt.js'
import { imagePdfBytes } from '../src/utils/rentReceiptPdf.js'

const payment = { id:'ref1', applicationNumber:'RENT-ARN-100', houseId:'A', month:'2026-11', amount:1500, mode:'cash', status:'approved', uploadedByOwner:true, dateSent:'2026-11-03', approvedAt: Date.parse('2026-11-04T20:00:00Z'), recordedBy:{name:'Owner Recorder'}, actionedBy:{name:'Approver'}, cashReceivedBy:'Collector' }
const house = { id:'A', propertyId:'B', internalDoorNumber:'G1' }
const config = { apartmentName:'Default Apartment', properties:[{id:'B',name:'தமிழ் Apartment',address:'Test address'}] }

test('receipt uses the selected property, recorded reference, actual approval date and actual amount', () => {
  const receipt = buildReceipt(payment,house,config)
  const fields = Object.fromEntries(receipt.rows)
  assert.equal(receipt.name,'தமிழ் Apartment')
  assert.equal(receipt.reference,'RENT-ARN-100')
  assert.equal(receipt.amount,'1,500.00')
  assert.equal(fields['Payment date'],'03/11/2026')
  assert.equal(fields['Approved on'],'5/11/2026')
  assert.equal(fields['Recorded by'],'Owner Recorder')
  assert.equal(fields['Paid by (as recorded)'],'Not recorded')
  assert.equal(fields['Approved by'],'Approver')
  assert.equal(fields['Received by (as recorded)'],'Collector')
  assert.match(receipt.note,/does not confirm that the full month/)
  assert.equal(receiptFilename(receipt),'rent-receipt-RENT-ARN-100.pdf')
})

test('not-approved, reversed, malformed and missing references cannot produce approved receipts', () => {
  for (const change of [{status:'waiting_approval'}, {status:'corrected'}, {status:'rejected'}, {amount:0}, {amount:'bad'}, {id:'',applicationNumber:''}]) assert.equal(buildReceipt({...payment,...change},house,config),null)
})

test('legacy dates and other apartment names are never invented', () => {
  const r = buildReceipt({...payment, approvedAt:null,dateSent:'2026-02-31', paidBy:'Resident',mode:'neighbor',neighborCollectedBy:'Neighbor receiver'}, { ...house, propertyId:'unknown' },config)
  const fields = Object.fromEntries(r.rows)
  assert.equal(r.name,'Rental Manager')
  assert.equal(fields['Approved on'],'Not recorded')
  assert.equal(fields['Payment date'],'Not recorded')
  assert.equal(fields['Paid by (as recorded)'],'Resident')
  assert.equal(fields['Received by (as recorded)'],'Neighbor receiver')
})

test('PDF cross-reference offsets point to actual binary object positions', () => {
  const jpeg = Uint8Array.from([0xff,0xd8,0x00,0xff,0xd9])
  const bytes = Buffer.from(imagePdfBytes(jpeg,1000,1414))
  assert.ok(bytes.subarray(0,8).toString().startsWith('%PDF-1.4'))
  const text = bytes.toString('latin1')
  const xref = Number(/startxref\n(\d+)/.exec(text)[1])
  assert.equal(text.slice(xref,xref+4),'xref')
  const offsets = text.slice(xref).split('\n').slice(3,8)
  offsets.forEach((line,i)=>assert.equal(text.slice(Number(line.slice(0,10)),Number(line.slice(0,10))+7),`${i+1} 0 obj`))
  assert.ok(bytes.includes(Buffer.from(jpeg)))
})
