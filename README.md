<!-- MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. -->
# LendFlow Enterprise Platform

> **Property of [manavportfolio.in](https://manavportfolio.in)** · Maintained by Manav Tyagi.

Home-grown, re-imagined lending & underwriting suite UI - a design showcase built from the LendFlow screens in the [Selected FinTech Work](https://manavportfolio.in/case-study/selected-fintech-work) case study. Static multi-page HTML/CSS/JS, no build step.

## Getting in

Open `login.html`:

- **Demo workspace:** `blessing@lendflow.in` + any password of 6+ characters
- Or create an account from `signup.html`

The session lives in `localStorage` (`js/services/auth.js`) and guards every app page (`data-auth="required"`). Sign out from the user chip.

## Pages

| Area | File | Covers |
|---|---|---|
| Auth | `login.html` · `signup.html` | Sign in / create account |
| Overview | `index.html` | Portfolio KPIs, cash flow, AUM distribution, underwriting queue |
| Leads | `leads.html` | Intake pipeline, channel velocity, triaging funnel, lead queue |
| Loans | `loan-applications.html` | Underwriting command center |
| Products | `products.html` | Scheme portfolio, limits, co-lending syndication |
| Wizard | `application.html` | 8-step application flow (product → requirements → KYC → address → employment → financials → documents → review & e-sign) |
| Records | `lead-detail.html?id=…` · `application-detail.html?id=…` | ID-driven detail pages from the data layer |
| Underwriting & Risk | `lender-matching.html` · `kyc-verification.html` · `credit-underwriting.html` · `approval-matrix.html` | Matching desk, KYC workbench, underwriting queue, delegated authority |
| Portfolio & Ops | `disbursements.html` · `loan-accounts.html` · `collections-npa.html` · `partner-banks.html` | Payout batches, servicing book, delinquency, co-lending lines |
| Platform | `rule-engine.html` · `reports-analytics.html` · `audit-trail.html` · `settings.html` | Rulecards, reports, immutable log, workspace settings |
| Legal | `license.html` · `terms.html` | Ownership (property of manavportfolio.in) and terms - linked from the sidebar footer |

## Run

Open `login.html` directly in a browser, or serve the folder:

```bash
npx serve .
```

## Structure

```
├── login.html · signup.html · index.html · […all module pages]
├── css/
│   ├── common.css          # tokens, reset, base layout
│   ├── components/         # shell, ui primitives, charts
│   └── pages/              # page-only styles
├── js/
│   ├── services/           # auth (session)
│   ├── data/               # leads, applications records
│   ├── components/         # icons, shell, tabs, forms bridge
│   ├── pages/              # auth, detail, wizard, settings logic
│   └── main.js             # boot: guard, shell, icons, greeting
├── assets/                 # logo, self-hosted Inter
└── skills/                 # managed copies from Manav-Design-Rull-Book
```

## Notes

- `LICENSE` and `NOTICE` at the root carry the ownership statement, permitted use and third-party notices. Ownership: **manavportfolio.in** - contact `contact@manavportfolio.in`. The legal pages (`license.html`, `terms.html`) mirror this.
- Skills in `skills/` are managed copies synced from **Manav-Design-Rull-Book** - never edit them here; edit the book and run `node scripts/sync-skills.mjs --apply`.
- Inter is self-hosted in `assets/fonts/` so the design renders offline and without CDN dependencies.

## Licences

This repository is governed by the licence in the root [`LICENSE`](LICENSE) file
(ManavPortfolio Proprietary). The other licence texts are kept in the [`licences/`](licences)
directory for reference and apply only to the asset types listed for them — they do
not all govern the same files at the same time.

| Licence | Applies to | Text file |
| --- | --- | --- |
| ManavPortfolio Proprietary | UI/UX case studies · Product design concepts · Design systems | [licences/LICENSE-ManavPortfolio-Proprietary.txt](licences/LICENSE-ManavPortfolio-Proprietary.txt) |
| PolyForm Noncommercial | Personal websites · React applications | [licences/LICENSE-PolyForm-Noncommercial-1.0.0.txt](licences/LICENSE-PolyForm-Noncommercial-1.0.0.txt) |
| CC BY-NC 4.0 | AI Agent Skills · Prompt collections | [licences/LICENSE-CC-BY-NC-4.0.txt](licences/LICENSE-CC-BY-NC-4.0.txt) |
| CC BY-NC-ND 4.0 | Original illustrations | [licences/LICENSE-CC-BY-NC-ND-4.0.txt](licences/LICENSE-CC-BY-NC-ND-4.0.txt) |

For licensing or collaboration enquiries, write to
[contact@manavportfolio.in](mailto:contact@manavportfolio.in).
