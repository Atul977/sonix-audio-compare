# Sonix Hi-Fi — Audio Product Comparison Platform

A clean, responsive static web interface built from scratch using **semantic HTML5, modular CSS3, and Vanilla JavaScript** for comparing high-fidelity audio equipment across acoustic measurements, electrical specifications, and tonal balance.

> **Live Demo (GitHub Pages):** [`https://atul977.github.io/sonix-audio-compare/`](https://atul977.github.io/sonix-audio-compare/)

---

## Features

- **Interactive Audio Catalog:** Browse 6 reference models across four categories (`Headphones`, `IEMs`, `DAC / Amps`, `Studio Monitors`) with live category tab filtering, instant keyword search (model, brand, driver, impedance), and multi-criteria sorting in Indian Rupees (`₹` / `INR`).
- **3-Way Side-by-Side Comparison Matrix:** Compare up to three audio devices simultaneously across 16 metrics (driver topology, frequency response, impedance, sensitivity, amplification needs, connectivity, weight, and tonal scores).
- **Difference Highlighter:** Toggle **Highlight Differences** to visually emphasize rows where selected devices diverge.
- **Acoustic Spec Inspector Modal:** Deep-dive modal with full specifications, 5-axis tonal balance bars (`Sub-Bass`, `Midrange`, `Treble`, `Stage`, `Detail`), and key highlights, supporting keyboard (`Escape`) and backdrop dismissal.
- **Zero External Runtime Dependencies:** Self-contained inline SVG hardware artwork, custom frequency-response curve preview, and `.nojekyll` static structure for fast loading on GitHub Pages.

---

## Responsive Design & Architecture

| File | Responsibility |
| :--- | :--- |
| [`index.html`](index.html) | Semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `footer`), ARIA live regions, accessible modal dialog, and hero frequency-curve SVG |
| [`css/tokens.css`](css/tokens.css) | CSS custom properties for dark studio color palette, `clamp()` fluid typography scale, spacing tokens, and accessibility focus rings |
| [`css/style.css`](css/style.css) | Responsive CSS Grid (`repeat(auto-fit, minmax(305px, 1fr))`), Flexbox toolbars, sticky frosted-glass navbar, mobile comparison table sticky label column, and `@media (prefers-reduced-motion: reduce)` |
| [`js/catalog.js`](js/catalog.js) | Structured Hi-Fi hardware catalog data and inline SVG equipment illustrations |
| [`js/app.js`](js/app.js) | Client-side state management, event delegation, `en-IN` INR currency formatting, XSS-safe template escaping, filtering/sorting, and comparison matrix rendering |

### Responsive Breakpoints
- **`> 1024px` (Desktop):** Two-column hero grid, multi-column product catalog (`305px+` auto-fit cards), 3-column acoustic guide, full comparison matrix.
- **`<= 1024px` (Tablet):** Single-column stacked hero layout and 2-column guide grid.
- **`<= 768px` (Mobile):** Collapsible mobile navigation menu, full-width search/sort controls, `>= 44px` tap targets, and horizontally scrollable comparison table with a **sticky first specification column**.
- **`<= 480px` (Compact Phone):** Single-column hero metrics, stacked card spec pills, and stacked comparison dock controls.

---

## Local Preview

Since the site is pure static HTML, CSS, and JavaScript, any local static server works:

```bash
git clone https://github.com/Atul977/sonix-audio-compare.git
cd sonix-audio-compare
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

---

## Deploying to GitHub Pages

1. Push the repository to `https://github.com/Atul977/sonix-audio-compare`.
2. Open **Settings → Pages** in the GitHub repository.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Within ~1–2 minutes, the live site will be available at `https://atul977.github.io/sonix-audio-compare/`.

---

## License

Licensed under the [MIT License](LICENSE).
