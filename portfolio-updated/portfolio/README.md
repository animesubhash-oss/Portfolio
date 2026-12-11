# Subhash Vasta — Portfolio

A static, no-build portfolio site (HTML + CSS + vanilla JS). Open `index.html` in a browser, or deploy the folder as-is to GitHub Pages, Netlify or Vercel.

Design: "Dimensional AI Studio" concept (dark glass UI, emerald / violet / amber accents).

## Structure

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
│   └── pages/
│       ├── home.css      Cover, pipeline, showcase, call-to-action
│       ├── projects.css  Case study + experience layout
│       └── contact.css   Contact card + form layout
├── js/
│   ├── main.js           Mobile menu, toast, placeholder links (all pages)
│   ├── cover.js          Welcome cover (once per session, Esc to close)
│   ├── pipeline.js       Clickable SakshamAI pipeline stages
│   ├── skills-filter.js  All / Applied / Learning filter
│   ├── gallery.js        Screenshot lightbox
│   └── contact-form.js   Form handler (no backend yet)
└── assets/
    ├── icons/favicon.svg
    ├── images/profile/   profile.webp + profile.jpg
    ├── images/projects/  sakshamai-1.webp … sakshamai-5.webp
    ├── resume/           Subhash_Vasta_Resume.pdf
    └── originals/        source files (git-ignored; don't upload when deploying by hand)
```

All colours and fonts live as CSS variables at the top of `css/base.css`.

## How to update

- **Profile photo:** replace `profile.webp` and `profile.jpg` with square 800×800 images, same names.
- **Resume:** export a PDF and overwrite `assets/resume/Subhash_Vasta_Resume.pdf`.
- **LinkedIn, GitHub, email:** edit `SOCIAL_LINKS` at the top of `js/main.js`. The HTML also holds the same values as a no-JavaScript fallback; find-and-replace those too.
- **Screenshots for a new project:** save them as `assets/images/projects/<project>-1.webp` (16:9, up to 1600 px wide). Copy a `data-gallery` block from `projects.html` into the new card and change each `href`, `data-caption`, `data-alt` and the count. Include `css/gallery.css` and `js/gallery.js` on that page.

## Still to finish

- Contact form delivery (`js/contact-form.js` has no backend).
- Certificates / achievements slots in `projects.html`.
- Confirm the graduation date marked "(to confirm)".
