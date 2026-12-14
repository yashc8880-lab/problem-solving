# SkillSwap

SkillSwap is a no-login peer skill exchange demo built with plain HTML, CSS, and JavaScript.

## Run locally

Open `index.html` directly, or run:

```bash
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Demo roll number

`26CS1047`

## Implemented features

- 12 skill offers with search, category, level, mentor, duration filters, and sorting
- 8 demo members with member switching
- 10 starting credits and a complete booking/refund/earning ledger
- Active booking limit, overlap, past-slot, insufficient-credit, taken-slot, and self-booking checks
- Full or 50%-rounded-down cancellation refunds
- Single learner per slot and slot reopening after cancellation
- Session ratings from 1 to 5
- Mentor offer creation and post-start session completion
- LocalStorage persistence and Reset demo control
- Responsive marketplace, wallet, sessions, mentor desk, and contact views

## Tools used

HTML, CSS, JavaScript, local SVG caricatures, and browser localStorage.

## Demo self-check

Use the member switcher to test learner and mentor roles. Wallet entries should reconcile to `10 + sum of ledger entries`. Use Reset demo to restore the starting data.
