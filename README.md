# Bidhan Nath Portfolio

A responsive portfolio built with React, TypeScript, Vite, Tailwind CSS, and Three.js. It presents selected projects, technical skills, competitive programming, research, education, experience, and contact information.

## Run locally

**Requirements:** Node.js 22.12 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:3000`).

## Project sections

The page content is divided into eight sections. Use these files when editing a specific area:

| Page | Section | Main file |
| --- | --- | --- |
| 01 | Home / hero and 3D phone | `src/App.tsx` |
| 02 | About | `src/components/AboutShowcase.tsx` |
| 03 | My Work | `src/components/WorkShowcase.tsx` and `src/data/projects.ts` |
| 04 | Skills | `src/components/SkillsShowcase.tsx` |
| 05 | Competitive Programming | `src/components/CpShowcase.tsx` |
| 06 | Research | `src/components/ResearchShowcase.tsx` |
| 07 | Journey, education, experience, certificates | `src/components/JourneyShowcase.tsx` |
| 08 | Contact | `src/components/ContactShowcase.tsx` |

Navigation labels and section IDs are in `src/utils/themeGlide.ts` and `src/components/Navbar.tsx`. The eight background colours and text colours are configured in `src/utils/themeGlide.ts`.

## Performance notes

- The Three.js phone is loaded as a separate JavaScript chunk.
- Lower-page sections are loaded when they approach the viewport.
- Page images use browser-native lazy loading and asynchronous decoding.
- The 3D phone reduces pixel ratio, shadows, environment rendering, and frame rate on lower-power devices.
- The 3D animation pauses while the phone is outside the viewport or the browser tab is hidden.
- Reduced-motion preferences are respected.

## CV link

The **Download CV** button opens the Google Docs CV in a new tab. Set the document's sharing permission to **Anyone with the link: Viewer** for public access.

## Checks

```bash
npm run lint
npm test
npm run build
```

## Latest interface updates

- Added a brief BKN opening splash screen (automatically skipped when reduced motion is enabled).
- Reordered the About section to place the introduction before the portrait.
- Reduced the footprint of the social profile cards in Contact.
- Added compact social profile links below the hero action buttons.
- Expanded project cards now scroll into a consistent position below the fixed navigation bar.
