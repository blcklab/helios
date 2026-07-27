# Helios documentation

Helios is a zero-dependency solar-modeling library for sunrise, sunset, civil twilight, solar position, direction vectors, and empirical lighting values.

## Start here

- [Interactive Playground](playground.md) — edit real calculations in Scriptoria.
- [Project README](../README.md) — installation, API, and engine integration.

## Core exports

```ts
import { getTimes, helios } from "@blcklab/helios";
```

Use `getTimes({ lat, lng, date })` for one evaluation or `helios(lat, lng)` when repeatedly sampling one location.
