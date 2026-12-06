# Helios Playground

Open Helios in Scriptoria and choose **Playground** to change the location and time and see what Helios returns.

- **Solar Dashboard** shows the sun’s position, daylight events, and lighting together.
- **Hourly Sun Path** traces the sun across a day. **Seasonal Daylight Calendar** compares daylight across the year.
- **3D Direction Vector** and **Three.js & Babylon.js** show how to use the sun’s position in a scene.
- **Polar Day & Night** shows what happens when sunrise or sunset never occurs.

## Try a few calculations

These snippets run in Scriptoria with Helios available as `module`.

### Sunrise and sunset in Manila

```javascript playground
const sun = module.getTimes({
  lat: 14.5995,
  lng: 120.9842,
  date: new Date("2026-06-22T12:00:00+08:00"),
});

const sunrise = sun.sunrise?.toISOString() ?? null;
const sunset = sun.sunset?.toISOString() ?? null;

return {
  html: `<dl><dt>Sunrise</dt><dd>${sunrise ?? "Unavailable"}</dd>
    <dt>Sunset</dt><dd>${sunset ?? "Unavailable"}</dd></dl>`,
  sunrise,
  sunset,
  phase: sun.phase,
};
```

### Direction toward the sun

```javascript playground
const manila = module.helios(14.5995, 120.9842);
const sun = manila.at(new Date("2026-06-22T12:00:00+08:00"));

const { x, y, z } = sun.direction;

return {
  html: `<pre>East  ${x.toFixed(3)}
Up    ${y.toFixed(3)}
North ${z.toFixed(3)}</pre>`,
  direction: sun.direction,
};
```

### Late-afternoon light

```javascript playground
const manila = module.helios(14.5995, 120.9842);
const sun = manila.at(new Date("2026-06-22T17:30:00+08:00"));

const { colorTemperature, rgb } = sun.light;
const percent = (channel) => Math.round(channel * 100) + "%";
const color = `rgb(${[rgb.r, rgb.g, rgb.b].map(percent).join(", ")})`;

return {
  html: `<p><mark style="background-color:${color}">${Math.round(colorTemperature)} K</mark></p>`,
  light: sun.light,
};
```

### A day without sunrise

```javascript playground
const sun = module.getTimes({
  lat: 78.2232,
  lng: 15.6469,
  date: new Date("2026-12-21T12:00:00Z"),
});

return {
  html: `<p>${sun.sunrise ? "Sunrise occurs" : "No sunrise"} on this date.</p>`,
  sunrise: sun.sunrise,
  sunset: sun.sunset,
  isNight: sun.isNight,
};
```

[API reference](index.md)
