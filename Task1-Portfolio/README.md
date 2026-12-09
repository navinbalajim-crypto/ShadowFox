# Navinbalaji M — Software Engineer Portfolio

A static, standards-compliant developer portfolio built exclusively with **semantic HTML5**, **modern CSS3 custom properties**, **Vanilla JavaScript (ES6+)**, and a procedural **Three.js (r128) WebGL** background scene — with zero build tools or frontend frameworks.

---

## Architecture & Highlights

### 1. Project & Experience Breakdowns
- **Alignment Radar**: Real-Time Communication Alignment Platform analyzing text conversations for ambiguity using **NVIDIA Nemotron**, **Socket.IO**, **FastAPI**, and **PostgreSQL**.
- **Longitudinal Skilling System**: AI-driven platform measuring longitudinal learner outcomes and employability gaps with **FastAPI**, **PostgreSQL**, **JWT Auth**, and **React**.
- **Interactive 3D Portfolio**: Procedural WebGL scene paired with an accessible, print-optimized ATS resume workstation.

### 2. Procedural 3D WebGL & Motion Controls
- Iridescent `TorusKnotGeometry` with `MeshPhysicalMaterial` clearcoat, orbiting point lights, wireframe icosahedron cage, and adaptive particle density (`1,000` particles on desktop, `400` on narrow viewports).
- Automatic lifecycle hardening: pauses `requestAnimationFrame` when `document.hidden` is true, recovers from `webglcontextlost`, updates pixel ratio on resize, and renders a static crisp frame under `prefers-reduced-motion: reduce` or when toggled via the navbar **Pause Motion** button (`#motionToggleBtn`).

### 3. Recruiter ATS Resume Station & Native `<dialog>` Modal
- High-contrast, unabridged curriculum vitae matching standard ATS screening formats (`>= 4.5:1` WCAG AA contrast).
- Native `<dialog id="resumeModal">` opened via `.showModal()` with automatic focus management, `Esc` / backdrop light-dismiss, **Copy Summary**, and **Print / PDF** actions.
- Native `@media print` A4 rules (`@page { size: A4; margin: 12mm 14mm; }`) hiding web navigation/chrome and formatting entries cleanly across page breaks.

### 4. Accessibility & Honest Static Contact Workflow
- Skip-to-main-content link, single `<h1>`, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), `:focus-visible` outlines, `forced-colors` support, and `>= 44x44px` touch targets on mobile/coarse pointers.
- Inline SVG icon fallbacks when external Font Awesome CDN assets are unavailable.
- Client-side `ValidityState` validation (`aria-invalid` + inline errors) and an honest static-site contact flow that prepares a formatted `mailto:` draft and copies it to the clipboard with direct **Open Email App** and **Copy Message** fallback controls.

---

## Project Files

- `index.html` — Semantic document structure, metadata, SVG favicon, portfolio sections, ATS resume sheet, and native `<dialog>` modal
- `style.css` — Design tokens, dark canvas & light ATS sheet styles, responsive breakpoints, `@media print`, `prefers-reduced-motion`, and `:focus-visible` rules
- `script.js` — Three.js WebGL lifecycle, fine-pointer spotlight/magnetic effects, typewriter & counter animations, skill filters, mobile drawer `inert` lifecycle, `<dialog>` modal, and contact draft form
- `README.md` — Project overview and local preview instructions

---

## Tech Stack

- **3D & WebGL**: Three.js (`r128`), WebGL, Canvas 2D glow texture
- **Frontend**: Semantic HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Typography**: `Bricolage Grotesque`, `DM Sans`, `JetBrains Mono` (via Google Fonts with system fallbacks)
- **Icons**: Font Awesome `6.5.1` (with SRI hash & inline SVG fallback)

---

## Local Preview

Serve the directory over HTTP (recommended instead of opening `file://` directly so clipboard APIs and fonts behave accurately):

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

---

## Author

**Navinbalaji M**
- **Email**: [navinbalaji.m@gmail.com](mailto:navinbalaji.m@gmail.com)
- **Phone**: [+91 8438029215](tel:+918438029215)
- **LinkedIn**: [linkedin.com/in/navin-balaji-1ab883329](https://www.linkedin.com/in/navin-balaji-1ab883329)
- **GitHub**: [github.com/navinbalajim-crypto](https://github.com/navinbalajim-crypto)
