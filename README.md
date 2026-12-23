# Aishwarya Anand Shinde — Personal Portfolio

A modern, responsive, lightweight personal portfolio built with semantic **HTML5**, **CSS3** (dual-tone soft pastel Light/Dark theme), and vanilla **JavaScript** — zero build step required.

## Structure

```text
Portfolio/
├── index.html                    # Semantic page markup and all sections
├── styles.css                    # Soft pastel design system, light/dark modes, responsive rules
├── script.js                     # Theme toggle, active nav, scroll-reveal, copy email, form handler
├── assets/
│   └── profile-placeholder.svg   # Easily replaceable hero profile portrait placeholder
└── README.md
```

## Quick Customization

1. **Replace Profile Picture**
   - Save your headshot in `assets/profile.jpg` (square or portrait works best).
   - In `index.html`, update `src="assets/profile-placeholder.svg"` to `src="assets/profile.jpg"`.

2. **Add Project Screenshots**
   - Save screenshots (e.g., `assets/medha-ai-preview.png`, `assets/task-manager-preview.png`).
   - In `index.html`, replace the `.visual-window` markup inside `.project-visual` with the commented `<img>` tag right above it.

3. **Activate GitHub & Live Demo Links**
   - Search for `data-placeholder="true"` in `index.html`.
   - Replace `href="#"` with your real URLs, update the button label (remove `(Soon)`), and remove `data-placeholder="true"`.

4. **Preview Locally**
   - Simply open `index.html` in any modern browser.

## Free Deployment Options

- **GitHub Pages:** Push the contents of `Portfolio/` to a repo (or configure Pages to serve the folder).
- **Netlify / Vercel:** Drag and drop the `Portfolio/` folder into Netlify Drop or import via Git.
