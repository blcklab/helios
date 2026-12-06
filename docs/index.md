# Helios API

[Quick start](../README.md) · [Interactive playground](playground.md)

## Get the sun for a location

Use `getTimes({ lat, lng, date })` for a single calculation. Pass latitude and longitude in degrees, with east longitudes positive and west longitudes negative. `date` is a JavaScript `Date` and defaults to the current time. Use `Z` or an explicit offset in date strings to specify the same instant on any machine.

Helios returns event times as `Date` objects. To display a local clock time, format the event with `Intl.DateTimeFormat` and set `timeZone` for the location.

## Reuse a location

```js
import { helios } from "@blcklab/helios";

const manila = helios(14.5995, 120.9842);
const sun = manila.at(new Date("2026-06-22T12:00:00+08:00"));
```

| Method | Returns |
| --- | --- |
| `now()` | The full solar state at the current time |
| `at(date?)` or `getTimes(date?)` | The full solar state at the given time, or now if `date` is omitted |
| `position(date?)` | Altitude and azimuth at the given time, or now if `date` is omitted |

In CommonJS, use `const { getTimes, helios } = require("@blcklab/helios")`. TypeScript can import `GetTimesOptions` and `SunTimes` from the same package.

## What `SunTimes` contains

| Field | What it means |
| --- | --- |
| `dawn`, `sunrise`, `solarNoon`, `sunset`, `dusk` | Solar event times. Events that do not occur return `null`. `solarNoon` is always a `Date` for valid inputs. |
| `civilTwilight` | `morning` runs from dawn to sunrise. `evening` runs from sunset to dusk. Each `start` or `end` can be `null`. Civil dawn and dusk occur at a solar altitude of −6°. |
| `dayLength` | Milliseconds from sunrise to sunset. Helios returns `0` when those events do not occur, including during polar day. |
| `phase` | One of `night`, `dawn`, `morning`, `day`, or `sunset`. |
| `isDay`, `isNight` | Day runs from sunrise through sunset. When those events are missing, Helios checks whether the sun is above the horizon. |
| `position` | `altitude` above the horizon and `azimuth` clockwise from true north, both in degrees. |
| `direction` | A unit vector pointing toward the sun. Positive X is east, Y is up, and positive Z is north. |
| `light` | Estimated `intensity` from 0 to 1, `colorTemperature` in kelvin, and `rgb` channels from 0 to 1. |

## Light a 3D scene

These examples use the `sun` result above and assume your scene uses Helios’s axes. For an animation, create the location calculator once and pass the scene’s current time to `at(date)` on each update.

### Three.js

Place the light toward the sun from its target. This example uses the default target at the origin. [Three.js DirectionalLight](https://threejs.org/docs/pages/DirectionalLight.html)

```js
const { x, y, z } = sun.direction;
directionalLight.position.set(x, y, z);
directionalLight.intensity = sun.light.intensity;
```

### Babylon.js

A directional light points in the direction the rays travel, so reverse the vector. [Babylon.js lights](https://doc.babylonjs.com/features/featuresDeepDive/lights/lights_introduction/)

```js
const { x, y, z } = sun.direction;
light.direction = new BABYLON.Vector3(-x, -y, -z);
light.intensity = sun.light.intensity;
```
