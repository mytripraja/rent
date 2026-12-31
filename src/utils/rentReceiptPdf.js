// A small dependency-free, one-page image PDF. Browser canvas preserves
// Tamil/English glyphs as rendered on the device, without uploading a receipt.
export function imagePdfBytes(jpeg, width, height) {
  const encoder = new TextEncoder()
  const parts = []
  let length = 0
  const append = value => {
    const bytes = typeof value === 'string' ? encoder.encode(value) : value
    parts.push(bytes); length += bytes.byteLength
  }
  const offsets = [0]
  append('%PDF-1.4\n')
  const object = (id, body) => {
    offsets[id] = length
    append(id + ' 0 obj\n')
    for (const value of body) append(value)
    append('\nendobj\n')
  }
  const pageWidth = 595.28, pageHeight = pageWidth * height / width
  object(1, ['<< /Type /Catalog /Pages 2 0 R >>'])
  object(2, ['<< /Type /Pages /Kids [3 0 R] /Count 1 >>'])
  object(3, [`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight.toFixed(2)}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`])
  object(4, [`<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.byteLength} >>\nstream\n`, jpeg, '\nendstream'])
  const content = `q\n${pageWidth} 0 0 ${pageHeight.toFixed(2)} 0 0 cm\n/Im0 Do\nQ\n`
  object(5, [`<< /Length ${encoder.encode(content).length} >>\nstream\n`, content, 'endstream'])
  const xref = length
  append('xref\n0 6\n0000000000 65535 f \n')
  for (let i = 1; i <= 5; i++) append(String(offsets[i]).padStart(10, '0') + ' 00000 n \n')
  append(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`)
  const result = new Uint8Array(length)
  let offset = 0
  parts.forEach(part => { result.set(part, offset); offset += part.length })
  return result
}

function linesFor(ctx, text, maxWidth) {
  const lines = []
  let line = ''
  // Keep short words intact, but break long reference IDs if necessary.
  for (const word of String(text).split(/\s+/)) {
    const candidate = line ? line + ' ' + word : word
    if (ctx.measureText(candidate).width <= maxWidth) { line = candidate; continue }
    if (line) { lines.push(line); line = '' }
    for (const ch of word) {
      if (line && ctx.measureText(line + ch).width > maxWidth) { lines.push(line); line = '' }
      line += ch
    }
  }
  if (line || !lines.length) lines.push(line)
  return lines
}

export async function receiptPdfBlob(receipt) {
  if (document.fonts?.ready) await document.fonts.ready
  // Content-driven height avoids clipping long names and references.
  const width = 1000, pad = 64, scale = 1.5
  const canvas = document.createElement('canvas')
  canvas.width = width * scale
  canvas.height = 100
  const initial = canvas.getContext('2d')
  if (!initial) throw new Error('PDF rendering is unavailable on this device.')
  const font = (size, weight = 400) => `${weight} ${size}px Arial, "Noto Sans Tamil", sans-serif`
  const blocks = [
    { text: receipt.name, font: font(36, 700), color: '#123c2e', line: 46, gap: 8 },
    ...(receipt.address ? [{ text: receipt.address, font: font(19), color: '#596574', line: 30, gap: 18 }] : []),
    { text: 'RENT PAYMENT RECEIPT  ·  APPROVED', font: font(24, 700), color: '#176447', line: 35, gap: 10 },
    { text: 'Receipt reference: ' + receipt.reference, font: font(20), color: '#324152', line: 30, gap: 22 },
    { text: '₹' + receipt.amount, font: font(52, 700), color: '#123c2e', line: 65, gap: 24 },
    ...receipt.rows.flatMap(([label, value]) => [
      { text: label.toUpperCase(), font: font(16, 700), color: '#596574', line: 23, gap: 0 },
      { text: value, font: font(24, 600), color: '#152330', line: 34, gap: 15 },
    ]),
    { text: receipt.note, font: font(18), color: '#596574', line: 28, gap: 0 },
  ]
  let height = pad * 2
  for (const block of blocks) {
    initial.font = block.font
    block.lines = linesFor(initial, block.text, width - pad * 2)
    height += block.lines.length * block.line + block.gap
  }
  height = Math.max(1414, height)
  canvas.height = Math.ceil(height * scale)
  const ctx = canvas.getContext('2d')
  ctx.scale(scale, scale)
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, width, height)
  ctx.fillStyle = '#176447'; ctx.fillRect(0, 0, width, 15)
  let y = pad
  for (const block of blocks) {
    ctx.font = block.font; ctx.fillStyle = block.color; ctx.textBaseline = 'top'
    for (const line of block.lines) { ctx.fillText(line, pad, y); y += block.line }
    y += block.gap
  }
  const image = await new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Unable to render receipt')), 'image/jpeg', 0.94))
  return new Blob([imagePdfBytes(new Uint8Array(await image.arrayBuffer()), canvas.width, canvas.height)], { type: 'application/pdf' })
}

export async function downloadReceipt(receipt, filename) {
  const blob = await receiptPdfBlob(receipt)
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url; link.download = filename
  document.body.appendChild(link); link.click(); link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 30000)
}
