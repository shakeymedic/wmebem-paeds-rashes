# Rashes in the ED: adults and children

An EM Evidence educational aid. Static site, no build step and no third-party scripts.

## Ways to find a rash

- **Start**: red flags to check before naming the rash.
- **Step by step**: click through descriptions with example pictures to reach the most likely diagnoses and the ones not to miss (`js/finder.js`).
- **Browse**: by urgency, by pattern, or by search.
- **Describe and refer**: terms, notifiable diseases and school exclusion.

## Editing content

Each rash is one object in `js/data-emergency.js`, `js/data-urgent.js` or `js/data-common.js`. Every card lists its sources. A card with a `note` field shows a "Check before relying on this page" warning: these are the parts not yet checked against a UK source.

After editing, bump `CACHE` in `sw.js` and `REVIEWED` in `js/app.js`.

## Pictures

- Every card has a photo. A `photoNote` on a card says what its photo shows when that differs from the card title.
- Photos in `images/` are from Wikimedia Commons, plus three from CC BY 4.0 case reports (DRESS, erythroderma, toxic shock); credit and licence are shown under each photo and in the footer. Thirteen were added in December 2026 as screen captures of the Commons 800 px previews, so they are resized, and the guttate psoriasis photo is cropped. CC BY-SA photos stay under that licence.
- Pattern drawings (`js/art.js`) are our own work and show each pattern on lighter and darker skin.
- PCDS and DermNet text and images are their owners' copyright. Content here is written in our own words and links to them; their images are not reused.

## Sources

PCDS, DermNet, NICE (NG240, NG143, NG153, NG141, NG95, CG57 and others), UKHSA, NHS, Resuscitation Council UK. NICE CKS (shingles, chickenpox, scarlet fever, oral herpes simplex) and the BNF and BNFC (ceftriaxone, aciclovir, phenoxymethylpenicillin, flucloxacillin) were read on 23 December 2026. Doses appear only where one of these sources gives them.

## DermNet images

Eight photos (ringworm, non-specific viral rash, molluscum, chickenpox, scalded skin, slapped cheek, guttate psoriasis, bullous pemphigoid) are © DermNet or its contributors and used under its image licence (CC BY-NC-ND 4.0) because this guide is non-commercial. They must stay unchanged with the watermark: do not crop, edit or recompress them, and keep `whole: true` on those cards so the page never crops them. Do not reuse them in anything commercial.
