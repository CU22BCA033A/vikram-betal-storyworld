# Vikram & Betal — The Enchanted Banyan Tree

A voice-narrated children's storyworld retelling the 25 riddle-tales of the
*Vetala Panchavimshati*. Full creative/technical brief lives in project
history; build follows the phased roadmap below.

## Status

- **Phase 0 (foundations):** done — Vite + React, Tailwind v4 design tokens,
  React Router, Zustand progress/settings store (persisted to
  `localStorage`), Howler-based layered audio manager.
- **Phase 1 (signature moment):** done — Home page and the Banyan Tree Hub
  (25 lantern hotspots, hover teasers, "Surprise me!", progress trail) are
  wired end-to-end against placeholder CSS/SVG art.
- **Phase 2+:** Story Player, Riddle Challenge, and video-based art are
  currently minimal stubs — see `src/pages/StoryPlayer.jsx` and
  `src/pages/RiddleChallenge.jsx`.

## Stack

React + Vite, Tailwind CSS v4, React Router, Zustand, Howler.js, `motion`
(animation), GSAP (reserved for future scene-transition timing).

## Getting started

```bash
npm install
npm run dev
```

## Project layout

- `src/data/tales.js` — all 25 tales (title, cast, summary, riddle, moral,
  scene beats) modeled as data, per the brief's schema.
- `src/data/moods.js` — the 10 environment mood presets used for
  placeholder gradients until real 3D-rendered video loops replace them.
- `src/store/useStoryStore.js` — progress + settings state.
- `src/audio/` — Howler audio manager; works with zero audio files loaded
  today, ready for real assets in Phase 6.
- `src/pages/BanyanHub.jsx` — the story-selection hub (signature scene).
