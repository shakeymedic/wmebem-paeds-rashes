# EM Evidence | Rashes in the ED: fixes from the review

26 December 2026. Works through `docs/perplexity-review-astra.md` (35 findings). There is no `perplexity-security-*.md` file in `docs/`, so no security findings were worked on.

| Result | Findings | Count |
|---|---|---:|
| Fixed | B01 to B06 | 6 |
| Not real | None | 0 |
| Needs owner decision | C01 to C29 | 29 |

- **Nothing is committed, pushed or deployed.**
- **No clinical content was changed:** no dose, threshold, triage rule or guideline wording. The "last reviewed" date is unchanged for the same reason.
- **Database security rules:** this project has none, so nothing needs publishing separately.

## Fixed

All six bugs were reproduced on the original code before being changed. Confidence that each was real and is now fixed: high, within the limits listed under "Not tested".

| ID | Severity | What was wrong, and the fix | Files changed |
|---|---|---|---|
| B01 | High | If the server returned an error for one data file, every emergency diagnosis vanished ("34 of 34" shown, anaphylaxis missing). The offline cache now supplies its saved copy. If there is no saved copy, the guide shows a warning and a "Try again" button instead of a partial list. | `sw.js`, `js/app.js` |
| B02 | Medium | "Skip to content" sent keyboard users to Start. It now moves focus to the current page and does not change it. | `js/app.js` |
| B03 | Medium | By name kept old filters, so "impetigo" did not find Impetigo. Choosing By name now clears the filters and search. They are kept when a card is closed. | `js/app.js` |
| B04 | Medium | Browser Back reopened a closed card, or lost the reader's place. Closing a card now goes back to the list already in the history, with the same scroll position and focus. A card opened from a direct link closes to Start. | `js/app.js` |
| B05 | Medium | Updating the guide deleted every other offline cache on the same site. It now removes only its own old versions (names starting `ed-rashes-`). | `sw.js` |
| B06 | Medium | Larger text pushed cards off a 320 px screen. Cards now fit, and the picture moves above the words when space runs out. At normal text size, card and picture positions measured the same as before at 320, 375, 600 and 1,000 px. | `css/app.css` |

The cache version in `sw.js` went from v6 to v7, as the README asks when files change.

New user-facing text for the owner to check (B01 warning): "This guide did not load completely. Part of the guide is missing, so no rashes are shown. Check your connection and try again. Do not wait for this guide if the patient is unwell: get senior help now."

## Tests added

The project had no tests. I added one file, `tests/regression.test.mjs`. It installs nothing, uses a temporary local server and needs Node 22 or later and Chrome:

```
node --test tests/regression.test.mjs
```

| ID | Tests |
|---|---|
| B01 | Saved copy used after a server error; warning and retry for each of five missing files; uncached files still return their error |
| B02 | Skip link on all four sections |
| B03 | Filters cleared by By name, kept after closing a card |
| B04 | Browser Back, close button, Escape, links between cards, direct link, page reload |
| B05 | Unrelated cache kept, old version removed |
| B06 | Five screens at four text sizes, 320 px wide |
| General | All 47 cards, patterns and finder references resolve |

`netlify.toml` publishes the whole repository, so this test file and `docs/` would be publicly readable once deployed. Neither contains secrets.

## Final results

| Check | Result |
|---|---|
| Tests on the original code | 15 failed, 3 passed (the 3 are safeguards for behaviour that already worked) |
| Tests on the final code | 18 passed, 0 failed |
| Build | Not applicable: the project has no build step, package file or lock file |

## Needs owner decision

All 29 clinical findings are real in the sense that the app says what the report quotes. I did not change them because each alters clinical content.

"Guidance checked" means I read the relevant passage on 26 December 2026 and it supports the finding. Confidence is high unless the row says otherwise. This is not clinical sign-off.

### High severity

