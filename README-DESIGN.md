# Astryx redesign

The site is now built with [Astryx](https://github.com/meta/astryx), Meta's open
source design system (React 19 + StyleX, pre-built CSS, tokens).

- **Published site** — the repository root (`index.html`, `assets/`, `portrait.jpg`,
  `favicon.ico`). GitHub Pages serves it as-is; `.nojekyll` stops Jekyll from
  touching the build.
- **Source** — `_design/`. Vite + React + TypeScript, one theme in
  `src/theme.ts`, all copy in `src/data.ts`.

## Requirements

- **Node 18+** to run the site (`npm run dev`, `npm run build`) — the build uses
  Vite 6 for exactly that reason.
- **Node 22.13+** for the Astryx CLI (`npm run astryx`, used by the
  "Site: check" task).

This machine's default `node` is 20.11.1, which is below the Astryx CLI floor, so
`.vscode/settings.json` puts the portable `%USERPROFILE%
ode-v22.23.3` install
first for this workspace's terminals. Delete that block once Node 22 is the
machine default.

## Rebuilding

```bash
cd _design
npm install
npm run publish:site   # type-check, build, copy dist/ to the repo root
```

In VS Code: **Terminal → Run Task** (or `Ctrl+Shift+B` for the default).

| Task | What it does |
| --- | --- |
| `Site: dev server` | Vite on http://localhost:5173 (default build task) |
| `Site: publish (build → repo root)` | `npm run publish:site` |
| `Site: check (Astryx doctor)` | Astryx doctor over `src` and `dist` |
| `Site: screenshots (QA)` | Puppeteer shots + layout probes; starts the static server first |
| `Site: serve repo root` | `python -m http.server 8099` for the published files |

Or run it live while editing:

```bash
cd _design && npm run dev     # http://localhost:5173
```

## Where things live

| Path | What |
| --- | --- |
| `_design/src/data.ts` | Every string on the page: bio, roles, education, projects, links |
| `_design/src/theme.ts` | Brand theme (`ink-signal`) — colours, type scale, radius |
| `_design/src/sections/` | Hero, About, Experience, Projects, Contact |
| `_design/src/components/` | Nav, footer, section container, decorative SVG art |
| `_design/qa/` | Puppeteer checks: screenshots per mode/viewport + computed-style probes |

## Content notes

- Employment dates, degrees and bullet points come from
  `static/documents/resume/Abhishek Gupta Resume.pdf` (kept at its original URL).
- Project entries come from the 2020–2022 project pages; the 2017–2019 pages
  were leftover template content from the original site template and are **not**
  carried over.
- The old pages (`templates/*.html`, `static/css/*`) are untouched and still
  reachable by direct URL, but nothing links to them any more.

## Astryx commands

```bash
cd _design
npx @astryxdesign/cli component --list     # 174 components
npx @astryxdesign/cli doctor --built src   # checks styling/icons/props
```
