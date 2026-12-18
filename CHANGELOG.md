# Changelog — Romance Engine

All notable changes to Romance Engine are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- **Holiday layer (Christmas 2026 / New Year 2027)** — additive module that does not modify core markup or `assets/css/style.css`.
  - `public/assets/js/holiday.js` — auto-detects holiday periods, renders greeting card + particle effects, auto-cleans from 3 Jan.
  - `public/assets/css/holiday.css` — Christmas (red/gold snow) and New Year (cyan/magenta confetti) themes, responsive, reduced-motion safe.
- Manual QA preview via URL parameter: `?holiday=christmas`, `?holiday=newyear`, `?holiday=off`.
- Dismissible greeting card (remembered per year via `localStorage`).
- Greeting card in Indonesian and English, follows `<html lang>`.

### Behavior
- **Active:** 25–26 December (Christmas) and 1–2 January (New Year).
- **Auto-cleanup:** all holiday elements removed from 3 January onward — site returns exactly to its original state.
- **No changes** to existing files except adding 2 `<link>`/`<script>` tags per HTML page.

## [1.0.0] — 2026-12-17

### Added
- Initial release of Romance Engine V1.
- Landing page (`index.html`), declaration form (`create.html`), viewing experience (`view.html`).
- Cloudflare Worker backend (`src/index.js`) with KV storage.
- Cinematic 3D hearts, audio gateway, YES/NO interaction, love letter modal, special-day counter.
