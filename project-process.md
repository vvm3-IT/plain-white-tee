# Quiet Reps — project process

One record for the T-shirt project. Brand decisions from Brand Studio live in SPEC.md and are reused here, not repeated. Labels: **Observed** = seen on a real page on the stated date. **Hypothesis / Assumption** = not checked with real customers.

## 1. Research

**Idea:** Quiet Reps: one plain white tee for people who train consistently, with a calm "show up and put in the work" message. Product, $28 fictional demo price and demo bag are unchanged from Brand Studio.

### Site comparison (three relevant sites)

All three checked **Nov 9, 2026**.

| Site | Observation | What it suggests → my decision | Look & brand character | Reasons to trust or act | Type |
| --- | --- | --- | --- | --- | --- |
| [Ten Thousand — Shirts](https://www.tenthousand.cc/collections/shirts) | Shirts are named by job (Foundation, Distance, Rep). Copy is about discipline and athletes who don't cut corners. Prices hidden until products load. | Disciplined, low-noise training brands exist; quiet ≠ unknown. → Name one clear use for my tee and show the price immediately. | Filter-heavy grid, plain product shots. Hero reading: effort, standards. | Free returns/exchanges, Quality Guarantee page, rewards club. Free-shipping threshold stated two different ways ($150 vs $100) — a trust gap. | Direct competitor |
| [Gymshark — Men's bodybuilding tees](https://www.gymshark.com/collections/bodybuilding-t-shirts/mens) | Intro says the brand was "born in the weight room." Many fits (oversized, muscle fit, pump cover). Stacked offers: email 15%, student 12%, referral $10. "Last Chance" and "Back in Stock" menus. | Bodybuilders are already served loudly, with many choices and many discounts. → Quiet Reps should not compete on volume or deals; keep one shirt and one plain price. | White theme, black logo, rotating promo bar. Hero + Everyperson (Discord, loyalty community). | Free shipping over $75, many payment options, a creator collab. Urgency labels — I can't tell whether "Last Chance" is a real limit. | Direct competitor |
| [YoungLA — Fitness for Him](https://www.youngla.com/collections/fitness) | Numbered styles with big names ("SuperVillain Compression Tees"), tee at $38 sale price, "Best Seller" tag, pop-culture collabs, "immortal club." A sitewide banner claims "Over 142,639+ Reviews," collected by a third-party review app (Loox); no per-product ratings show on the tee grid. | The bodybuilding tee space leans on hype, identity and social proof. → My contrast is calm and specific. A sitewide total covers every product, so it says nothing about any one tee's fit or quality. I can't copy or invent review counts; I rely on honest product facts and would only show real reviews of the Quiet Reps tee. | Product-photo grid, many variants. Outlaw/Ruler reading: bold, exclusive club. | Large sitewide review count — I did not check whether the reviews are authentic or how many are about tees, free US shipping over $100, app, rewards. A "sale" price alone does not prove scarcity. | Direct competitor |

**Evidence limit:** three pages on one evening show how competitors present themselves; they do not prove what gym-goers want or that a quiet brand will sell.

### Positioning (two options)

| Option | Who it serves | Why they would choose it |
| --- | --- | --- |
| A — Quiet dedication | An experienced lifter who trains most days and doesn't want a loud, logo-heavy shirt | A calm shirt that matches how they already train: show up, do the work, no hype |
| B — A steady start | A beginner building the gym habit who finds big gym brands intimidating | An encouraging, low-pressure reminder to keep showing up, without the "jacked" image |

### Persona hypotheses (two)

| Field | Persona 1 — experienced lifter | Persona 2 — gym beginner |
| --- | --- | --- |
| Situation | Heading to the gym before work, 5+ days a week | A few weeks into going to the gym; still unsure of routines |
| Goal | Let consistent effort speak; plain gear that holds up | Motivation to keep showing up |
| Uncertainty | Fit for a muscular build; whether it's "just another gym tee" | Feeling out of place in gym-brand culture; wasting money |
| Evidence | My own picture of bodybuilding (Brand Studio, Nov 3) + competitor pages above | AI-proposed in Brand Studio; I added "motivation" |
| Assumption | That some lifters prefer quiet over hype — **not checked with any lifter** | That beginners feel intimidated by loud brands — **not checked** |

### Primary audience

**Choice: Persona 1 / Option A (experienced lifter).** For a lifter who trains consistently, Quiet Reps offers one plain white tee that matches quiet dedication. We emphasize a calm voice and a clear single price instead of hype, discounts and urgency. We still need to check whether lifters actually want a quiet shirt, and whether fit guidance for a muscular build matters most. Persona 2 stays as the check: the same page should not feel cold to a beginner.

### Look, brand character and honest persuasion (reused from SPEC.md)

- **Look:** postmodernist layered shirt treatment (Weingart reference), soft sage and lavender, Georgia headings — a calm contrast to the black/white, promo-banner competitors.
- **Character:** Hero, voice = calm, determined, encouraging. Example line: "Show up. Put in the reps."
- **Reciprocity:** free pre-session ritual (pause, name one reason to show up) — useful before any purchase. Usefulness is a hypothesis.
- **Commitment & consistency:** optional training intention ("Stay consistent") that never adds anything to the bag.
- **What I won't do:** no invented reviews or review counts, no "Last Chance" or countdowns without a real limit, no unsupported fabric/fit claims, no stacked fake discounts.

### Peer feedback (in class)

- Reviewer: [Seaf Elsayed / seafelsayed]
- Observation they questioned: Row 3 it was the claim/observation I made about YoungLA. Seaf asked what the review count actually shows.
- Their explanation of my audience back to me: They said that the persona I used matched with my website, and it brought everything together for the idea I have for my T-shirt website.
- Issue: [#1 Peer review: YoungLA observation]( https://github.com/vvm3-IT/plain-white-tee/issues/1 )
- My decision: Accept— I agreed with my partner and understood what they said about my white t-shirt site. The count is sitewide and from a review app, so it does not prove anything about one tee.
- Change: Revised row 3 to say where the count comes from and what it can't show (commit: `Revise YoungLA observation (#1)`).
- Verification: Re-checked the YoungLA Fitness page on Nov 9; asked Seaf in issue #1 to re-read row 3.

### Open questions

- Is the beginner (Persona 2) actually the bigger gap, since Gymshark and YoungLA already target bodybuilders heavily?
- Would a fit guide for muscular builds be the first Plan feature?
- Confirm the visual notes by opening each site myself.

## 2. Plan

**Goal:** An experienced lifter can check fit for a muscular build, choose a size, see one plain total, and finish a simulated order, with no hype, discounts or pressure.

**Prototype I'm building on:** [is117-brand-studio](https://github.com/vvm3-IT/is117-brand-studio) (BRAND-001, merged in [PR #2](https://github.com/vvm3-IT/is117-brand-studio/pull/2)). It already has the storefront, size selector S–XL, temporary demo bag, live style guide and logo. Brand decisions are in its [SPEC.md](https://github.com/vvm3-IT/is117-brand-studio/blob/main/SPEC.md); I reuse them here instead of repeating them.

### Brand brief (carried forward)

- **Audience / need:** Experienced lifter (Persona 1) who wants a plain shirt and worries about fit across the chest and shoulders. Beginner (Persona 2) is the check: the page shouldn't feel cold or exclusive.
- **Promise:** "A quiet reminder to show up and put in the work."
- **Archetype and voice:** Hero; calm, determined, encouraging. Hero line held steady in A and B: "Show up. Put in the reps." / "A quiet reminder to show up and put in the work." / action "Choose your size."
- **Logo and style guide:** [wordmark.svg](https://github.com/vvm3-IT/is117-brand-studio/blob/main/public/assets/wordmark.svg) · [styleguide.html](https://github.com/vvm3-IT/is117-brand-studio/blob/main/public/styleguide.html). Georgia headings, system sans body, warm paper, sage and lavender.
- **Visual source:** Wolfgang Weingart, *The Swiss Poster 1900–1984*, 1983 ([LACMA](https://collections.lacma.org/object/207620)) → layered paper fields behind the shirt, used in **both** versions. Modernist option (Müller-Brockmann, Musica Viva) was the rejected alternative.

| Principle | Actual page element | Why it helps the lifter | Limit |
| --- | --- | --- | --- |
| Reciprocity | Free pre-session ritual: pause, name one reason to show up | Useful before training whether or not they buy | Usefulness is a hypothesis; no effect on orders measured |
| Commitment & consistency | Optional intention chooser ("Stay consistent") | Connects the shirt to a goal they chose themselves | Never adds to the bag or blocks checkout; no effect measured |

**Not doing:** invented reviews or counts, "Last Chance"/countdowns, stacked discounts, unsupported fabric or fit claims.

### Two approaches (same shirt, price, hero copy and checkout)

| | A — Shop first | B — Fit first |
| --- | --- | --- |
| First thing shown | Hero, then $28 price, size selector and "Check fit" link together | Hero, then a short "Fit for a trained build" note with the measurement table, then the same selector |
| Order | Buy controls → fit guide (expandable) → ritual → order summary → checkout | Fit note → buy controls → ritual → order summary → checkout |
| Why try it | A returning lifter who knows their size wants to act fast | Fit was the uncertainty in Research; a lifter who's been burned by tight shoulders may want it answered first |
| What changes | Information order only. Both use the layered visual, same copy, data and code. |
| How I'll compare | Give a peer the same task ("buy two M shirts") in both; note where they hesitate and whether they find fit info without help. |

Because only order changes, a preference can be linked to order, not visuals. That's still one peer, not customer research.

### User stories, features and checks (shared by A and B)

| ID | User story | Essential feature | Observable check |
| --- | --- | --- | --- |
| S1 | As a lifter with a big chest and shoulders, I want measurements next to sizes so I can pick one that won't be tight. | F1: Measurement table (chest, length, shoulder per S–XL) beside a required size selector | Open the fit info, close it; the selected size is still selected. Table shows 4 sizes × 3 measurements, labeled "classroom estimates." |
| S2 | As a lifter who dislikes promo noise, I want one plain total so I know what I'm paying. | F2: Quantity 1–5 and an order summary using the server's $28 price | Size M, quantity 2 → summary shows "M × 2 = $56," shipping and tax "$0 (demo)." Change quantity to 1 → total updates to "$28." No discount codes or banners appear. |
| S3 | As a shopper, I want checkout to stop me if I forgot something so I don't submit a wrong order. | F3: Validation for size, quantity and email | No size → message "Choose a size" and no order is saved. Bad email (`abc`) → error. Quantity 6 → rejected. |
| S4 | As a shopper, I want a clear confirmation so I know the simulated order went through. | F4: Simulated checkout saves to **SQLite** and returns a reference (e.g. `QR-…`) | Valid order shows "Demo order — no payment taken" and a reference. Stop the server, restart, reload: the reference still appears in Demo order history. |
| S5 | As a lifter, I want the training intention to stay optional so I'm not pushed. | F5: Intention chooser separate from the bag | Pick "Stay consistent": message changes, bag count stays the same, checkout still works without choosing one. |

**Priority:** F1–F4 essential; F5 already exists and just needs to keep passing.

### Simulated checkout and SQLite backend

- **Code:** Reuse the course [Campus Cotton SQLite starter](https://kaw393939.github.io/is117-demo-days/examples/submissions/run-examples.html) (`server.mjs` with `node:sqlite`, Node 24+), merged into my brand-studio `server.mjs`. I'll record what I changed.
- **Tables:** `products(slug, price)` seeded with `quiet-reps-tee, 2800` (cents); `orders(id, reference, size, quantity, total_cents, version, created_at)`.
- **Routes:** `POST /api/orders` validates size ∈ S/M/L/XL, quantity 1–5, email format; computes total from the **server** price (never trusts the browser total); returns the reference. `GET /api/orders` lists recent references for Demo order history.
- **Data rules:** Synthetic email only; it is validated but **not stored**. No payment fields. `version` records A or B.
- **States:** missing input → error, nothing saved; saving → button disabled; success → reference shown; save failure → error shown, no fake success.
- **Run check:** `node server.mjs` → page says it's using SQLite → order saved → restart → same reference found. A public GitHub Pages preview alone does not count as SQLite.

### Deferred

Real payments, accounts, discount codes, multiple colors/products, reviews (until real ones exist), shipping calculation, deployment of the SQLite server.

### Limits

Measurements and $28 price are classroom assumptions. Shirt image is a concept, not stock. Whether lifters want fit-first or shop-first is unknown until peer testing.

### Peer feedback (in class)

- Reviewer: Seaf Elsayed / seafelsayed
- Story they explained back and how they'd check it: S2. A lifter who finds promos distracting wants to see exactly what the order costs. Seaf would select M, quantity 2, and check the summary shows "M × 2 = $56," shipping and tax "$0 (demo)," and no discount fields or promo banners.
- Useful suggestion: Add a step that changes quantity from 2 to 1 and checks the total updates to $28.
- Issue: [#2 Peer review: S2 plain total check](https://github.com/vvm3-IT/plain-white-tee/issues/2)
- My decision: Accept. The old check only proved the total was right once. Changing the quantity proves the summary recalculates when the shopper changes their mind, which a plain, trustworthy total needs.
- Change: Added the quantity-change step to the S2 observable check (commit: `Add quantity-change step to S2 check (#2)`).
- Verification: Re-read the S2 row after the change; it now covers both totals ($56 and $28). Asked Seaf in issue #2 to re-read the updated S2 check.

### AI assistance

AI (Claude) drafted this Plan from my Research and Brand Studio work. Varnit helped shape the plan, reviewed each choice (approaches, user stories, checks and SQLite plan), and accepted them.

## 3. Build A/B

[Build A/B](./build-ab) links to both deployed versions, repository setup, browser checks and demo receipts, and the provisional launch choice with peer review status.

## 4. Improve

[Improve](./improve) links to both storefront versions, the repository, and the Review 4 peer feedback request and revision status.
