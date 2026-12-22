# Gooneymart Silicon Sdn. Bhd. (1708274-M) · 天翁硅坊

Corporate website for **Gooneymart Silicon Sdn. Bhd. (`1708274-M`)**, also branded as **天翁硅坊**, based in Kota Kinabalu, Sabah, Malaysia.

This repository builds a static bilingual (**English / 中文**) site presenting our verifiable RISC-V processor IP, hardware-software co-design stacks, and fixed-scope **RISC-V & Linux Bring-Up Contract Services** built on **Gooney RingZero (`gooney-r0`)**.

- **GitHub:** https://github.com/gooneymart
- **Inquiries:** gooneymart@gmail.com

---

## Site Contents

- **IP & Architecture** — Overview and interactive subsystem topology for the **Albatross Xzxt** (RV64 + Xzxt) architecture at TRL-4, kept clearly separated from client deliverables.
- **Software Stacks** — Side-by-side comparison of Community and Enterprise tracks for:
  - **`gooney-emu`**: Architectural emulator and scoped RTL co-simulation harness.
  - **`gooney-ringzero` (`gooney-r0`)**: Rust/Linux/Veryl co-design stack (`r0-kernel`, `r0-driver-gen`, `r0-sim`, `r0-core`), with upstream tooling licensed under **MPL-2.0**.
- **Contract Services (Built on `gooney-r0`)**:
  - **Kernel & DKMS Bring-Up Audit** (1–2 week fixed sprint · `r0-kernel`)
  - **Register-Map Driver Scaffolding** (2–3 week milestone engagement · `r0-driver-gen`)
  - **Verilator ↔ Driver Co-Sim Wiring** (2–4 week integration · `r0-sim` & `r0-core`)
- **IP Hygiene & Scope Notice** — Spec-first workflow (register maps, interrupt notes, and DMA layouts without raw HDL dumps), clean licensing boundary, and clear separation from internal R&D (*Albatross Xzxt* and *Deomedea*).
- **Verification & TRL-6 Engagement Model** — Honest TRL-4 lab verification scope alongside the target TRL-6 stack evaluation model.
- **Roadmap, News & Scope Inquiry** — Filterable milestones and dispatches, plus a validated inquiry form that generates a pre-filled `mailto:gooneymart@gmail.com` email for static hosting.

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8** (static build output to `dist/`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **lucide-react** icons

No backend server, database, or runtime API keys are required.

---

## Local Development

```bash
npm install
npm run dev
```

The dev server starts on port `3000`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run lint` | Run TypeScript type-checking (`tsc --noEmit`) |
| `npm run build` | Build the static production bundle into `dist/` |
| `npm run preview` | Preview the built `dist/` bundle locally |
| `npm run clean` | Remove `dist/` build artifacts |

---

## Deploying to GitHub Pages

### 1. User / Organization Site or Custom Domain

If deploying to `https://gooneymart.github.io/` or a custom domain, the root path (`/`) works directly with the current Vite configuration.

### 2. Project Subpath (`https://<user>.github.io/<repo>/`)

If deploying under a repository subpath:

1. Set `base: '/<repo-name>/'` in `vite.config.ts`.
2. Note that `src/components/HeroSection.tsx`, `AlbatrossSection.tsx`, and `ServicesSlaSection.tsx` reference `.jpg` images via root-relative `/src/assets/images/...` paths (whereas `logo.png` already uses an ES module import). Convert those `.jpg` paths to ES module imports so Vite rewrites them cleanly for the subpath.

### 3. GitHub Actions Workflow Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

Then enable **Settings → Pages → Build and deployment → Source: GitHub Actions** in your repository.

---

## Licensing & Scope Notice

- **Website Source**: SPDX license header `Apache-2.0` (`src/App.tsx`).
- **Upstream `gooney-r0` Tooling**: Licensed under **MPL-2.0**. Bespoke adapters, NDA fixtures, and client SLAs are governed by individual Statements of Work (SOWs).
- **Engineering Scope Notice**: Generated drivers, audits, and co-simulation harnesses described on this site are intended for bring-up, verification, and engineering prototyping—not safety-certified production deployments or tapeout sign-off.
- **Branding**: `src/assets/images/logo.png` and corporate names (**Gooneymart Silicon Sdn. Bhd.**, **天翁硅坊**) remain the property of Gooneymart Silicon Sdn. Bhd. (1708274-M).
