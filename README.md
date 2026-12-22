# Yejun Han — Portfolio

Dark, cinematic portfolio site. English by default, Korean with the `KO` button.
The previous clay/3D version lives in [PortfolioHYJ-clay](https://github.com/hyj090915/PortfolioHYJ-clay) (tag `v1-clay`).

## Stack
Vite · React 18 · TypeScript · react-router-dom. No UI library.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build
```

## Where things are
| Path | What |
|---|---|
| `src/data/profile.ts` | Intro, security section, awards, stack (EN + KO) |
| `src/data/projects.ts` | Project content in Korean (source of truth, from the Figma portfolio) |
| `src/data/en/projects.ts` | English project text (reuses layout, links, images from the Korean data) |
| `src/data/screens/*` | Screenshot captions per project |
| `src/i18n/ui.ts` | UI labels (EN + KO) |
| `src/pages/` | Home and project pages |
| `src/components/home/` | Billboard, rows (shelves), cards, sections |
| `src/components/detail/` | Architecture diagram, flow, roles, screens gallery, incidents |
| `src/styles/index.css` | All styles and tokens |
| `public/projects/` | Project images and screenshots |

## Deploy
Push to `master` → GitHub Actions runs typecheck + build, Vercel deploys automatically.
