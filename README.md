# WRLD.Tech Design System — interactive & embedded

The WRLD.Tech design system as a live, browsable, Cloudflare Workers-hosted site — functionally the same idea as Claude Design's own "Design System" tab: every token group, type scale, logo lockup, component, and template renders live in its own card, and clicking **Use** on any card opens a ready-to-paste implementation prompt wired to that item's real public files (plus the core tokens/fonts/CSS every WRLD surface needs).

Built from scratch from the exported `WRLD.Tech Design System (Remix)` Claude Design bundle — no existing repo or website was used as a reference.

> *Owner:* WRLD Inc. (DBA WRLD Tech Co.) &middot; *Maintainer:* Ridgeway Lawrence
> *Design system source of truth:* `github.com/WRLDInc/DesignSystem`

## What's here

- `public/` — everything served to the browser:
  - `index.html` / `app.js` / `app.css` — the interactive homepage (this project's own code)
  - `_ds_manifest.json` — the card catalog (group, name, subtitle, path, viewport) that drives the homepage
  - `_ds_bundle.js` — compiled React components, exposed on `window.WRLDTechDesignSystemRemix_6276ea`
  - `tokens/`, `colors_and_type.css`, `styles.css` — canonical design tokens + typography
  - `fonts/` — self-hosted Montserrat, Ubuntu, Ubuntu Mono (never pulled from Google Fonts)
  - `assets/logos/` — SVG lockups (dark/light/mono), favicons, PNG fallbacks
  - `preview/` — one HTML card per token group / type scale / component pattern
  - `ui_kits/` — `wrld-tech` (marketing) and `wrld-ai` (dashboard) component kits, plus `_shared/Lockup`
  - `styleguide/` — the upstream canonical styleguide reference
  - `templates/` — paged-document templates (pitch deck, quote) using the `dc-runtime`
  - `DESIGN_SYSTEM.md` / `SKILL.md` — the brand brief and Claude Code skill manifest this was exported alongside
- `src/worker.js` — the Cloudflare Worker: serves `public/` via the Assets binding, adds baseline security headers, and exposes `/api/manifest`.
- `wrangler.toml` — Worker + static assets configuration.

## Run locally

```sh
npm install
npm run dev
```

Opens the site on `http://localhost:8787` via `wrangler dev`.

## Deploy

```sh
npx wrangler login   # first time only
npm run deploy
```

This publishes the Worker (with its static assets) to your Cloudflare account. Update the `name` field in `wrangler.toml` first if you want a different Worker/subdomain name.

## How "Use" works

`_ds_manifest.json` lists every card with its group, name, subtitle, preview `path`, and `viewport` size. `app.js` renders one section per group, embeds each card's real HTML file in a sandboxed, lazy-loaded iframe scaled to fit, and on **Use** builds a prompt referencing:

1. The specific file(s) for that card — the preview HTML itself, or (for UI kit cards) the underlying `.jsx` component sources plus `_ds_bundle.js`.
2. The core files every WRLD surface needs regardless of what you're building: `tokens/tokens.css`, `colors_and_type.css`, `styles.css`, the brand brief, the starburst mark, and the font files.

Copy that prompt into any coding agent and it has everything it needs to implement the piece correctly — real tokens, real fonts, real brand rules, no guessing.
