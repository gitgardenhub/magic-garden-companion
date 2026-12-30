export function formatNumber(value, maxDecimals = 2) {
  if (value == null || !Number.isFinite(Number(value))) {
    return 'Unknown'
  }

  return Number(value).toLocaleString('en-US', {
    maximumFractionDigits: maxDecimals,
  })
}

export function formatCoins(value, maxDecimals = 2) {
  const formatted = formatNumber(value, maxDecimals)
  return formatted === 'Unknown' ? 'Unknown' : `${formatted} coins`
}

export function formatTime(seconds) {
  if (seconds == null || !Number.isFinite(Number(seconds))) {
    return 'Unknown'
  }

  const totalSeconds = Number(seconds)

  if (totalSeconds < 60) {
    return `${totalSeconds}s`
  }

  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const secs = Number((totalSeconds % 60).toFixed(2))

  const parts = []
  if (days > 0) parts.push(`${days}d`)
  if (hours > 0) parts.push(`${hours}h`)
  if (minutes > 0) parts.push(`${minutes}m`)
  if (secs > 0) parts.push(`${secs}s`)

  return parts.join(' ')
}