| ID | Decision needed | Where | Guidance checked |
|---|---|---|---|
| C01 | Add the NICE non-blanching triggers to the first red-flag list without requiring fever or illness | `js/finder.js` | Yes, NG240 1.1.9 |
| C02 | Let the urgent route reach anaphylaxis without hives or swelling | `js/finder.js` | Yes, RCUK 2025: "with or without skin and mucosal changes" |
| C03 | Add the exception to the over-12 adrenaline dose: 300 micrograms if small or prepubertal | `js/data-emergency.js` | Yes, RCUK 2021 full guideline |
| C04 | State when ceftriaxone must not be used in newborn babies, not only that doses differ | `js/data-emergency.js` | Yes, MHRA and NG254 1.8.6 |
| C05 | Add Listeria cover for babies under 3 months with undifferentiated sepsis. The finder's separate baby route lowers the risk but does not remove it | `js/data-emergency.js`, `js/finder.js` | Yes, NG143 and NG254 1.8.7 |
| C06 | Exclude febrile babies under 3 months from "No tests are needed" on the viral rash card | `js/data-common.js` | Yes, NG143 1.5.2 to 1.5.3 |
| C07 | Add immediate specialist assessment for unexplained petechiae in children | `js/data-urgent.js` | Yes, NG12 1.10.2 |
| C08 | Stop using chickenpox history to reassure immunosuppressed contacts; add the pregnancy criteria | `js/data-urgent.js` | Yes, UKHSA post-exposure guidance |
| C09 | Replace "not yet rolling or crawling" with the NICE definition of independently mobile | `js/data-urgent.js` | Yes, CG89: rolling is not on the list |
| C10 | Change foot pulses "or" ankle-brachial index to a full arterial assessment before compression | `js/data-common.js` | Yes, CG147 1.3.1 to 1.3.4 |
| C11 | Separate cellulitis from infected eczema | `js/data-common.js` | Yes, NG190 1.1.1 |
| C12 | Define "extensive" skin loss in SJS/TEN: over 10%, with a separate rule for children | `js/data-emergency.js` | Yes, from the BAD treatment summary and search extracts of both guidelines. The journal pages blocked direct access |

### Medium and low severity

| ID | Decision needed | Where | Guidance checked |
|---|---|---|---|
| C13 | Add the pregnancy and recent pregnancy sepsis guideline (NG255) | `js/data-emergency.js` | Yes |
| C14 | Give adults with flat petechiae their own result instead of "Palpable purpura" | `js/finder.js` | Contradiction confirmed within the app. Outside sources not checked |
| C15 | Correct the ARB advice credited to PCDS | `js/data-urgent.js` | Yes. PCDS says ARBs cross-react "very rarely"; NG106 1.4.4 says consider an ARB |
| C16 | Add review at 2 to 3 days, and IV review by 48 hours, for cellulitis | `js/data-urgent.js` | Yes, NG141 1.1.6 to 1.1.9 |
| C17 | Add the penicillin-allergy option for infection near the eyes or nose | `js/data-urgent.js`, `js/data-emergency.js` | Yes, NG141 tables |
| C18 | Add advice or referral for bullous impetigo, especially at 1 year and under | `js/data-common.js` | Yes, NG153 1.1.16 |
| C19 | Add specialist discussion for most under-18s with Lyme disease | `js/data-common.js` | Yes, NG95 1.3.2 |
| C20 | Refer all children with psoriasis, not only extensive disease | `js/data-common.js` | Yes, CG153 1.2.1.12 |
| C21 | State same-day specialist assessment for psoriatic erythroderma and pustular psoriasis | `js/data-emergency.js` | Yes, CG153 1.2.1.11 |
| C22 | Remove "lesions all at the same stage" for mpox | `js/data-urgent.js` | Yes, UKHSA mpox guidance |
| C23 | Separate mpox and genital rashes from the CG89 rule for named infections | `js/data-urgent.js`, `js/data-common.js` | Yes, CG89 1.1.25 to 1.1.31. Mpox is not listed |
| C24 | Add an adult pathway for scalded skin syndrome | `js/data-emergency.js` | Partly. PCDS confirms adults can be affected; adult treatment not checked. Medium confidence |
| C25 | Specify two timed tryptase samples, with the separate under-16 rule | `js/data-emergency.js` | Yes, NG258 1.1.4 to 1.1.5 |
| C26 | Add rapid onset on re-exposure and specialist drug allergy referral | `js/data-emergency.js`, `js/finder.js` | Yes, CG183 table 3 and 1.4.2 |
| C27 | Limit the exclusion table to education settings and settle the shingles wording | `js/app.js`, `js/finder.js`, `js/data-urgent.js` | Yes, UKHSA pages disagree: "or" in the table, "and" in the A to Z. The A to Z also mentions work, so that part of the finding is weaker. Medium confidence |
| C28 | Add chickenpox and neonatal herpes to the notifiable list, with the 24-hour and 3-day deadlines | `js/app.js` | Yes, UKHSA list |
| C29 | Remove the instruction to tell health protection about every care-home scabies outbreak | `js/data-common.js` | Yes, UKHSA care-home guidance. Applies to care homes, not wards |

Suggested order: C03, C04 and C05 (treatment), then C01, C02 and C06 (missed serious illness), then the other high findings.

## Not tested

- Real phones, screen readers, Safari, Firefox and the installed home-screen app.
- The guide inside the emevidence.org viewer, including browser Back there.
- The live site, and a real update from the published version to this one.
- Larger text was simulated by changing the page's root font size, as in the review.
