# Build A/B — Quiet Reps

[Shop first (A)](./shop/?layout=a) · [Fit first (B)](./shop/?layout=b) · [Repository](https://github.com/vvm3-IT/plain-white-tee) · [Project process and plan](./project-process)

## What changed

Both layouts use one storefront, the same $28 classroom demo price, the same size table and checkout, and the same Quiet Reps wordmark and shirt illustration from [Brand Studio](https://github.com/vvm3-IT/is117-brand-studio). A puts the buy controls first and starts with fit details collapsed. B moves the same fit details above the controls and starts with them open. Both carry forward the optional training intention and free pre-session ritual.

The Part 2 plan proposed SQLite. For this GitHub Pages build, the browser calculates totals from the shared price and uses localStorage to keep demo orders available after a reload in the same browser profile. The fake email is validated and discarded. There is no payment step. Measurements are classroom estimates.

## Setup

Clone `https://github.com/vvm3-IT/plain-white-tee.git`, enter the repository, run `npm install` and `npm run docs:dev` with Node 22, then open the URL printed by VitePress. This page links to both layouts. The shared storefront source is in [public/shop](https://github.com/vvm3-IT/plain-white-tee/tree/main/public/shop). The [Pages workflow](https://github.com/vvm3-IT/plain-white-tee/blob/main/.github/workflows/deploy.yml) runs `npm run docs:build` and publishes the VitePress output on pushes to main.

## Browser checks on GitHub Pages

AI-assisted browser run on Dec 3, 2026. Both variants were checked in the same browser.

| Plan check | A · Shop first | B · Fit first |
| --- | --- | --- |
| S1 · Fit and size | Fit closed by default. Check fit opened the four-size table. Closing it kept M selected. | Fit table open by default. Closing it kept M selected. |
| S2 · Totals | M × 2 = $56. Changing quantity to 1 updated the total to $28. Shipping and tax displayed $0 (demo). | Same totals and $0 demo shipping and tax. |
| S3 · Invalid entries | Missing size, quantity 6, and email `abc` each produced an error. History count stayed the same. | Same three errors. History count stayed the same. |
| S4 · Demo order | Fake email `lifter@example.com`, M × 2. Confirmation showed $56 and the reference below. After reload, history showed both. | Same inputs and reload result, with its own reference. |
| S5 · Optional intention | “Stay consistent” changed the reminder. Total stayed $28. Cleared the intention and completed checkout. | Same reminder and total behavior. Checkout worked with the intention cleared. |

| Layout | Reference copied from confirmation and found after reload | Total |
| --- | --- | --- |
| A | `QR-279C4408-72B9-4F4E-A3F1-C3F426E2287F` | $56 |
| B | `QR-CBA8C84A-9283-459B-8730-E0A551D08F1B` | $56 |

## Peer review and launch choice

**Provisional launch choice: B, fit first.** The plan identified chest and shoulder fit as the main uncertainty for the intended shopper. B makes those measurements available before the shopper chooses a size. A is the faster route for someone who already knows their size.

**Classmate walkthrough pending.** Seaf Elsayed was asked on Dec 3 in [issue #3](https://github.com/vvm3-IT/plain-white-tee/issues/3) to place the same order in both layouts without coaching. Hesitation in A, hesitation in B, and reviewer preference are pending. Revisit the launch choice after the walkthrough.

Accepted Seaf’s quantity-change check from [issue #2](https://github.com/vvm3-IT/plain-white-tee/issues/2) because a recalculation after changing the quantity is part of showing an accurate total. The [checkout implementation](https://github.com/vvm3-IT/plain-white-tee/commit/6d143d8e5a3944a5b2c59a6a62f0b966f8e24192) references #2. Issue #3 asks for a reviewer retry of $56 → $28 after the walkthrough. Reviewer confirmation is pending.

## Contribution and AI assistance

Varnit’s earlier work supplied the brand direction, audience choice and A/B plan, including the accepted revision to the total check. Codex built and published the shared storefront and ran the browser checks recorded here. The launch choice above is Codex’s provisional recommendation and is awaiting Varnit’s decision after peer feedback.
