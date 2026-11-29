# GSC query-to-page ownership (measured)

Date: 29 November 2026
Property: https://turkeyteethfinance.co.uk/
Data: Search Console query + page matrix, 20 Oct – 27 Nov 2026 (all countries, web).
Supersedes the strategic (unmeasured) mapping in `GSC-QUESTION-TO-URL-MAP-2026-11-05.md`.

## What the matrix showed

- Sitemap and indexing are clean: 31 sitemap URLs, 31 indexed; the 2 non-indexed URLs are a noindexed page and a prefilled `/get-a-quote?…` URL (intended).
- Head terms are split across many pages. `turkey teeth finance` received impressions on 8 URLs (`/`, `/all-on-4-finance`, `/before-and-after`, `/contact`, `/dental-finance`, `/dental-implants-finance`, `/finance-calculator`, `/finance-eligibility`, `/finance-faq`); only `/` ranks near page 3 (avg ~31).
- `turkey teeth finance bad credit`: `/finance-eligibility` ranks best (avg ~20, 38 impressions), ahead of `/pay-monthly` (~32) and `/dental-finance` (~51).
- `dental finance calculator`: 27 impressions on `/finance-calculator` at avg ~72; the page title led with the brand, not the query.
- `is turkeyteethfinance.co.uk legit and how does it work?`: 62 impressions on `/` at avg ~1.1 with 0 clicks; the homepage had no visible answer to this question and the dedicated `/is-turkey-teeth-finance-legit` page received none of these impressions.
- `composite bonding turkey payment plan`: 26 impressions served by `/get-a-quote` at avg ~80, not by `/composite-bonding-turkey`.
- Non-finance pages (`/before-and-after`, `/reviews`, `/our-clinic`) picked up finance head-term impressions, partly from the shared finance link block.

## Owners and changes in this branch

| Query family | Owner | Change |
|---|---|---|
| turkey teeth finance / finance turkey teeth | `/` | Unchanged owner. |
| is turkeyteethfinance.co.uk legit? | `/` (answer) → `/is-turkey-teeth-finance-legit` | Visible homepage FAQ with company roles; homepage sitelink grid now links the legit page (replaces Contact, which stays in header and footer). |
| pay monthly / payment plan / instalments | `/pay-monthly` | Unchanged owner. |
| … with bad credit / no credit check | `/finance-eligibility` | Title now targets bad credit; credit section retitled as the direct question with a cautious answer (no approval promise). |
| dental finance calculator | `/finance-calculator` | Title leads with "Dental Finance Calculator". Cluster anchor matches. |
| composite bonding payment plan | `/composite-bonding-turkey` | Title, payment section heading and a new FAQ target the payment-plan question; page added to the finance link block. |
| before-and-after, reviews, clinic intent | their own pages | Removed the finance link block from these three pages so they stop competing for finance head terms. |

## Unchanged

No new URLs, redirects, canonical, robots or sitemap changes. No new figures, rates, approval criteria or clinical claims.

## Re-check

Compare the same matrix for 28 days after deploy. Success = fewer URLs per head term and the owner's average position improving.
