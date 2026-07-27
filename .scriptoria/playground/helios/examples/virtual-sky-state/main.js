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

function skyPalette(phase) {
  const values = {
    night: ['#020617', '#172554'],
    dawn: ['#312e81', '#fb7185'],
    morning: ['#7dd3fc', '#fef3c7'],
    day: ['#38bdf8', '#e0f2fe'],
    sunset: ['#7c2d12', '#fb7185'],
  }
  return values[phase] || values.day
}

export function run({ module, inputs }) {
  const result = module.getTimes({
    lat: asNumber(inputs.lat),
    lng: asNumber(inputs.lng),
    date: utcDate(inputs.date, inputs.hour),
  })
  const [horizon, zenith] = skyPalette(result.phase)
  const sun = rgbHex(result.light.rgb)

  return {
    html: `<div><p><strong>Virtual sky state</strong></p><table><tbody><tr><th>Phase</th><td>${escapeHtml(result.phase)}</td></tr><tr><th>Horizon palette</th><td><mark style="background-color:${horizon};color:#f8fafc">${horizon}</mark></td></tr><tr><th>Zenith palette</th><td><mark style="background-color:${zenith};color:#111827">${zenith}</mark></td></tr><tr><th>Sun color</th><td><mark style="background-color:${sun};color:${result.light.intensity > 0.6 ? '#111827' : '#f8fafc'}">${sun}</mark></td></tr><tr><th>Exposure hint</th><td>${round(0.15 + result.light.intensity * 0.85, 3)}</td></tr></tbody></table><pre>sunDirection = [${round(result.direction.x, 4)}, ${round(result.direction.y, 4)}, ${round(result.direction.z, 4)}]\nsunIntensity = ${round(result.light.intensity, 4)}</pre><p><small>The palette is application logic; the solar state comes directly from Helios.</small></p></div>`,
    phase: result.phase,
    palette: { horizon, zenith, sun },
    direction: result.direction,
    intensity: result.light.intensity,
  }
}
