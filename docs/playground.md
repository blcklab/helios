# Interactive Playground

The Helios Playground uses Scriptoria's **module adapter** because Helios is a pure computation package. The published `@blcklab/helios@1.1.6` ESM build runs inside a disposable Web Worker with no DOM, storage, network, or Node.js access.

Visual examples return a top-level `html` string. Scriptoria sanitizes that markup and renders it in a separate no-script iframe. Structured examples use cards, tables, or JSON.

## Included examples

### Getting Started

- **Basic Solar Snapshot** — inspect the most useful state as cards.
- **Solar Dashboard** — combine events, position, phase, and lighting.
- **Bound Calculator API** — compare `helios()`, `.at()`, `.getTimes()`, and `.position()`.

### Solar Events

- **Solar Event Timeline** — dawn, sunrise, solar noon, sunset, and dusk.
- **Civil Twilight Windows** — morning and evening civil-twilight durations.
- **Seasonal Daylight Calendar** — monthly daylight comparison.
- **Polar Day & Night** — null event handling at extreme latitudes.

### Position & Direction

- **Sun Position Compass** — altitude, azimuth, and compass bearing.
- **3D Direction Vector** — normalized X-east, Y-up, Z-north values.
- **Hourly Sun Path** — a complete day of position and light samples.
- **World Position Comparison** — one instant evaluated worldwide.

### Lighting & Simulation

- **Sunlight Model** — intensity, color temperature, and RGB.
- **Daily Lighting Curve** — two-hour light samples.
- **Three.js & Babylon.js** — engine-ready direction and intensity.
- **Virtual Sky State** — an example application mapping from Helios state.
- **Frame Update Series** — repeated evaluations using a bound calculator.

### Time & Reliability

- **Phase Transitions** — discover phase changes across one day.
- **Annual Daylight Extremes** — scan a year for shortest and longest days.
- **Timezone Equivalence** — prove identical instants produce identical positions.
- **Deterministic Results** — repeat and compare normalized evaluations.

## Inline Playground snippets

Inline JavaScript contains only the body of Scriptoria's generated `run({ module, inputs })` function.

### Current solar events

```javascript playground
const result = module.getTimes({
  lat: 14.5995,
  lng: 120.9842,
  date: new Date('2026-06-22T04:00:00Z'),
})

const time = (value) => value
  ? value.toISOString().slice(11, 16) + ' UTC'
  : 'Unavailable'

return {
  html: `<table><tbody>
    <tr><th>Phase</th><td>${result.phase}</td></tr>
    <tr><th>Sunrise</th><td>${time(result.sunrise)}</td></tr>
    <tr><th>Solar noon</th><td>${time(result.solarNoon)}</td></tr>
    <tr><th>Sunset</th><td>${time(result.sunset)}</td></tr>
  </tbody></table>`,
  phase: result.phase,
  position: result.position,
}
```

### Direction vector

```javascript playground
const result = module.helios(14.5995, 120.9842)
  .at(new Date('2026-06-22T04:00:00Z'))

const { x, y, z } = result.direction

return {
  html: `<pre>X · East  ${x.toFixed(4)}
Y · Up    ${y.toFixed(4)}
Z · North ${z.toFixed(4)}</pre>`,
  direction: result.direction,
  length: Math.sqrt(x * x + y * y + z * z),
}
```

### Sunlight color

```javascript playground
const result = module.getTimes({
  lat: 14.5995,
  lng: 120.9842,
  date: new Date('2026-06-22T09:30:00Z'),
})

const channel = (value) => Math.round(value * 255)
  .toString(16)
  .padStart(2, '0')
const color = `#${channel(result.light.rgb.r)}${channel(result.light.rgb.g)}${channel(result.light.rgb.b)}`

return {
  html: `<p><mark style="background-color:${color};color:#111827">${color} · ${Math.round(result.light.colorTemperature)} K</mark></p>`,
  light: result.light,
}
```

### Polar-safe events

```javascript playground
const result = module.getTimes({
  lat: 78.2232,
  lng: 15.6469,
  date: new Date('2026-12-21T12:00:00Z'),
})

return {
  html: `<table><tbody>
    <tr><th>Phase</th><td>${result.phase}</td></tr>
    <tr><th>Sunrise</th><td>${result.sunrise?.toISOString() ?? 'No sunrise'}</td></tr>
    <tr><th>Sunset</th><td>${result.sunset?.toISOString() ?? 'No sunset'}</td></tr>
  </tbody></table>`,
  isDay: result.isDay,
  isNight: result.isNight,
}
```

## Choosing the adapter

Helios should remain a module example rather than a DOM example:

- It performs pure O(1) calculations.
- It does not require `window`, `document`, layout, or user interaction.
- Worker execution provides stronger termination and isolation.
- Secure HTML output already supports timelines, tables, colored light samples, and code previews.

A separate DOM adapter would only be appropriate for an application that uses Helios to control a real canvas or 3D renderer; it is not needed to demonstrate the Helios package itself.
