# MWC | Myanmar Worship Center

React + Tailwind + Vite + TypeScript version of the mwctulsa.church website
(the black-and-white / gold design), with a page for every ministry and leader.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build

```bash
npm run build     # type-checks, then builds into dist/
npm run preview   # preview the production build locally
```

## Pages / routes

- `/` — the full one-page site (hero, schedules, stream, visions, leaders,
  ministries, volunteers, testimonies, give). Nav links use hashes, e.g.
  `/#schedules`, `/#ministers`, `/#offering`.
- `/ministries/isom-tulsa`, `/ministries/evangelism`,
  `/ministries/children-ministry`, `/ministries/utalk-youth`,
  `/ministries/cell-groups`, `/ministries/women-ministry` — one page per ministry.
- `/leaders` and `/leaders/senior-pastor`, `/leaders/associate-pastor`,
  `/leaders/youth-pastor`, `/leaders/evangelist`, `/leaders/helping-minister`.

## Editing content

All editable content lives in `src/constants/`:

- `site.ts` — church name, address, email, Facebook/YouTube/stream links, nav.
- `schedules.ts` — weekly service times (set `live: true` for the LIVE badge).
- `leaders.ts` — leader names, positions, photos. Optional `fbLink`, `bio`,
  and `favoriteVerse` fields show on a leader's page when filled in.
- `ministries.ts` — ministry names, photos, verses, notes, goals, meeting info.
- `visions.ts`, `testimonies.ts`, `volunteers.ts`, `give.ts` — the rest.

Photos live in `public/imgs/` and are referenced by path (e.g.
`/imgs/leaders/khin-san-maw.jpg`). Replace a file to swap a photo.

## Deploy (Netlify)

`netlify.toml` is already set up: build command `npm run build`, publish
`dist`, plus an SPA redirect so ministry/leader links work when opened
directly. If the Netlify site stays connected to this GitHub repo, pushing to
`main` auto-deploys — no manual upload needed.
