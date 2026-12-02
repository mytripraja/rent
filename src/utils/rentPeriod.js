function monthRange(month) {
  const [year, monthNumber] = month.split('-').map(Number)
  return { start: new Date(year, monthNumber - 1, 1).getTime(), end: new Date(year, monthNumber, 0, 23, 59, 59, 999).getTime() }
}

export function activeInMonth(entry, month) {
  const { start, end } = monthRange(month)
  const movedIn = Number(entry.movedInAt || 0)
  const movedOut = entry.movedOutAt == null ? null : Number(entry.movedOutAt)
  return movedIn <= end && (movedOut == null || movedOut >= start)
}

