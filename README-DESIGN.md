# Astryx redesign

The site is now built with [Astryx](https://github.com/meta/astryx), Meta's open
source design system (React 19 + StyleX, pre-built CSS, tokens).

- **Published site** — the repository root (`index.html`, `assets/`, `portrait.jpg`,
  `favicon.ico`). GitHub Pages serves it as-is; `.nojekyll` stops Jekyll from
  touching the build.
- **Source** — `_design/`. Vite + React + TypeScript, one theme in
  `src/theme.ts`, all copy in `src/data.ts`.

## Rebuilding

```bash
cd _design
npm install
npm run build          # type-check + build to _design/dist
cd ..
cp -r _design/dist/assets ./assets
cp _design/dist/index.html ./index.html
cp _design/dist/portrait.jpg _design/dist/favicon.ico ./
```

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
