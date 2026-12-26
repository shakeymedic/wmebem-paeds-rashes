# EM Evidence | Rashes in the ED: clinical and functional review

| Type | Critical | High | Medium | Low | Total |
|---|---:|---:|---:|---:|---:|
| Clinical | 0 | 12 | 16 | 1 | 29 |
| Bug | 0 | 1 | 5 | 0 | 6 |
| Total | 0 | 13 | 21 | 1 | 35 |

26 December 2026 · Local revision `2a2716e` · Adults and children · England for notification and exclusion rules. The first repairs should prevent incomplete emergency results and correct the red-flag, infant and exposure pathways. This is an educational content review, not clinical sign-off.

Severity reflects the consequence if the teaching is followed, not how often an event occurs. High confidence means a local reproduction or a clear comparison with the cited guidance. Where two sources differ, confidence applies to the discrepancy, not to a proposed resolution of the disagreement.

## Local checks

No test files, test runner, package manifest, lock file or build step were present. All nine JavaScript files passed `node --check`. I used a temporary loopback server and isolated Chromium 159 sessions, not the live application.

At 320 × 568 CSS pixels with mobile and touch emulation, the service worker cached 60 resources. With networking switched off after installation, all 47 cards opened, all 46 card photographs decoded and the remaining card used a drawing. I traversed 15 finder question screens and 88 terminal routes, checked the presence of results and resolved all referenced card and pattern IDs. A direct offline reload of the meningococcal card worked. These are high-confidence functional checks, not validation of diagnostic ranking. No executable dose or score calculator was present.

## Reproduced bugs

### B01. A failed data request silently removes every emergency diagnosis

bug | high severity | High confidence | `sw.js:26–32`; `js/app.js:5–9, 81–87`; `index.html:67–71`

After a successful install I made the local server return HTTP 503 only for `js/data-emergency.js`. The worker returned the error response instead of using the cached file. Browse said “34 of 34” instead of 47. Selecting sudden hives with breathing or circulation problems left “Most likely” empty and showed only angioedema under “Do not miss”. A rejected fetch takes the fallback path; an HTTP error does not.

**Suggested fix:** On failed asset responses, use a known-good, version-consistent cached set. Validate all three data parts and all referenced IDs before presenting results. If incomplete, show a prominent failure and retry option rather than a partial shortlist.

### B02. Skip to content sends keyboard users to Start

bug | medium severity | High confidence | `index.html:16, 38`; `js/app.js:319–343`

Focus “Skip to content” and press Enter from Browse or Describe and refer. The fragment becomes `#main`, which the router treats as an unknown page. It renders “Sick first”, replacing the page the reader wanted to reach.

**Suggested fix:** Intercept the skip link, move focus to the existing main landmark and scroll it into view without changing the route. Test from every tab.

### B03. By name retains old filters and hides the exact diagnosis

bug | medium severity | High confidence | `js/app.js:107, 154–159, 334–337`

Start → “See the rashes that need action now” → Start → By name → type “impetigo”. The promised all-card search retains “Act now” and returns three emergency mimics, not Impetigo. Choosing “Any urgency” restores it.

**Suggested fix:** Reset urgency, pattern, age and query on explicit entry through By name. Preserve filters when returning from an opened card.

### B04. Back reopens a dismissed card or loses the reader’s place

bug | medium severity | High confidence | `js/app.js:300–309, 319–342`

Open the last Browse card, close with ×, then press browser Back. The card reopens because closing pushed another list entry. Using Back directly from the card instead rebuilt Browse, moved focus to main and changed scroll position from 12,444 px to 0 in the 320 px test.

**Suggested fix:** Track the originating history entry. Use Back for an in-app dismissal and replace the route for a direct link. Restore the previous list, focused tile and scroll offset without rebuilding it.

### B05. Activation deletes unrelated offline caches

bug | medium severity | High confidence | `sw.js:16–18`

In the isolated local test origin I created `other-test-cache` before first installation. After activation only `ed-rashes-v6` remained. The deletion filter selects every cache except this version, including caches outside this app’s scope on the same origin. No shared production origin is assumed.

**Suggested fix:** Only delete obsolete names belonging to this guide, using a stable app and scope prefix. Retain a regression test with a second cache.

### B06. Larger text pushes Browse cards beyond a narrow screen

bug | medium severity | High confidence | `css/app.css:27, 77–83, 98–106`

At a fixed 320 CSS px viewport, Browse was 320 px wide at a 16 px root font. Simulating a 20 px root made it 360 px wide; 32 px made it 576 px. The first tile extended to the right edge of that wider document. The 17rem minimum column cannot shrink with the available space.

