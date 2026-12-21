<!-- MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. -->
# LendFlow Enterprise Platform


> **Owned by [Manav Portfolio](https://manavportfolio.in)** — published under the
> manavportfolio.in domain. Personal project by manavportfolio.in. Educational and
> inspirational viewing is welcome; any other use requires prior written
> permission — contact [contact@manavportfolio.in](mailto:contact@manavportfolio.in) first.

> **Property of [manavportfolio.in](https://manavportfolio.in)** · Maintained by manavportfolio.in.

Home-grown, re-imagined lending & underwriting suite UI - a design showcase built from the LendFlow screens in the [Selected FinTech Work](https://manavportfolio.in/case-study/selected-fintech-work) case study. Static multi-page HTML/CSS/JS, no build step.

## Getting in

Open `login.html`:

- **Demo workspace:** `[EMAIL_ADDRESS]` + any password of 6+ characters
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
└── skills/                 # managed copies from MP-Design-Rull-Book
```

## Notes

- `LICENSE` and `NOTICE` at the root carry the ownership statement, permitted use and third-party notices. Ownership: **manavportfolio.in** - contact `contact@manavportfolio.in`. The legal pages (`license.html`, `terms.html`) mirror this.
- Skills in `skills/` are managed copies synced from **MP-Design-Rull-Book** - never edit them here; edit the book and run `node scripts/sync-skills.mjs --apply`.
- Inter is self-hosted in `assets/fonts/` so the design renders offline and without CDN dependencies.

## Licences

This repository is **mixed-license and source-available** - it is not open source.
The root [`LICENSE`](LICENSE) is the primary project licence (ManavPortfolio Proprietary); other Manav
Portfolio licences apply only to the content types described below, and
third-party material always keeps its original licence.

| Licence | How it applies to this project | Details |
| --- | --- | --- |
| ManavPortfolio Proprietary | This concept — its screens, flows, branding and copy — is Manav Portfolio property, published as an imaginary concept based on professional experience. Educational and inspirational viewing is welcome; any other use requires prior written permission. | [licensing-proprietary](https://manavportfolio.in/licensing-proprietary.html) |
| PolyForm Noncommercial | Reference only — would apply if this concept is released as a personal website or React application. | [licensing-polyform](https://manavportfolio.in/licensing-polyform.html) |
| CC BY-NC 4.0 | Applies to Manav Tyagi's original skill instructions and prompt collections; imported third-party skills keep their own licences (see THIRD-PARTY-NOTICES.md). | [licensing-cc-by-nc](https://manavportfolio.in/licensing-cc-by-nc.html) |
| CC BY-NC-ND 4.0 | Reference only — applies to original illustrations if any are added to this repository. | [licensing-cc-by-nc-nd](https://manavportfolio.in/licensing-cc-by-nc-nd.html) |

- Imported skills, libraries, fonts, icons and images keep their upstream licences
  and attribution - see [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).
- Skills are synced from the central
  [Manav Design Rule Book](https://github.com/Manav9495/MP-Design-Rull-Book);
  see [`RULE-BOOK.md`](RULE-BOOK.md).

For licensing or collaboration enquiries, write to
[contact@manavportfolio.in](mailto:contact@manavportfolio.in).

