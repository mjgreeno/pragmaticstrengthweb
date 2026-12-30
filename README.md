# Pragmatic Strength

Website for Pragmatic Strength — elite powerlifting coaching led by Michael Greeno and Heidi Howar.

## Structure

```
├── index.html      # Homepage
├── michael.html    # Michael Greeno
├── heidi.html      # Heidi Howar, including in-person training
├── 404.html        # Page not found
├── styles.css      # All styles
├── main.js         # Menus, back to top and scroll animations
└── images/web/     # Compressed images the site uses (originals are in images/)
```

## Setup

This is a static site — no build step required. Open `index.html` in a browser or serve locally:

```bash
python3 -m http.server 8080
```

Then visit [http://localhost:8080](http://localhost:8080).

Form is a google form and will require login to set up this is just a basic HTML/JS/CSS Page

## Deployment

Hosted as a static site. Compatible with Netlify, GitHub Pages, or Cloudflare Pages.
