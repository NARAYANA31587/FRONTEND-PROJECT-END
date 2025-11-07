# FEDF-PS05 — Inspire Indian Heritage (Static Demo)

This is a small static project website demo for the FEDF-PS05 brief: "Inspire awareness of Indian culture, heritage, historical places, and famous monuments." It includes a hero, role descriptions, and an interactive virtual tour modal slider.

Files added
- `index.html` — main static page
- `css/styles.css` — styling and responsive rules
- `js/script.js` — interactive behavior (modal slider, keyboard, nav toggle)


How to run (static preview)

If you prefer the static preview that I originally added, open `index.html` in your browser. On Windows PowerShell you can run:

```powershell
Start-Process -FilePath "C:\Users\HP\OneDrive\Desktop\tajamahal\index.html"
```

Or double-click the `index.html` file in Explorer.

How to run the React app (recommended)

1. Open a terminal in `C:\Users\HP\OneDrive\Desktop\tajamahal`
2. Install dependencies:

```powershell
npm install
```

3. Start the dev server:

```powershell
npm run dev
```

Notes
- The React app is scaffolded with Vite and renders the same content as the static demo but as React components under `src/`.
- Images are loaded from Unsplash (external links) for the demo; to work offline, replace those `src` attributes with local image files in an `assets/` folder and update paths accordingly.
- The contact form is a demo (non-functional). Backend integration can be added later.

Next steps (optional)
- Deploy to GitHub Pages, Netlify or Vercel (Vite builds a static site).
- Replace demo images with local assets and improve accessibility tests.

Enjoy exploring the React version! ✨
