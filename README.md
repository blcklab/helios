<p align="center">
  <img
    src="https://cdn.jsdelivr.net/gh/blcklab/helios@master/docs/logo.png"
    alt="Helios logo"
    width="110"
  />
</p>

# Helios

Helios is a JavaScript library for finding where the sun is and when it rises or sets. Use it to show daylight hours, draw the sun’s path, or light a 3D scene. It runs locally with no dependencies.

<p align="left">
  <img src="https://img.shields.io/npm/v/@blcklab/helios?style=flat-square" alt="npm version" />
  <img src="https://img.shields.io/npm/dm/@blcklab/helios?style=flat-square" alt="downloads" />
  <img src="https://github.com/blcklab/helios/actions/workflows/test.yml/badge.svg?style=flat-square" alt="tests" />
  <img src="https://img.shields.io/github/license/blcklab/helios?style=flat-square" alt="license" />
</p>

## Install

```sh
npm install @blcklab/helios
```

## Get started

```js
import { getTimes } from "@blcklab/helios";

const sun = getTimes({
  lat: 14.5995,
  lng: 120.9842,
  date: new Date("2026-06-22T12:00:00+08:00"),
});

console.log(sun.sunrise?.toISOString() ?? "No sunrise");
console.log(sun.position); // Altitude and azimuth in degrees
```

Leave out `date` to use the current time. Use `helios(lat, lng)` when you want to check the same location at different times.

- [API reference and 3D lighting examples](https://github.com/blcklab/helios/blob/master/docs/index.md)
- [Interactive playground](https://github.com/blcklab/helios/blob/master/docs/playground.md)
- [MIT License](https://github.com/blcklab/helios/blob/master/LICENSE)