**Suggested fix:** Cap the minimum grid track at 100% of its container, let text wrap and stack or shrink thumbnails when space runs out. Retest Browse and the finder with enlarged fonts.

## Clinical findings

### C01. The first red-flag check misses meningococcal presentations without fever

clinical | high severity | High confidence | `js/finder.js:22–33, 42–43, 50, 82–84`; `js/data-emergency.js:18`

A well-looking afebrile patient with spreading petechiae or haemorrhagic non-blanching lesions over 2 mm can pass the initial screen. The later non-blanching branch mentions size and spread, but the Start list and urgent option qualify the rash by fever or illness. These are independent triggers for strong suspicion.

**Suggested fix:** Repeat the three NICE triggers at entry and in the urgent option: purpura over 2 mm, rapid progression or spread of petechiae/purpura, or a non-blanching petechial/purpuric rash with features of bacterial meningitis. Do not require fever.

**UK evidence:** [NICE NG240, 1.1.9–12](https://www.nice.org.uk/guidance/ng240/chapter/Recommendations).

### C02. The urgent anaphylaxis route requires skin signs and misses airway-only presentations

clinical | high severity | High confidence | `js/finder.js:29, 42–43, 46–59, 166`; `js/data-emergency.js:59, 67–72`

The red-flag route offers “Hives or swelling with breathing or circulation problems”. A sudden hoarse voice or stridor after exposure, without visible swelling, wheals or shock, has no matching anaphylaxis choice. The broader ABC option is behind “No red flags”. The full card itself recognises that skin signs may be absent.

**Suggested fix:** Offer sudden airway, breathing or circulation compromise with or without skin or mucosal signs on the urgent route. Make airway symptoms explicit in the label and search alias.

**UK evidence:** [RCUK 2025, special circumstances: anaphylaxis](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines).

### C03. The over-12 adrenaline dose omits the small or prepubertal child exception

clinical | high severity | High confidence | `js/data-emergency.js:78`

The simplified algorithm and the card both give 500 micrograms IM above age 12. The detailed RCUK guideline qualifies that band: a small or prepubertal child should receive 300 micrograms IM. This is a missing exception, not a concentration or arithmetic error.

**Suggested fix:** Add the exception beside the over-12 dose: 300 micrograms (0.3 mL of 1 mg/mL) IM if small or prepubertal. Keep the concentration and route visible.

**UK evidence:** [RCUK 2025, special circumstances: anaphylaxis](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines), which directs readers to the detailed guidance; [RCUK full anaphylaxis guideline, IM dose table and footnote](https://www.resus.org.uk/sites/default/files/2021-05/Emergency%20Treatment%20of%20Anaphylaxis%20May%202021_0.pdf); [RCUK algorithm](https://www.resus.org.uk/sites/default/files/2021-04/Anaphylaxis%20algorithm%202021.pdf).

### C04. Neonatal ceftriaxone is presented as a dose adjustment alone

clinical | high severity | High confidence | `js/data-emergency.js:32–35`

“Newborn babies have different doses” does not distinguish babies in whom ceftriaxone is contraindicated. Examples include premature newborns up to 41 weeks corrected age and full-term newborns up to 28 days with jaundice or a need for IV calcium, including calcium-containing parenteral nutrition.

**Suggested fix:** Put a neonatal pathway before the standard dose. Flag the MHRA contraindications and calcium incompatibility, and use the neonatal antimicrobial pathway, including cefotaxime where indicated. Do not treat this as a simple dose change.

**UK evidence:** [NICE NG240, 1.7](https://www.nice.org.uk/guidance/ng240/chapter/Recommendations); [NICE NG254, 1.8.3 and 1.8.6–8](https://www.nice.org.uk/guidance/ng254/chapter/Antibiotic-therapy-intravenous-fluid-and-oxygen); [MHRA ceftriaxone safety advice](https://www.gov.uk/drug-safety-update/ceftriaxone-rocephin-incompatible-with-solutions-containing-calcium).

### C05. Empirical infant sepsis treatment lacks the under-three-month addition

clinical | high severity | High confidence | `js/data-emergency.js:32–39`; `js/finder.js:50–51, 57`

The finder also sends undifferentiated septic infants to the meningococcal card. A 6-week-old given the displayed ceftriaxone regimen alone would lack the additional Listeria cover recommended for empirical parenteral treatment. This is not a claim about definitive treatment of proven meningococcal disease.

**Suggested fix:** Separate initial undifferentiated sepsis or meningitis from targeted treatment. For babies under 3 months needing empirical parenteral antibiotics, flag additional Listeria-active treatment and the age-specific pathway.

**UK evidence:** [NICE NG143, 1.5.7](https://www.nice.org.uk/guidance/ng143/chapter/Recommendations); [NICE NG254, 1.8.3 and 1.8.6–8](https://www.nice.org.uk/guidance/ng254/chapter/Antibiotic-therapy-intravenous-fluid-and-oxygen); [NICE NG240, 1.6.6 and 1.7](https://www.nice.org.uk/guidance/ng240/chapter/Recommendations).

### C06. A well-looking febrile young infant can be given “no tests” advice

clinical | high severity | High confidence | `js/data-common.js:49–53, 58–64`; `js/finder.js:31`

The viral exanthem card says no tests are needed in a well child with a clear viral illness, then advises home care. A reader can open this card directly, bypassing the correctly worded Start warning. A temperature of 38°C or above in an infant younger than 3 months is high risk even if the infant looks well.

**Suggested fix:** Exclude febrile infants under 3 months explicitly from this discharge rule. Direct them to paediatric assessment, observation, FBC, blood culture, CRP, urine testing and further age- or presentation-specific investigations.

**UK evidence:** [NICE NG143, 1.2.12 and 1.5.2–7](https://www.nice.org.uk/guidance/ng143/chapter/Recommendations).

### C07. Unexplained childhood petechiae lack an immediate referral trigger

clinical | high severity | High confidence | `js/data-urgent.js:15–31`

The card permits discharge after observation, reassuring tests and senior review. Its explicit paediatric referral triggers depend on abnormalities. NICE calls for immediate specialist assessment for unexplained petechiae or hepatosplenomegaly in children and young people, not just when a film or count is abnormal.

**Suggested fix:** Add immediate paediatric specialist assessment while the cause remains unexplained. Distinguish this from clear mechanical petechiae and from the emergency sepsis pathway. A routine ED senior review alone is not necessarily the required assessment.

**UK evidence:** [NICE NG12, 1.10.1–3](https://www.nice.org.uk/guidance/ng12/chapter/recommendations-organised-by-site-of-cancer).

### C08. Chickenpox exposure advice can exclude immunosuppressed contacts who need assessment

clinical | high severity | High confidence | `js/data-urgent.js:358–360`

The wording limits urgent advice to contacts without previous chickenpox or vaccination. Neither history reliably establishes immunity in an immunosuppressed contact. For an immunocompetent pregnant contact, a single recorded vaccine dose alone is not the two-dose evidence described by UKHSA.

**Suggested fix:** After significant exposure, arrange urgent assessment and VZV IgG testing for immunosuppressed contacts regardless of history. Give the separate pregnancy immunity criteria. Keep the day 7 to day 14 prophylaxis window distinct from the time to seek advice and the neonatal exception.

**UK evidence:** [UKHSA varicella PEP, susceptibility and timing](https://www.gov.uk/government/publications/post-exposure-prophylaxis-for-chickenpox-and-shingles/guidelines-on-post-exposure-prophylaxis-pep-for-varicella-or-shingles-january-2023).

### C09. Rolling alone can take a bruised infant out of the safeguarding prompt

clinical | high severity | High confidence | `js/data-urgent.js:53, 67`; `js/finder.js:89`

“Not yet rolling or crawling” implies that rolling is sufficient. NICE’s definition of independent mobility includes crawling, bottom shuffling, pulling to stand and other specified milestones, not rolling alone. The later instruction uses “moving independently” without defining it.

**Suggested fix:** Use the NICE definition consistently, explicitly noting that rolling alone does not qualify. Keep the local safeguarding escalation and assess both medical explanations and the history.

**UK evidence:** [NICE CG89, 1.1.2 and Terms used: Independently mobile](https://www.nice.org.uk/guidance/cg89/chapter/Recommendations).

### C10. Compression advice allows a pulse check instead of arterial assessment

clinical | high severity | High confidence | `js/data-common.js:463–469`

The card offers foot pulses “or” ankle–brachial pressure index (ABPI) before compression. A palpable pulse alone is not the NICE assessment for someone needing compression hosiery.

**Suggested fix:** Ask for a peripheral arterial assessment including symptoms, examination, pulses and Doppler ABPI before prescribing compression hosiery. In diabetes, a normal or raised ABPI alone does not exclude arterial disease.

**UK evidence:** [NICE CG147, 1.3.1–4](https://www.nice.org.uk/guidance/cg147/chapter/Recommendations).

### C11. Eczema with cellulitis is routed to routine oral treatment and home care

clinical | high severity | High confidence | `js/data-common.js:320–331`; `js/data-urgent.js:319–323`

The eczema card groups cellulitis with infected eczema, suggests an oral antibiotic and defaults to GP follow-up. NG190 specifically redirects cellulitis to NG141. For example, a severely unwell patient or infection near the eye needs a different assessment of route, drug and escalation.

**Suggested fix:** Separate the two pathways. Screen for sepsis, necrotising infection and eczema herpeticum first. For cellulitis use NG141 and the site-specific pathway; avoid a default home disposition for systemic illness.

**UK evidence:** [NICE NG190, 1.1.1, 1.1.15–16](https://www.nice.org.uk/guidance/ng190/chapter/Recommendations); [NICE NG141, 1.1.5–6, referral and tables 1–2](https://www.nice.org.uk/guidance/ng141/chapter/Recommendations).

### C12. The SJS/TEN transfer instruction leaves “extensive” undefined

clinical | high severity | High confidence | `js/data-emergency.js:119–124`

The card records detached or detachable surface area but does not give the escalation threshold. BAD recommends immediate specialist-unit admission for adults with more than 10% epidermal loss. In children, the greater-than-10% criterion includes dusky and necrotic areas, not just detached skin. Waiting for visible loss alone can underestimate paediatric severity.

**Suggested fix:** Give separate adult and paediatric thresholds. Specify an experienced burns centre or ICU for adults, and PICU or a burns centre with on-site PICU for children meeting R23, including those requiring ventilation or with relevant comorbidity.

**UK evidence:** [BAD adult SJS/TEN guideline, table 3 and care setting](https://academic.oup.com/bjd/article/174/6/1194/6617016); [BAD paediatric SJS/TEN guideline, R23](https://academic.oup.com/bjd/article/181/1/37/6747225).

### C13. The sepsis pathway is chosen by age alone

clinical | medium severity | High confidence | `js/data-emergency.js:32`

NG253 and NG254 exclude people who are pregnant or have recently been pregnant. The card gives only the age split, despite including adults and adolescents.

**Suggested fix:** Add a pregnancy and recent pregnancy branch to NG255 before the age split. Retain disease-specific urgent treatment.

**UK evidence:** [NICE NG253 scope](https://www.nice.org.uk/guidance/ng253), [NG254 scope](https://www.nice.org.uk/guidance/ng254) and [NG255](https://www.nice.org.uk/guidance/ng255).

### C14. Flat adult petechiae produce a “most likely” diagnosis of palpable purpura

clinical | medium severity | High confidence | `js/finder.js:87–88`; `js/app.js:81–86`; `js/data-urgent.js:125–132, 140`

The flat and raised choices both return the raised vasculitic presentation. The selected card itself warns against assuming vasculitis with flat spots or easy bruising. The instruction to check a blood count does not correct the result heading.

**Suggested fix:** Give flat petechiae a separate assessment result covering platelets, film, coagulation, medicines and urgent systemic causes. Keep palpable vasculitis on the raised branch.

**UK evidence:** [NICE NG12, 1.10.1–3](https://www.nice.org.uk/guidance/ng12/chapter/recommendations-organised-by-site-of-cancer); [PCDS vasculitis and differential of purpura](https://www.pcds.org.uk/clinical-guidance/vasculitis-and-capillaritis).

### C15. The angioedema card incorrectly attributes blanket ARB avoidance to PCDS

clinical | medium severity | High confidence | `js/data-urgent.js:238`

PCDS says to avoid other ACE inhibitors and notes very rare cross-reaction with angiotensin receptor blockers (ARBs). It does not prohibit all ARBs. NICE explicitly says to consider an ARB in heart failure with reduced ejection fraction after ACE-inhibitor angioedema.

**Suggested fix:** Retain permanent ACE-inhibitor avoidance. Describe the small risk with ARBs and leave future choice to an individual indication and risk review, rather than recording a second class prohibition.

**UK evidence:** [PCDS, ACE inhibitor-induced angioedema](https://www.pcds.org.uk/clinical-guidance/angioedema); [NICE NG106, 1.4.4](https://www.nice.org.uk/guidance/ng106/chapter/Recommendations).

### C16. Cellulitis review is too late for non-response

clinical | medium severity | High confidence | `js/data-urgent.js:319, 323`

The only explicit review interval on the card is after the 5–7 day oral course. A stable but unimproved patient is not told to seek review after 2–3 days. No 48-hour IV review is specified.

**Suggested fix:** Keep the course length separate from reassessment. Advise prompt review for significant or rapid worsening, review if not starting to improve within 2–3 days, and review IV therapy by 48 hours for possible oral switch.

**UK evidence:** [NICE NG141, 1.1.6, 1.1.8–9](https://www.nice.org.uk/guidance/ng141/chapter/Recommendations).

### C17. General penicillin-allergy alternatives are unsafe to extrapolate to facial cellulitis

clinical | medium severity | High confidence | `js/data-urgent.js:319`; `js/data-emergency.js:458`

The card lists clarithromycin or adult doxycycline for allergy, then only co-amoxiclav for infection near the eyes or nose. It gives no applicable site-specific allergy option. The adult NG141 alternative here is clarithromycin with metronidazole, not routine monotherapy.

**Suggested fix:** Separate near-eye and near-nose infection before general allergy options. Link to the seven-day NG141 regimens and specialist advice. In children NG141 adds metronidazole if anaerobes are suspected. Suspected orbital disease needs its emergency pathway.

**UK evidence:** [NICE NG141, tables 1–2, near eyes or nose](https://www.nice.org.uk/guidance/ng141/chapter/Recommendations).

### C18. Bullous impetigo referral is limited to the wrong group

clinical | medium severity | High confidence | `js/data-common.js:288–295`

The disposition highlights widespread disease in a baby. A well 6-month-old with a few bullae can therefore receive an unqualified “Home” instruction. NICE advises considering referral or specialist advice for bullous disease regardless of extent, particularly at age 1 year and under.

**Suggested fix:** Distinguish hospital referral for serious illness or widespread infection in an immunocompromised patient from consideration of advice for bullous, recurrent, systemically unwell or high-risk cases.

**UK evidence:** [NICE NG153, 1.1.15–16](https://www.nice.org.uk/guidance/ng153/chapter/Recommendations).

### C19. Lyme advice misses specialist review for symptomatic under-18s

clinical | medium severity | High confidence | `js/data-common.js:431–437`

The dose bands split at 12, but the referral threshold is different. A 15-year-old with multiple lesions or a single lesion and non-focal symptoms can reach “Home with GP follow-up” without meeting the short symptom list.

**Suggested fix:** Discuss all under-18s with a specialist except those with one erythema migrans lesion and no other symptoms. Qualify home care and flag emergency assessment for suspected CNS infection, uveitis or serious cardiac complications.

**UK evidence:** [NICE NG95, 1.3.1–3](https://www.nice.org.uk/guidance/ng95/chapter/Recommendations).

### C20. Children with limited guttate psoriasis miss specialist referral

clinical | medium severity | High confidence | `js/data-common.js:589–596`

The card recommends GP follow-up and dermatology referral if extensive. For children and young people the referral threshold is presentation with any psoriasis, not extent.

**Suggested fix:** Separate adult and paediatric advice. Refer children and young people at presentation; this does not in itself mean emergency admission.

**UK evidence:** [NICE CG153, 1.2.1.12](https://www.nice.org.uk/guidance/cg153/chapter/Recommendations).

### C21. Psoriatic erythroderma can be deferred to a later appointment

clinical | medium severity | High confidence | `js/data-emergency.js:358–361, 390–392`

The erythroderma card permits discharge with an urgent appointment after discussion. The pustular card says to telephone dermatology. In generalised pustular psoriasis or erythroderma, a call arranging a later review is not the same as same-day specialist assessment and treatment.

**Suggested fix:** State immediate referral for same-day specialist assessment and treatment, with any subsequent outpatient plan agreed after assessment. Keep suspected drug-induced AGEP distinct.

**UK evidence:** [NICE CG153, 1.2.1.11](https://www.nice.org.uk/guidance/cg153/chapter/Recommendations).

### C22. Mpox is incorrectly distinguished by all lesions being at one stage

clinical | medium severity | High confidence | `js/data-urgent.js:351, 427–436`

The chickenpox differential says mpox lesions are all at the same stage. UKHSA explicitly shows that different appearances and stages may coexist, so mixed lesions must not rule out mpox.

**Suggested fix:** Remove the absolute distinction. Use exposure, lesion character, distribution and systemic features; maintain isolation and seek infection advice when suspected.

**UK evidence:** [UKHSA mpox guidance, Images of individual mpox lesions: Notes](https://www.gov.uk/guidance/monkeypox); [UKHSA suspected case definition](https://www.gov.uk/guidance/monkeypox-case-definitions).

### C23. Mpox and genital rashes inherit an STI-specific abuse rule

clinical | medium severity | High confidence | `js/data-urgent.js:406, 441`; `js/data-common.js:507`

CG89 lists specific infections including syphilis, HIV and genital herpes. It does not apply the same automatic under-13 “suspect” criterion to mpox or every genital rash. The copied text also omits the 13–15 exceptions, including clear evidence of consensual peer acquisition.

**Suggested fix:** Keep a safeguarding assessment and local escalation whenever there is concern. Distinguish specific infections, transmission history and age bands; address coercion, power imbalance and exploitation in older adolescents. Do not equate the site of a rash with proof of sexual transmission.

**UK evidence:** [NICE CG89, 1.1.25, 1.1.28 and 1.1.31](https://www.nice.org.uk/guidance/cg89/chapter/Recommendations).

### C24. Adult scalded skin syndrome directs the reader to paediatrics

clinical | medium severity | High confidence | `js/data-emergency.js:205, 214, 223–227`

The card is available for adults and recognises adult risk, but its only antibiotic direction is paediatric/BNFC and its only destination is admission under paediatrics.

**Suggested fix:** Add an adult branch for urgent inpatient assessment, adult antimicrobial guidance and same-day dermatology involvement. Keep the paediatric pathway for children.

**UK evidence:** [PCDS scalded skin syndrome, clinical findings and management](https://www.pcds.org.uk/clinical-guidance/staphylococcal-scalded-skin-syndrome); [BAD, treatment in children and adults](https://www.bad.org.uk/pils/staphylococcal-scalded-skin-syndrome).

### C25. Anaphylaxis advice collapses two tryptase samples into one instruction

clinical | medium severity | High confidence | `js/data-emergency.js:81–83`

“Send a timed mast cell tryptase” can be read as one sample for every age. NICE specifies two acute samples at age 16 and above; under 16, consider them if the suspected trigger is venom, a drug or unknown.

**Suggested fix:** After treatment has started, take the first sample as soon as possible and the second ideally 1–2 hours from symptom onset, no later than 4 hours. Do not delay adrenaline. Mention possible baseline testing at follow-up.

**UK evidence:** [NICE NG258, 1.1.4–6](https://www.nice.org.uk/guidance/ng258/resources/anaphylaxis-assessment-and-referral-after-emergency-treatment-pdf-66144023784133).

### C26. Severe drug reactions lack the allergy referral and rapid re-exposure warning

clinical | medium severity | High confidence | `js/data-emergency.js:102–108, 122–125, 312–314, 323–328`; `js/finder.js:58, 119`

The DRESS card describes a delayed presentation as much later than an ordinary drug rash. NICE gives a usual 2–6 weeks on first exposure but onset within 3 days on re-exposure for DRESS and SJS/TEN. The cards arrange acute dermatology care without the subsequent specialist drug allergy referral.

**Suggested fix:** Do not use the first-exposure window to exclude a rapid repeat reaction. Ask about previous exposure, document the suspected drug and include specialist drug allergy referral in the handover after acute treatment.

**UK evidence:** [NICE CG183, tables 2–3 and 1.4.2](https://www.nice.org.uk/guidance/cg183/chapter/1-Recommendations).

### C27. School exclusion rules are presented as general workplace rules

clinical | medium severity | High confidence | `js/app.js:244–246`; `js/finder.js:251–264`; `js/data-urgent.js:282`

The cited UKHSA table is for early years and education settings, not all workplaces. Its shingles row uses “cannot be covered or have not formed scabs”; the app uses “and”. UKHSA’s separate A–Z and the NHS use the latter, less restrictive wording. A covered but weeping rash produces different answers.

**Suggested fix:** Scope the table to education settings, label the discrepancy and obtain setting-specific advice rather than silently resolving it. Separate workplace and occupational health guidance. Do not change “and” to “or” for all contexts.

**UK evidence:** [UKHSA exclusion table, 17 December 2026](https://www.gov.uk/government/publications/health-protection-in-schools-and-other-childcare-facilities/public-health-exclusion-periods-in-children-and-young-peoples-settings); [UKHSA A–Z, shingles](https://www.gov.uk/government/publications/health-protection-in-schools-and-other-childcare-facilities/a-to-z-of-infectious-diseases-in-children-and-young-peoples-settings); [NHS shingles](https://www.nhs.uk/conditions/shingles/).

### C28. The England notification summary omits two diseases and the reporting deadlines

clinical | medium severity | High confidence | `js/app.js:254–255`; `js/data-emergency.js:424`; `js/data-urgent.js:361`

The reference list omits chickenpox and neonatal herpes even though both individual cards correctly flag notification. “Tell the local health protection team” does not distinguish the urgent telephone call from the online report required for all cases.

**Suggested fix:** Add both routine notifications. Specify reporting on suspicion online within 3 days for all cases, plus telephone contact within 24 hours for urgent cases. Preserve immediate clinical calls where indicated.

**UK evidence:** [UKHSA notification rules](https://www.gov.uk/guidance/notifiable-diseases-and-how-to-report-them).

### C29. A care-home scabies outbreak is presented as requiring an HPT report

clinical | low severity | High confidence | `js/data-common.js:363`

The card directs readers to tell the health protection team about every care-home outbreak. UKHSA says scabies is not notifiable and does not require routine reporting of single cases or outbreaks in these settings. This does not remove local infection control duties.

**Suggested fix:** Retain local infection prevention escalation. For care homes distinguish seeking HPT support for management difficulties from mandatory notification. Do not extend this rule to acute wards or school clusters.

**UK evidence:** [UKHSA scabies in long-term care and closed settings, role of the HPT](https://www.gov.uk/government/publications/scabies-management-advice-for-health-professionals/ukhsa-guidance-on-the-management-of-scabies-cases-and-outbreaks-in-long-term-care-facilities-and-other-closed-settings).

## Dose, score and threshold cross-checks

These checks distinguish verified values from missing qualifications. They are not additional findings or prescribing instructions.

- **Anaphylaxis, high confidence:** The printed IM concentration, four dose-to-volume conversions, 5-minute repeat, two-dose refractory trigger, adult 500–1,000 mL and child 10 mL/kg crystalloid boluses and SpO₂ below 94% as a breathing sign match the [RCUK algorithm](https://www.resus.org.uk/sites/default/files/2021-04/Anaphylaxis%20algorithm%202021.pdf). See C03 for the full-guideline exception. The under-16 admission statement matches [NG258, 1.1.11](https://www.nice.org.uk/guidance/ng258/resources/anaphylaxis-assessment-and-referral-after-emergency-treatment-pdf-66144023784133). For discharge, “where indicated” is less useful than the [NG258, 1.1.15 requirement for two in-date injectors unless the causative drug is easily avoided](https://www.nice.org.uk/guidance/NG258/chapter/discharge-from-ae-or-inpatient-care).
- **Meningococcal disease, partial confidence:** [NICE NG240, 1.7–1.8](https://www.nice.org.uk/guidance/ng240/chapter/Recommendations) supports urgent IV ceftriaxone and the over-3-month dexamethasone indication for strongly suspected bacterial meningitis. [NHS Fife’s hospital pathway](https://www.rightdecisions.scot.nhs.uk/antimicrobial-prescribing-nhs-fife/hospital-guidance/central-nervous-system/meningitis-meningoencephalitis-and-meningococcal-sepsis/) corroborates 2 g IV 12-hourly. The [UKHSA single-dose table](https://www.gov.uk/guidance/outbreak-of-invasive-meningococcal-disease-south-east-england) is not evidence for repeated inpatient doses. I did not substitute the generic sepsis dose for an indication-specific regimen.
- **SCORTEN, high confidence:** The listed variables and three printed cut-offs match the [BAD adult SJS/TEN guideline, table 3 and care setting](https://academic.oup.com/bjd/article/174/6/1194/6617016). The card is an outline, not enough to calculate the score. One point each: age over 40, malignancy, heart rate over 120/min, epidermal detachment over 10% at admission, urea over 10 mmol/L, glucose over 14 mmol/L and bicarbonate below 20 mmol/L. Calculate within 24 hours in adults. The under-10%, 10–30% and over-30% classification bands match [PCDS severe reactions](https://www.pcds.org.uk/clinical-guidance/adverse-cutaneous-drug-reactions-severe).
- **Antibacterials, high confidence:** Oral and IV flucloxacillin amounts, frequencies and maxima for cellulitis match [NICE NG141, tables 1–2](https://www.nice.org.uk/guidance/ng141/chapter/Recommendations). The peroxide, fusidic acid and flucloxacillin concentrations or doses and courses for impetigo match [NICE NG153, tables 1–2](https://www.nice.org.uk/guidance/ng153/chapter/Recommendations). The scarlet fever penicillin V age bands and ten-day regimen match [Scarlet fever, CKS text via Pharmacy Magazine](https://www.pharmacymagazine.co.uk/cks-topic/scarlet-fever); the allergy alternatives and durations match the [UKHSA outbreak guideline, antibiotic table](https://assets.publishing.service.gov.uk/media/6426e4f1fbe620000c17da7e/guidelines-for-public-health-management-scarlet-fever-outbreaks-january-2023_.pdf). For uncomplicated erythema migrans, the age-12 split, doxycycline and amoxicillin doses and 21-day courses match [NICE NG95, tables 1–2](https://www.nice.org.uk/guidance/ng95/chapter/Recommendations).
- **Aciclovir, mixed confidence:** High for the adult shingles 800 mg five times daily for 7 days and the 72-hour and selected one-week windows ([NHS antimicrobial summary, varicella and zoster](https://www.centraleast.icb.nhs.uk/wp-content/uploads/2026/09/Summary-of-antimicrobial-prescribing-guidance-managing-common-infections_March-2026.pdf); [Shingles, CKS text via Pharmacy Magazine](https://www.pharmacymagazine.co.uk/cks-topic/shingles)). For chickenpox, the 24-hour window and regimen match the management section of [Chickenpox, CKS text via Pharmacy Magazine](https://www.pharmacymagazine.co.uk/cks-topic/chickenpox), but it says 13 years or older whereas its summary says 14. Confidence in the exact lower age is limited; verify before changing it. The [UK aciclovir leaflet, children with herpes simplex](https://www.medicines.org.uk/emc/files/pil.76.pdf) supports 100/200 mg five times daily and at least five days, but does not establish the BNFC lower age limit. [Oral herpes, CKS text via Pharmacy Magazine](https://www.pharmacymagazine.co.uk/cks-topic/herpes-simplex-oral) supports the indications and minimum course.
- **Other treatments, high confidence in the cited comparisons:** The adult off-label fourfold antihistamine ceiling matches [PCDS acute urticaria](https://www.pcds.org.uk/clinical-guidance/urticaria-acute-and-intermittant-urticaria); the over-one-year insect-bite advice matches [NICE NG182, 1.1](https://www.nice.org.uk/guidance/ng182/chapter/Recommendations). Permethrin 5% repeated after 7 days matches [PCDS scabies](https://www.pcds.org.uk/clinical-guidance/scabies). The one-month hydrocortisone threshold, 1% once daily for up to 7 days, imidazole advice and seven-day antibacterial courses for persistent infected nappy rash match [Nappy rash, CKS text via Pharmacy Magazine](https://www.pharmacymagazine.co.uk/cks-topic/nappy-rash). Chlorphenamine from age 1 for chickenpox itch matches [Chickenpox, CKS text via Pharmacy Magazine](https://www.pharmacymagazine.co.uk/cks-topic/chickenpox), which also cautions against routine use in pregnancy and breastfeeding.
- **Other thresholds, high confidence:** Fever at 38°C under 3 months and Kawasaki assessment at 5 days match [NICE NG143, 1.2.12–14](https://www.nice.org.uk/guidance/ng143/chapter/Recommendations). Six months of frequent urine screening in childhood IgA vasculitis is supported by the [UK Kidney Association, 3.1–3.2](https://guidelines.ukkidney.org/wp-content/uploads/2026/06/R2vFINAL_IgA-vasculitis-initial-management220523.pdf); it specifies BP at diagnosis and if nephritis is present. The first 20 weeks for parvovirus risk and routine 12- and 18-month MMRV schedule match [UKHSA parvovirus B19](https://www.gov.uk/guidance/parvovirus-b19) and [UKHSA MMRV](https://www.gov.uk/government/publications/mmrv-programme-information-for-healthcare-practitioners/mmrv-vaccination-information-for-healthcare-professionals). I compared all 13 exclusion rows with the [UKHSA exclusion table, 17 December 2026](https://www.gov.uk/government/publications/health-protection-in-schools-and-other-childcare-facilities/public-health-exclusion-periods-in-children-and-young-peoples-settings); see C27 for the shingles wording.

## Areas not checked or not fully verified

- **Formulary access:** The direct [BNF](https://bnf.nice.org.uk/drugs/ceftriaxone/), [BNFC](https://bnfc.nice.org.uk/drugs/ceftriaxone/) and [NICE CKS](https://cks.nice.org.uk/topics/shingles/) pages returned UK access notices. Public UK guidance, product information and republished CKS text were used where available. I could not independently verify the complete current BNFC inpatient ceftriaxone age/weight bands, divided-dose rule, 4 g once-daily alternative or the exact lower infant age for oral HSV dosing. The chickenpox age discrepancy remains unresolved.
- **Clinical coverage:** All 47 cards, the finder, red flags and reference text were reviewed, but not every statement could be verified against a current national source. Gaps include exact local observation and admission criteria, detailed investigation panels, neonatal and toxic shock protocols, rare-rash time courses, epidemiological estimates, morphology conventions and the probability ordering of every differential. I did not validate the clinical photographs or drawings against original case records. No local trust policies, restricted TOXBASE material or patient records were used.
- **Technical coverage:** No physical Android handset, TalkBack or other screen reader, iOS, installed home-screen launch, embedded production viewer, live host, production headers, extended cache eviction or real version-to-version upgrade was tested. Larger text was simulated by changing the root font size in the test page only. No production service was contacted and no app code was changed.
