# Helios Playground sources

This directory contains saved Scriptoria module examples for `@blcklab/helios@1.1.6`.

Each example uses the published browser ESM entry through the trusted `module` binding. Helios remains inside Scriptoria's disposable Web Worker; visual examples return sanitized static HTML for the separate Preview surface.

- `main.js` is required and exports `run({ module, inputs })`.
- `controls.json` is optional and contains supported Scriptoria controls.
- `example.json` contains presentation and output metadata.

The examples do not use DOM access, network requests, Node.js built-ins, or additional dependencies.
