function asNumber(value, fallback = 0) {
  const number = Number(value)
  return Number.isFinite(number) ? number : fallback
}

function utcDate(dateValue, hourValue = 12) {
  const hour = Math.max(0, Math.min(23, Math.trunc(asNumber(hourValue, 12))))
  return new Date(`${String(dateValue)}T${String(hour).padStart(2, '0')}:00:00.000Z`)
}

function round(value, digits = 2) {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

function duration(milliseconds) {
  if (!Number.isFinite(milliseconds) || milliseconds <= 0) return '0h 0m'
  const minutes = Math.round(milliseconds / 60000)
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`
}

function timezoneValue(value) {
  const timezone = String(value || 'UTC')
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: timezone }).format(new Date())
    return timezone
  } catch {
    return 'UTC'
  }
}

function formatTime(value, timezone = 'UTC') {
  if (!(value instanceof Date) || !Number.isFinite(value.getTime())) return '—'
  return new Intl.DateTimeFormat('en-US', {
    timeZone: timezoneValue(timezone),
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(value)
}

function formatDate(value, timezone = 'UTC') {
  if (!(value instanceof Date) || !Number.isFinite(value.getTime())) return '—'
  return new Intl.DateTimeFormat('en-US', {
    timeZone: timezoneValue(timezone),
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(value)
}

function rgbHex(rgb) {
  const channel = (value) => Math.max(0, Math.min(255, Math.round(value * 255)))
    .toString(16)
    .padStart(2, '0')
  return `#${channel(rgb.r)}${channel(rgb.g)}${channel(rgb.b)}`
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/gu, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])
}

function phaseColors(phase) {
  const palettes = {
    night: { foreground: '#dbeafe', background: '#172554' },
    dawn: { foreground: '#431407', background: '#fed7aa' },
    morning: { foreground: '#422006', background: '#fef08a' },
    day: { foreground: '#0c4a6e', background: '#bae6fd' },
    sunset: { foreground: '#4c0519', background: '#fda4af' },
  }
  return palettes[phase] || palettes.day
}

function bar(value, length = 24) {
  const normalized = Math.max(0, Math.min(1, Number(value) || 0))
  const filled = Math.round(normalized * length)
  return `${'█'.repeat(filled)}${'░'.repeat(length - filled)}`
}

function normalized(result) {
  return {
    dawn: result.dawn?.toISOString() ?? null,
    sunrise: result.sunrise?.toISOString() ?? null,
    solarNoon: result.solarNoon.toISOString(),
    sunset: result.sunset?.toISOString() ?? null,
    dusk: result.dusk?.toISOString() ?? null,
    dayLength: result.dayLength,
    phase: result.phase,
    position: {
      altitude: round(result.position.altitude, 8),
      azimuth: round(result.position.azimuth, 8),
    },
    direction: {
      x: round(result.direction.x, 8),
      y: round(result.direction.y, 8),
      z: round(result.direction.z, 8),
    },
    light: {
      intensity: round(result.light.intensity, 8),
      colorTemperature: round(result.light.colorTemperature, 4),
      rgb: {
        r: round(result.light.rgb.r, 8),
        g: round(result.light.rgb.g, 8),
        b: round(result.light.rgb.b, 8),
      },
    },
    isDay: result.isDay,
    isNight: result.isNight,
  }
}

export function run({ module, inputs }) {
  const lat = asNumber(inputs.lat)
  const lng = asNumber(inputs.lng)
  const year = Math.trunc(asNumber(inputs.year, 2026))
  const timezone = timezoneValue(inputs.timezone)
  let longest = null
  let shortest = null

  for (let day = 0; day < 366; day += 1) {
    const date = new Date(Date.UTC(year, 0, 1 + day, 12))
    if (date.getUTCFullYear() !== year) break
    const result = module.getTimes({ lat, lng, date })
    const sample = { date, milliseconds: result.dayLength }
    if (!longest || sample.milliseconds > longest.milliseconds) longest = sample
    if (!shortest || sample.milliseconds < shortest.milliseconds) shortest = sample
  }

  return {
    longestdate: formatDate(longest.date, timezone),
    longestdaylight: duration(longest.milliseconds),
    shortestdate: formatDate(shortest.date, timezone),
    shortestdaylight: duration(shortest.milliseconds),
    latitude: round(lat, 4),
    longitude: round(lng, 4),
  }
}
