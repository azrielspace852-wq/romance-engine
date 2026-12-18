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

### Fixed
- **Christmas theme was invisible.** `.holiday-layer` used `z-index: -1`, which placed the particle field behind the opaque `body` background (`--obsidian` + `--gradient-page`), so snow never showed. Layer now stacks at `z-index: 20` (above content, below `#btn-sound` / `#letter-modal`).
- Particles had no `top`, leaving them at the static position; they now start at `top: -12vh` like the other AXION sites, so the fall animation spans the viewport.
- Animation opacity/sway were hard-coded in keyframes while the JS set inline `opacity` (overridden by the animation). The JS now sets `--s-opacity` / `--s-sway` / `--c-opacity` / `--c-sway`, so particles vary as intended.
- **Christmas accent was barely visible** — only a button `box-shadow` differed. Christmas now swaps `--gradient-button`, `--gradient-accent` and `--glow-pink` to red/gold, with a gold card border and title.
- QA preview (`?holiday=christmas|newyear`) now always shows the greeting card, ignoring a previously stored dismissal (a card closed during testing no longer stays hidden).
- Mobile greeting card no longer slides with the desktop `translateX(-50%)` animation.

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
