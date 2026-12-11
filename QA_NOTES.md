# Kill My Idea — live QA

**Environment:** [Vercel production](https://supabase-build-day.vercel.app/), 2026-12-11 UTC, Chrome 156 on Linux, desktop and Chrome responsive mode at 375 × 754 CSS px. No login. The site served a redesigned build to fresh tabs partway through the run. The three submissions and the two-tab Realtime check ran on the original home tabs; the mobile layout findings below were rechecked on freshly loaded pages of the redesigned build. A new submission from the redesigned home was not tested.

## What passed

Each submission returned the matching idea, a score out of 100, the correct **DEAD** status for a score below 70, and three named, scored VC roasts. Each appeared exactly once in the Graveyard of a second home tab opened before the submissions, without refreshing that tab. Each **Share verdict** button copied a link that opened the matching verdict and roasts in a fresh tab.

| Pitch | Width | Result |
| --- | --- | --- |
| Luxury moonlight subscriptions for houseplants | Desktop | [18/100 — DEAD](https://supabase-build-day.vercel.app/v/945a9f93-834c-40a7-b28d-9e792c21e011) |
| Backflow testing workflow for plumbing contractors | 375 px, rapid double-click | [34/100 — DEAD](https://supabase-build-day.vercel.app/v/a0464fb5-2540-43e0-999e-f20b5b005874); one feed entry |
| ColdChainProof temperature monitoring for pharmacies | 375 px, over-limit paste | [57/100 — DEAD](https://supabase-build-day.vercel.app/v/8f2b3fe6-5f7a-4780-81ec-554332aebff0); first 280 characters saved |

- Empty input kept **Pitch it** disabled. Pasting 309 characters capped the textarea at `280/280`; the share page confirmed only those 280 characters were saved. This tested the public form, not the database constraint directly.
- All three share URLs returned HTTP 200. For Twitterbot and Facebook crawler user agents, the HTML `<head>` contained verdict-specific `og:title`, `og:description`, `twitter:title`, `twitter:description`, and `twitter:card=summary`. No share image was configured; `/api/og` returned the expected 404 while PR #1 is pending.
- None of the three new pitches reached 70. The existing [81/100 survivor](https://supabase-build-day.vercel.app/v/007e3162-e8ad-4c23-b25e-c9e613eb5f05) displayed the green **FUNDED** treatment and three roasts at 375 px. New `SURVIVED` verdict creation was not verified.

## Bugs

### 1. Mobile Leaderboard scores are clipped — Medium

1. Open the [live home page](https://supabase-build-day.vercel.app/) in a fresh tab.
2. Set the viewport to 375 px wide and scroll to **Leaderboard**.
3. Look at both ranking cards, especially with the ColdChainProof verdict present in **Rare Survivors**.

**Expected:** Both cards fit in the viewport; long ideas truncate within their row and the scores remain visible.

**Actual:** Both cards extend beyond the right edge. On the redesigned build with the QA verdict present, the cards measured roughly 2,386 CSS px wide at a 375 px viewport. Long titles are cut off and the scores are not visible. Scores are visible at desktop width.

### 2. A long unbroken word clips the idea on the verdict card — Medium

1. Open the [ColdChainProof share page](https://supabase-build-day.vercel.app/v/8f2b3fe6-5f7a-4780-81ec-554332aebff0) at 375 px.
2. Inspect the quoted idea directly below the **DEAD** tombstone. The pitch contains `ColdChainProofPharmacyRefrigeratorTemperatureMonitoringAuditExportEdition`.

**Expected:** The entire stored idea wraps within the verdict card, including the long identifier.

**Actual:** The card clips both sides of several lines, including ordinary words outside the identifier. The score and roasts still render. Also observed on the submission result before the redesign; the direct link reproduces it on the redesigned build without creating a new verdict.

### 3. DEAD ideas are listed as Rare Survivors — Medium

1. Open the [live home page](https://supabase-build-day.vercel.app/) in a fresh desktop tab and find **Leaderboard → Rare Survivors**.
2. Find ColdChainProof at **57** and open it; the verdict is **DEAD**.

**Expected:** The **Rare Survivors** section lists only verdicts scored 70 or above, even if there are fewer than five.

**Actual:** The list shows scores of 57, 44 and 37 in green alongside the actual survivors. The 57-point entry's share page marks it **DEAD**.

### 4. Generated roast mistakes monthly revenue for annual revenue — Low

1. Open the [34/100 backflow-testing verdict](https://supabase-build-day.vercel.app/v/a0464fb5-2540-43e0-999e-f20b5b005874).
2. Compare “Twelve contractors pay $300/month” in the pitch with the Tier-1 Partner roast.

**Expected:** Twelve customers at $300/month is $3,600 monthly recurring revenue ($43,200 annualized), not $3,600 annual recurring revenue.

**Actual:** The roast says, “Twelve customers at $300 a month is $3,600 ARR,” and uses that number to dismiss the market. The stored verdict always shows the mistake; a new AI-generated verdict may differ.

## Screenshots

| Desktop Leaderboard — DEAD idea shown as a survivor | 375 px Leaderboard — scores beyond the right edge |
| --- | --- |
| ![Desktop Leaderboard shows the 57-point ColdChainProof verdict under Rare Survivors](https://app.devin.ai/attachments/7fe62ae0-abd3-4b97-b3f1-f8b159651a6d/ss_b2402f9f.png) | ![375 px Leaderboard cuts off both cards and their score columns](https://app.devin.ai/attachments/b937ce3a-d04c-4404-8871-3d12240548c4/ss_83f0fe74.png) |
| **375 px inline verdict — clipped pitch text** | **375 px shared verdict — same clipping on the redesigned build** |
| ![Inline verdict clips the ColdChainProof pitch](https://app.devin.ai/attachments/32ce96d2-22c9-47a1-a601-81776510eaaa/ss_bd10cf75.png) | ![Shared verdict clips the same ColdChainProof pitch](https://app.devin.ai/attachments/2d53d3d0-49d4-403f-9b0c-8aa5309f79c2/ss_2d964d99.png) |
| **Desktop clipboard link — matching verdict** | **Independent observer tab — three QA verdicts with no reload** |
| ![Desktop shared moonlight verdict shows DEAD and 18 out of 100](https://app.devin.ai/attachments/c8021870-33fb-4312-8055-e3f04ea76491/ss_94eb9ea1.png) | ![The three QA verdicts appear in the Graveyard of the observer tab](https://app.devin.ai/attachments/c45d583f-9c42-45b2-8396-31c58a04b7bd/ss_4334af70.png) |
