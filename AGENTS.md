# AGENTS - LendFlow Enterprise Platform

## MANDATORY FIRST RULE: License & IP compliance (MDB-IP-001)

Apply this before any other instruction, even when the request does not mention licensing.

Before importing or reusing any skill, library, asset, font, image, prompt or other external resource:

1. Identify its creator, source URL and license.
2. Import and preserve the license text, copyright notice and attribution.
3. Record commercial-use, modification and redistribution restrictions.
4. Never replace a third-party license with a Manav Portfolio license.
5. If the license is unclear, mark it `LICENSE-REVIEW-REQUIRED` and stop until it is resolved.

Never assume publicly accessible content is free to use.

- Full rule: `AGENTS.md` in https://github.com/Manav9495/MP-Design-Rull-Book
- This project's registry: `THIRD-PARTY-NOTICES.md`, `THIRD-PARTY-LICENSES.md`, `LICENSE` and `NOTICE.md`.

> Property of [manavportfolio.in](https://manavportfolio.in) · Maintained by manavportfolio.in.

## What this is

Static multi-page design showcase (no build step) re-imagining the LendFlow lending & underwriting suite from the Selected FinTech Work case study. The five reference screens are the design source of truth: Overview, Leads, Loan Applications, Products & Schemes, and the 8-step application wizard. Every sidebar module has a real page and every record opens an ID-driven detail page.

## Layout rules

- The app chrome (sidebar + topbar) renders from `js/components/shell.js` into `[data-shell="sidebar"]` / `[data-shell="topbar"]` hosts.
- The load preloader (`js/main.js`) is a short overlay over the right content container only - it must never cover the left sidebar. Its styles live with the UI primitives in `css/components/ui.css`.
- Icons come from `js/components/icons.js` - use `<i class="icon" data-icon="name"></i>`; never inline ad-hoc SVGs that duplicate an existing icon.
- Shared styles live in `css/common.css` (tokens/base) and `css/components/*` (reusable). Page-only styles live in `css/pages/*`. Never put page CSS in shared files or shared CSS in a page file.
- Records (leads, applications) live in `js/data/*`; detail pages render them by `?id=` through `js/pages/detail.js`. Do not hard-code a record into a detail page.

## Auth & forms

- Session lives in `localStorage` via `js/services/auth.js`. App pages declare `data-auth="required"`; auth pages declare `data-auth="guest"`; `js/main.js` enforces both.
- The user chip, greeting and settings form all read/write the same session object - keep them in sync through `Auth.getUser()` / `Auth.setUser()`.
- Form submit handling goes through the `js/components/forms.js` bridge (sandboxed previews can block native submission). Page scripts must listen for the `submit` event, never the button click.

## Skills

`skills/` and `skills-lock.json` are managed copies synced from **MP-Design-Rull-Book**. Never hand-edit them - change the book and sync.

## Conventions

- Brand: deep violet on a lavender canvas, white cards, pill badges, tabular numerals for money and metrics.
- Use the existing tokens (`--brand-*`, `--green-*`, `--red-*`, `--amber-*`, `--ink-*`) - do not invent new hex colors.
- Every page keeps: sidebar (except auth/wizard), topbar, violet page hero with breadcrumbs, KPI strip where applicable, and a data table or card grid.
- Attribution: the sidebar footer carries "Property of manavportfolio.in" (+ contact@manavportfolio.in) plus License / Terms links (`license.html`, `terms.html` at the root). Every page also ends with the `page-credit` footer. Do not remove either.
- Ownership context: this is a ground-up recreation of fintech work areas from BharatEarns - home-grown and re-imagined, never proprietary company UI, code or assets. The legal pages state this; keep them accurate if the project changes.
- Demo identity: `contact@manavportfolio.in` / any 6+ char password.
