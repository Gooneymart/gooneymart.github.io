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

This repository includes a ready-to-use GitHub Actions workflow at **`.github/workflows/deploy.yml`**.

1. Push the repository to GitHub (on `main` or `master`).
2. Open **Settings → Pages → Build and deployment**.
3. Set **Source** to **GitHub Actions**.
4. Push a commit (or manually trigger **Actions → Deploy Vite site to GitHub Pages → Run workflow**).

### How it works

- Uses **Node.js 22** and installs from `bun.lock` via **Bun** (`oven-sh/setup-bun@v2` + `bun install --frozen-lockfile`), falling back to `npm ci` (if `package-lock.json` is added) or `npm install --legacy-peer-deps`.
- Runs `npm run lint` (`tsc --noEmit`) before building.
- Reads the target Pages path from `actions/configure-pages@v5` and passes it as `VITE_BASE` into `vite.config.ts`, so both root sites (`https://gooneymart.github.io/` / custom domain) and project subpaths (`https://<user>.github.io/<repo>/`) work automatically.
- All images (including `logo.png` and the four `.jpg` visuals) use ES module imports so Vite bundles them cleanly with the active `base` path.

---

## Licensing & Scope Notice

- **Website Source**: SPDX license header `Apache-2.0` (`src/App.tsx`).
- **Upstream `gooney-r0` Tooling**: Licensed under **MPL-2.0**. Bespoke adapters, NDA fixtures, and client SLAs are governed by individual Statements of Work (SOWs).
- **Engineering Scope Notice**: Generated drivers, audits, and co-simulation harnesses described on this site are intended for bring-up, verification, and engineering prototyping—not safety-certified production deployments or tapeout sign-off.
- **Branding**: `src/assets/images/logo.png` and corporate names (**Gooneymart Silicon Sdn. Bhd.**, **天翁硅坊**) remain the property of Gooneymart Silicon Sdn. Bhd. (1708274-M).
