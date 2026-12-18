---
name: cloudflare-pages-astro
description: >-
  Deploy and troubleshoot static Astro sites on Cloudflare Pages (*.pages.dev)
  via Wrangler CLI or Git integration, avoiding Workers-vs-Pages mismatches.
  Use when deploying, configuring wrangler.jsonc, or debugging Cloudflare build
  or deploy errors.
---

# Deploy Static Astro Sites to Cloudflare Pages

## Pre-Deploy Checklist
1. Verify all downloadable static assets live under `public/` (e.g., `public/resume/`), and remove any placeholder `README.md` files from `public/` before publishing so they are not served publicly.
2. Ensure `astro.config.mjs` configures `output: 'static'` and sets `site` dynamically (`SITE_URL || CF_PAGES_URL || <production-url>`). When using `// @ts-check` without `@types/node`, read env via `(/** @type {{ process?: { env?: Record<string, string | undefined> } }} */ (globalThis)).process?.env ?? {}` instead of bare `process.env`.
3. Verify `.gitignore` excludes `node_modules/`, `dist/`, `.astro/`, `.wrangler/`, and `.env*`.
4. Run type-check and build locally (set `ASTRO_TELEMETRY_DISABLED=1` in sandboxed Windows environments to avoid `EPERM` telemetry directory errors):
   ```powershell
   $env:ASTRO_TELEMETRY_DISABLED='1'; npm run check; npm run build
   ```

## Configuration (`wrangler.jsonc` for Pages vs. Workers)
- **Cloudflare Pages (`*.pages.dev`)**: Use `"pages_build_output_dir": "./dist"`. Do **not** use `"assets": { "directory": "./dist" }`, which is Workers syntax and triggers a Wrangler Pages config warning.
  ```jsonc
  {
    "name": "vijaythedev",
    "compatibility_date": "2026-12-16",
    "pages_build_output_dir": "./dist"
  }
  ```
- **Cloudflare Workers with Static Assets (`*.workers.dev`)**: Only use `"assets": { "directory": "./dist" }` when intentionally deploying as a Worker via `npx wrangler deploy`.

## Deployment Paths

### Option A — Wrangler CLI (Direct Upload to `*.pages.dev`)
1. Run `npm run build`.
2. Deploy with `npx wrangler pages deploy` (or `npx wrangler pages deploy dist --project-name <name>` on first setup before `wrangler.jsonc` exists).
3. Note the two URLs returned:
   - `https://<8-hex-id>.<project>.pages.dev` is a permanent snapshot URL for that specific upload.
   - `https://<project>.pages.dev` is the clean production URL for the `main` branch.

### Option B — Cloudflare Dashboard (Git Auto-Deploy)
1. In **Workers & Pages → Create**, select the **Pages** flow (*"Looking to deploy Pages? Get started"*), not the default Workers flow.
2. Configure:
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Deploy command**: *(leave blank — Pages publishes `dist` automatically)*
   - **Environment variable**: `NODE_VERSION` = `22` (or `24`; Astro 7+ requires Node `>= 22.23.4`).

## Common Failure Diagnosis
- **`Missing entry-point to Worker script or to assets directory`**: The project was created as a Workers project running `npx wrangler deploy` without `assets.directory`. Switch to a Pages project or pass `--assets=./dist`.
- **`wrangler.jsonc ... missing the "pages_build_output_dir" field`**: Replace `"assets"` with `"pages_build_output_dir": "./dist"` in `wrangler.jsonc`.
- **Canonical / OG URL mismatch**: Update the fallback `site` in `astro.config.mjs` (or set `SITE_URL` in Cloudflare build environment variables) to match the live `*.pages.dev` or custom domain.
