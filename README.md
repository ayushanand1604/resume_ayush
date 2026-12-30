# Resume, Bio-Data & Interactive Resume Builder

A modern, responsive multi-page website containing a **Professional Resume**, **Formal Bio-Data**, **Interactive Resume Builder**, and **Contact Page**, crafted with semantic **HTML5**, **CSS3**, **jQuery**, and **JavaScript**. Ready to host directly on **GitHub Pages** (or any static cloud host such as Netlify / Vercel).

## Pages

- **`index.html`** — Landing page with profile portrait, availability badge, highlights, quick navigation cards, skills snapshot, and featured projects.
- **`resume.html`** — Full printable resume with **4 switchable templates** (*Aurora Glass (Animated)*, *Modern Split*, *Left Sidebar*, *Classic Single*), **4 accent color themes**, animated jQuery skill bars, and dedicated `@media print` A4 PDF layout.
- **`biodata.html`** — Formal bio-data formatted with semantic HTML `<table>` elements (Personal Information, Family Background, Educational Qualifications, Contact & Address Details, and Declaration with signature block).
- **`builder.html`** — Live interactive Resume & Bio-Data Builder with tabbed editing, dynamic add/remove sections (Education, Experience, Projects, Skills), profile photo upload, real-time side-by-side preview, `localStorage` autosave across all pages, JSON Export/Import backup, and Print/PDF export.
- **`contact.html`** — Contact details, jQuery-validated inquiry form with character counter, `mailto:` handoff, and one-click `.vcf` vCard download.

## Features

- Semantic HTML5 structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<table>`, `<time>`, `<footer>`)
- Responsive layout across desktop, tablet, and mobile devices
- Light / Dark mode toggle + 4 accent palettes saved in `localStorage`
- Live Resume & Bio-Data editing synced across every page
- One-click Print / Save as PDF (`A4` optimized)
- Zero build step — pure static HTML, CSS, jQuery, and JavaScript

## Project Structure

```text
.
├── index.html
├── resume.html
├── biodata.html
├── builder.html
├── contact.html
├── assets/
│   └── profile.jpg
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   ├── main.js
│   ├── motion.js
│   └── builder.js
├── .github/
│   └── workflows/
│       └── pages.yml
├── .nojekyll
└── README.md
```

## Customizing Your Information

You have two easy options:
1. **In the browser:** Open `builder.html`, update any field or upload a new photo, and it automatically saves and updates every page in your browser.
2. **Permanently for everyone (for GitHub Pages):** Edit `DEFAULT_DATA` inside [`js/data.js`](js/data.js) (or export JSON from the builder), set `isDemo: false`, and push to GitHub.

## Local Preview

Open `index.html` directly in your browser, or run a lightweight local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Cloud Hosting (GitHub Pages)

This repository includes `.github/workflows/pages.yml` and `.nojekyll` for automatic deployment:

1. Push the code to your GitHub repository on the `main` branch.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. GitHub will deploy your site to `https://<your-username>.github.io/<repo-name>/`.
