# Sonix Hi-Fi — Audio Product Comparison Platform

A responsive static frontend built from scratch with **HTML5, CSS3, and Vanilla JavaScript** for comparing high-fidelity audio hardware across electrical specs, driver topologies, and tonal balance.

> **Live Demo:** [`https://atul977.github.io/sonix-audio-compare/`](https://atul977.github.io/sonix-audio-compare/)

## Features

- **Audio Gear Catalog:** Browse 12 models across `Headphones`, `IEMs`, `DAC / Amps`, and `Studio Monitors` with category tabs, live search, and sorting.
- **Multi-Device Comparison Matrix:** Compare multiple devices side-by-side across impedance, sensitivity, driver design, frequency response, and tonal scores, with a **Highlight Differences** toggle.
- **Spec Inspector Modal:** Quick-view dialog detailing full hardware specifications, 5-axis tuning bars, and highlights.
- **Zero Build Dependencies:** Pure static assets with custom inline SVG hardware artwork, ready to host directly on GitHub Pages.

## Structure

- `index.html` — Semantic page structure, hero frequency-response chart, catalog controls, comparison matrix, and modal
- `css/tokens.css` — Color palette, fluid typography (`clamp()`), and spacing tokens
- `css/style.css` — Responsive CSS Grid/Flexbox layouts, tablet/mobile breakpoints (`1024px`, `768px`, `480px`), and sticky mobile comparison column
- `js/catalog.js` — Product catalog data and inline SVG device artwork
- `js/app.js` — Filtering, sorting, modal controls, and dynamic comparison rendering

## Local Preview

```bash
git clone https://github.com/Atul977/sonix-audio-compare.git
cd sonix-audio-compare
python3 -m http.server 8080
```

Open `http://localhost:8080` in a browser.

## License

Licensed under the [MIT License](LICENSE).
