# Subhash Vasta | Portfolio

Personal portfolio of **Subhash Vasta**, an aspiring AI/ML engineer and BSc IT student from Mumbai, India. It showcases my work on grounded Generative AI systems, Python APIs and Data Science foundations.

**Live site:** `https://<your-username>.github.io/<repo-name>/` *(update after deploying)*

---

## Highlights

- **Four pages:** Home, About, Projects & Credentials, Contact
- **Featured project:** [SakshamAI](https://github.com/animesubhash-oss/SakshamAI), an AI-powered assistive learning platform, with an interactive pipeline diagram and a 5-image screenshot gallery
- **Interactive pieces:** welcome cover (shown once per session), clickable AI pipeline stages, Applied / Learning skills filter, screenshot lightbox
- **No build step:** plain HTML, CSS and vanilla JavaScript; no framework, no npm
- **Accessible by default:** skip link, keyboard-friendly lightbox and menu, reduced-motion support, `noscript` fallbacks

## Tech stack

| Area | Tools |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 with design tokens as CSS variables (dark glass UI, emerald / violet / amber accents) |
| Behaviour | Vanilla JavaScript (ES5-style IIFEs) |
| Fonts & icons | Google Fonts (Inter, Space Grotesk, Syne, JetBrains Mono), Material Symbols |
| Hosting | Any static host (GitHub Pages, Netlify, Vercel) |

## Run locally

No installation needed.

```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>
```

Then open `index.html` in your browser, or serve it locally:

```bash
python -m http.server 8000
# visit http://localhost:8000
```

An internet connection is needed for Google Fonts and Material Symbols.

## Project structure

```
portfolio/
├── index.html            Home: cover, hero, AI pipeline, SakshamAI, skills, journey
├── about.html            About: introduction, education, skills
├── projects.html         SakshamAI case study, internship, credentials
├── contact.html          Contact details + message form
├── css/
│   ├── base.css          Design tokens (colours, fonts), reset, typography, a11y helpers
│   ├── layout.css        Page shell, header / nav, footer, page banner, card rows
│   ├── components.css    Buttons, pills, cards, hero, portrait, skills, forms, toast
│   ├── animations.css    Keyframes (cover curtain) + reduced-motion handling
│   ├── noscript.css      Fallbacks when JavaScript is off
│   ├── gallery.css       Screenshot cards and lightbox
│   └── pages/            home.css, projects.css, contact.css
├── js/
│   ├── main.js           Mobile menu, toast, social links (all pages)
│   ├── cover.js          Welcome cover (once per session, Esc to close)
│   ├── pipeline.js       Clickable SakshamAI pipeline stages
│   ├── skills-filter.js  All / Applied / Learning filter
│   ├── gallery.js        Screenshot lightbox
│   └── contact-form.js   Form handler (no backend yet)
└── assets/
    ├── icons/            favicon.svg
    ├── images/profile/   profile.webp + profile.jpg
    ├── images/projects/  sakshamai-1.webp … sakshamai-5.webp
    ├── resume/           Subhash_Vasta_Resume.pdf
    └── originals/        source files (git-ignored, not deployed)
```

## How to update

| What | How |
|---|---|
| **Profile photo** | Replace `profile.webp` and `profile.jpg` in `assets/images/profile/` with square 800×800 images, same names. |
| **Resume** | Export a PDF and overwrite `assets/resume/Subhash_Vasta_Resume.pdf`. |
| **LinkedIn / GitHub / email** | Edit `SOCIAL_LINKS` at the top of `js/main.js`. The HTML holds the same values as a no-JavaScript fallback, so find-and-replace those too. |
| **Colours and fonts** | Change the CSS variables at the top of `css/base.css`. |
| **New project screenshots** | Save as `assets/images/projects/<project>-1.webp` (16:9, up to 1600 px wide). Copy a `data-gallery` block from `projects.html` into the new card, then update each `href`, `data-caption`, `data-alt` and the count. Include `css/gallery.css` and `js/gallery.js` on that page. |

## Deploy for free

**GitHub Pages**
1. Push this folder to a GitHub repo (`index.html` must be at the root).
2. Go to **Settings → Pages → Deploy from a branch**, choose `main` and `/ (root)`, then save.
3. Your site goes live in a minute or two. Naming the repo `<username>.github.io` gives a clean URL.

**Netlify:** drag the folder onto [app.netlify.com/drop](https://app.netlify.com/drop).

**Vercel:** import the repo, set the framework to "Other", and leave the build command empty.

> `assets/originals/` is listed in `.gitignore` and holds source files (raw screenshots, resume source). If you deploy by drag-and-drop, delete that folder first.

## Roadmap

- [ ] Connect the contact form to a backend or form service (Formspree, Web3Forms). `js/contact-form.js` currently only shows a status message.
- [ ] Add certificates and achievements to `projects.html` as they are earned and verified.
- [ ] Confirm the expected graduation date marked "(to confirm)".
- [ ] Document internship deliverables as they are completed.
- [ ] Add `og:image` and social preview tags with full URLs after deployment.

## Contact

- **Email:** subhashvasta8@gmail.com
- **LinkedIn:** [subhash-vasta-270b00324](https://www.linkedin.com/in/subhash-vasta-270b00324)
- **GitHub:** [animesubhash-oss](https://github.com/animesubhash-oss)
- **Location:** Mumbai, Maharashtra, India

---

© 2026 Subhash Vasta. All rights reserved.
