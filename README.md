# Bidhan Nath — "Inside My Developer World"

An interactive developer-workspace portfolio built with plain HTML, hand-written CSS and vanilla JavaScript modules (no framework, no build step).

## Run locally
Sections are HTML partials loaded with `fetch`, so serve the folder (opening `index.html` via `file://` won't work):

```
npx serve .        # or VS Code "Live Server", or: python3 -m http.server
```

## Where to edit things
| What | File |
| --- | --- |
| Projects, skills, platforms, timeline, research, social links | `js/data/content.js` |
| Orbiting hero icons (rings, speed, direction) | `orbit` in `js/data/content.js` |
| Section markup (hero, about, contact…) | `sections/*.html` |
| Colours / spacing tokens (dark + light) | `css/base.css` |

Add a paper or thesis in `research.publications` / `research.thesis` (content.js) and the Research section renders it automatically.

## Structure
```
css/        base.css (tokens), animations.css, sections/{navbar,hero,sections,projects}.css
js/core/    includeLoader.js, dom.js (helpers)
js/data/    content.js, icons.js (self-hosted SVG icons)
js/features/ parallax, projects (IDE modal), renderSections, particles, theme, navigation …
assets/     fonts (self-hosted), images (webp versions + original screenshots)
```

Notes: fonts and icons are self-hosted (no CDN requests); animations respect `prefers-reduced-motion`; on screens ≤720px the hero orbit scales down and the top navigation becomes a menu.

## Projects section (bento showcase)
Each project is shown in the format that suits it. In `js/data/content.js` set per project:
- `device`: `"mobile"` | `"web"` | `"ml"`, `accent`: tile colour, `captions`: optional names for each screenshot.
- Projects **with** `images` get a gallery tile (mobile → 3D phone coverflow, web → browser window). Projects **without** images get a neobrutalist case-study tile.
- Screenshots are served from optimised copies in `assets/images/<Project>/opt/*.webp` (same file name, `.webp`). When you add a screenshot, also drop a `.webp` in that `opt/` folder (max width ~720px for phones, ~1400px for web).
