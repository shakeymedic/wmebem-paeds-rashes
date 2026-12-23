/* EM Evidence: Rashes in the ED. Content part 2: rashes that need a same-day senior or specialist decision. */
window.RASH_DATA = window.RASH_DATA || [];
window.RASH_DATA.push(
  {
    id: 'petechiae-well-child',
    name: 'Petechiae in a well child',
    aka: 'ITP, leukaemia, viral and mechanical causes',
    level: 'urgent',
    ages: ['child'],
    patterns: ['nonblanch'],
    image: 'images/petechiae-leg.jpg',
    credit: 'James Heilman, MD, CC BY-SA 4.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Petechia_lower_leg.jpg',
    photoNote: 'petechiae on an adult leg, caused by immune thrombocytopenia',
    oneLine: 'Most well children with a few petechiae have no serious infection, but sepsis, leukaemia and inflicted injury must be excluded.',
    recognise: [
      'First decide whether the child is unwell or has any NICE meningococcal red flag (see Meningococcal disease). If so, treat as sepsis.',
      'Mechanical: petechiae only above the nipple line after hard coughing or vomiting, or under a tourniquet or tight clothing.',
      'Immune thrombocytopenia (ITP): a well child with sudden bruising and petechiae, sometimes nosebleeds or mouth blisters, often after a viral illness. Platelets are low; the rest of the blood count and film are normal.',
      'Leukaemia or marrow failure: pallor, tiredness, bone pain, limp, enlarged lymph nodes, liver or spleen, weight loss, repeated infections.',
      'Inflicted injury: see the bruising card. Petechiae and bruises in a baby who is not yet mobile always need a safeguarding assessment.'
    ],
    darkSkin: 'Check the conjunctivae, palate, palms and soles. Ask the parents where they have seen marks.',
    actions: [
      'Full observations, including blood pressure. Draw around or photograph the lesions and note the time.',
      'Unless the cause is clearly mechanical in a completely well child, take a full blood count and film, CRP and clotting, with a blood culture if there is fever. Follow your department pathway for non-blanching rash in children.',
      'Observe for several hours with repeat observations and a rash check, then senior review before discharge. Spread, or any deterioration, means treat as meningococcal disease.',
      'Low platelets alone in a well child: discuss with paediatrics. Most children with ITP need no treatment, and the decision rests on bleeding, not on the count. Advise no NSAIDs, no intramuscular injections and no contact sport.',
      'Abnormal white cells, anaemia or blasts on the film: same-day paediatric referral.'
    ],
    disposition: 'Discharge only a well child with normal observations, a rash that has not progressed and reassuring bloods, after senior review and with clear written advice to return.',
    advice: ['With low platelets: come back at once after a head injury, or with a headache, vomiting or drowsiness.'],
    sources: [
      { label: 'NICE NG240: Meningitis and meningococcal disease', url: 'https://www.nice.org.uk/guidance/ng240/chapter/Recommendations' },
      { label: 'Royal Children\'s Hospital Melbourne: Petechiae and purpura', url: 'https://www.rch.org.au/clinicalguide/guideline_index/Petechiae_and_purpura/' },
      { label: 'Royal Children\'s Hospital Melbourne: Immune thrombocytopenia', url: 'https://www.rch.org.au/clinicalguide/guideline_index/Immune_thrombocytopenic_purpura/' }
    ],
    note: 'The Royal Children\'s Hospital guidelines are Australian. No current UK national pathway for the well child with petechiae was found, so the observation step reflects common UK practice and your local pathway takes priority.'
  },
  {
    id: 'bruising-safeguarding',
    name: 'Bruising or marks that do not fit the story',
    aka: 'Inflicted injury; safeguarding',
    level: 'urgent',
    ages: ['child', 'adult'],
    patterns: ['nonblanch'],
    image: 'images/bruise-thigh.jpg',
    credit: 'Justin thomas kuz, CC0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Bruise-leg.jpg',
    photoNote: 'an ordinary bruise on a thigh; a photo cannot show whether a bruise was inflicted',
    oneLine: 'Skin is the organ most often injured in physical abuse. The pattern, the site and the child\'s mobility tell you most.',
    recognise: [
      'Any bruise in a baby who is not yet rolling or crawling.',
      'Bruises away from bony prominences: ears, cheeks, neck, trunk, buttocks, upper arms, inner thighs, genitals. Bruises in clusters, or carrying the imprint of a hand, belt, cord or other object.',
      'Petechiae on the face or neck or in the eyes without a medical cause. Human bite marks. Grip marks on the upper arms. Marks from ties at the wrists or ankles.',
      'Burns in the shape of an object, cigarette burns (deep, circular, about 8 to 10 mm), and scalds with a sharp tide line and no splash marks.',
      'A story that changes, does not fit the child\'s development, or a delay in seeking help. Adults: think of domestic abuse and of abuse of older or dependent people.',
      'Cuts, scratches or picked skin from self-harm. NICE CG89 says to consider maltreatment when a child or young person self-harms. Arrange a psychosocial assessment under your local pathway.'
    ],
    darkSkin: 'Bruises are harder to see on dark skin. Feel for swelling and tenderness, and use good light.',
    mimics: ['Congenital dermal melanocytosis (blue-grey patches present from birth, often on the lower back and buttocks, unchanged over days)', 'ITP, leukaemia, clotting disorders', 'IgA vasculitis', 'Impetigo mistaken for cigarette burns', 'Cultural practices such as coining and cupping', 'Plant sap burns (phytophotodermatitis)'],
    actions: [
      'Examine the whole child, undressed in stages. Record every mark on a body map with its size, colour and site. Do not try to age bruises by colour.',
      'Follow your trust safeguarding procedure. Discuss with a senior ED doctor and the paediatric team on the day.',
      'Blood count, film and clotting where bruising is unexplained. The paediatric team decides on further tests such as a skeletal survey.',
      'Write down the explanation given, word for word, and who gave it. Arrange medical photography where available.',
      'Any bruise in a baby who is not yet moving independently: same-day senior paediatric assessment and a referral to children\'s social care under your local protocol, whatever the explanation. Do not discharge from the ED before that plan is made.',
      'Tell the named safeguarding nurse or doctor. Refer to children\'s social care, and call the police if anyone is in immediate danger. Ask whether the child has a child protection plan and whether other children live at home.',
      'Adults: see the patient alone, ask about domestic abuse, and follow your adult safeguarding and domestic abuse procedures. Ask about children in the household. Petechiae or bruising of the face or neck should prompt a question about strangulation.'
    ],
    disposition: 'Do not discharge a child in whom you suspect inflicted injury without a paediatric and safeguarding plan.',
    sources: [
      { label: 'RCPCH Child Protection Evidence: Bruising', url: 'https://www.rcpch.ac.uk/resources/child-protection-evidence-bruising' },
      { label: 'PCDS: Child abuse and domestic violence, cutaneous features', url: 'https://www.pcds.org.uk/clinical-guidance/child-abuse-and-domestic-violence-cutaneous-features' },
      { label: 'Royal Children\'s Hospital Melbourne: Petechiae and purpura', url: 'https://www.rch.org.au/clinicalguide/guideline_index/Petechiae_and_purpura/' },
      { label: 'NICE CG89: Child maltreatment, when to suspect maltreatment in under 18s', url: 'https://www.nice.org.uk/guidance/cg89/chapter/Recommendations' },
      { label: 'NICE NG76: Child abuse and neglect', url: 'https://www.nice.org.uk/guidance/ng76/chapter/Recommendations' }
    ],
    note: 'The RCPCH page is linked for further reading and was not read line by line for this card. The list of signs comes from the PCDS chapter and general safeguarding teaching.'
  },
  {
    id: 'iga-vasculitis',
    name: 'IgA vasculitis',
    aka: 'Henoch-Schönlein purpura, HSP',
    level: 'urgent',
    ages: ['child', 'adult'],
    patterns: ['nonblanch'],
    image: 'images/hsp.jpg',
    credit: 'RedenimCrafts, CC BY 4.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Henoch-Sch%C3%B6nlein_purpura.jpg',
    oneLine: 'A well child with raised purpura on the buttocks and legs, with joint or tummy pain. Check urine and blood pressure.',
    recognise: [
      'About 90% of cases are in children under 10. Adults get it less often but with more kidney disease.',
      'Symmetrical raised (palpable) purpura over the buttocks and the backs of the legs, sometimes the arms. It can begin as wheals or blotches.',
      'Joint pain or swelling, mostly knees and ankles. Colicky abdominal pain. Swelling of the scalp, hands, feet or scrotum.',
      'The child is well and the platelet count is normal.'
    ],
    darkSkin: 'Purpura looks dark brown, purple or black. Feel for the raised lesions.',
    mimics: ['Meningococcal sepsis (unwell child)', 'ITP and leukaemia (flat petechiae, abnormal blood count)', 'Inflicted injury', 'Acute haemorrhagic oedema of infancy'],
    actions: [
      'Urine dipstick for blood and protein, and blood pressure, in every patient.',
      'If the diagnosis is not clear-cut or the child is unwell: full blood count, clotting, urea and electrolytes, CRP.',
      'Severe abdominal pain, vomiting or blood in the stool: assess for intussusception with ultrasound and a surgical opinion.',
      'Scrotal pain or swelling needs assessment to exclude testicular torsion.',
      'Simple analgesia. Discuss with paediatrics if there is hypertension, heavy proteinuria, visible haematuria, abnormal kidney function or severe pain. Steroids are a specialist decision and do not prevent kidney disease.'
    ],
    disposition: 'Most go home. Urine and blood pressure must be checked regularly afterwards, because kidney involvement can appear late. Local UK schedules usually run for at least 6 months; the Royal Children\'s Hospital guideline advises 12 months. Make sure the GP or paediatric clinic has a written plan.',
    sources: [
      { label: 'Royal Children\'s Hospital Melbourne: IgA vasculitis', url: 'https://www.rch.org.au/clinicalguide/guideline_index/HenochSchonlein_Purpura/' },
      { label: 'PCDS: Vasculitis (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/vasculitis-and-capillaritis' },
      { label: 'DermNet: IgA vasculitis (photos)', url: 'https://dermnetnz.org/topics/henoch-schoenlein-purpura' }
    ]
  },
  {
    id: 'vasculitis-adult',
    name: 'Palpable purpura in an adult',
    aka: 'Cutaneous small vessel vasculitis',
    level: 'urgent',
    ages: ['adult'],
    patterns: ['nonblanch'],
    image: 'images/vasculitis-leg.jpg',
    credit: 'James Heilman, MD, CC BY-SA 3.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:LV22010.JPG',
    photoNote: 'leukocytoclastic vasculitis on a leg',
    oneLine: 'Raised purple spots on the lower legs. The job in the ED is to exclude sepsis and organ involvement.',
    recognise: [
      'Crops of raised, non-blanching spots on dependent areas, mostly the lower legs. They may blister, ulcerate or leave brown staining.',
      'About half have no cause found. Others follow infection, a new drug, connective tissue disease or, in about 5%, cancer.',
      'Red flags: fever or an unwell patient (think endocarditis, meningococcal or other sepsis), a net-like (retiform) pattern, necrosis or ulceration, rapid spread, blood or protein in the urine, abdominal pain, numbness or weakness, breathlessness or coughing blood.'
    ],
    darkSkin: 'Lesions look dark purple, brown or black. Palpation shows they are raised.',
    mimics: ['Thrombocytopenia and clotting disorders (flat purpura)', 'Pigmented purpura (capillaritis)', 'Emboli', 'Scurvy', 'Stasis changes', 'Steroid and age-related skin bruising on the forearms'],
    actions: [
      'Observations, urine dipstick for blood and protein, and blood pressure in everyone.',
      'Full blood count, urea and electrolytes, liver function, CRP and clotting. Blood cultures if febrile or there is a murmur.',
      'Review new drugs from the last few weeks.',
      'Unwell, rapidly progressive, ulcerating or with organ involvement: discuss the same day with the medical team. Kidney involvement goes to nephrology; skin-only disease goes to dermatology.'
    ],
    disposition: 'Well, skin-only, normal urine and bloods: home with rest and leg elevation and an urgent dermatology or GP review for the fuller work-up. Skin-limited disease usually settles in weeks to months.',
    pitfalls: ['Flat pinpoint spots or easy bruising in an adult are not vasculitis until the platelets are known. Check a full blood count, film and clotting the same day and discuss low platelets or an abnormal film with haematology.'],
    sources: [
      { label: 'PCDS: Vasculitis (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/vasculitis-and-capillaritis' },
      { label: 'DermNet: Cutaneous small vessel vasculitis (photos)', url: 'https://dermnetnz.org/topics/cutaneous-small-vessel-vasculitis' }
    ]
  },
  {
    id: 'measles',
    name: 'Measles',
    aka: 'Rubeola',
    level: 'urgent',
    ages: ['child', 'adult'],
    patterns: ['macpap', 'fever', 'mucosa'],
    image: 'images/measles.jpg',
    credit: 'CDC/NIP/Barbara Rice, Public domain, cropped, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:RougeoleDP.jpg',
    oneLine: 'Fever, cough, runny nose and red eyes, then a rash from the face downwards. Isolate at the front door.',
    recognise: [
      'Two to four days of fever, cough, runny nose and red watery eyes. The patient looks ill.',
      'Koplik spots: small white spots inside the cheeks, a day or two before the rash and for a day or two after.',
      'A red blotchy rash starts on the face and behind the ears, then spreads to the trunk and limbs over days, and may merge.',
      'Ask about MMR doses, travel and contact with a case. Incubation is usually 10 to 12 days (range 7 to 21).',
      'Infectious from about 4 days before the rash until 4 days after it appears.'
    ],
    darkSkin: 'The rash may look brown or purplish, or be hard to see. Feel for the slightly raised texture and rely on the cough, red eyes and Koplik spots.',
    mimics: ['Kawasaki disease', 'Scarlet fever', 'Drug rash', 'Roseola', 'Rubella, parvovirus', 'Glandular fever with amoxicillin rash'],
    actions: [
      'Isolate straight away in a side room, ideally away from the waiting room, and follow your infection control policy. Staff seeing the patient should be immune and wear a fit-tested FFP3 respirator (NHS England measles guidance).',
      'Measles is notifiable. Phone the local health protection team on clinical suspicion. They advise on testing and on protecting contacts.',
      'Make a list of vulnerable contacts in the department: pregnant women, babies under 1 year and immunosuppressed people may need urgent prophylaxis.',
      'Look for complications: pneumonia, otitis media, diarrhoea and dehydration, seizures, encephalitis.'
    ],
    disposition: 'Home if well enough, with supportive care. Admit for complications, dehydration, immunosuppression or pregnancy.',
    advice: ['Stay off nursery, school or work for at least 4 days from when the rash appeared. Avoid babies, pregnant women and people with weak immune systems.'],
    sources: [
      { label: 'UKHSA: National measles guidelines', url: 'https://www.gov.uk/government/publications/national-measles-guidelines' },
      { label: 'NHS: Measles', url: 'https://www.nhs.uk/conditions/measles/' },
      { label: 'PCDS: Viral exanthems (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/viral-exanthems' },
      { label: 'DermNet: Measles (photos)', url: 'https://dermnetnz.org/topics/measles' },
      { label: 'NHS England: Infection prevention and control for measles in healthcare settings', url: 'https://www.england.nhs.uk/long-read/guidance-for-risk-assessment-and-infection-prevention-and-control-measures-for-measles-in-healthcare-settings/' }
    ]
  },
  {
    id: 'blistering-adult',
    name: 'Widespread blisters in an older adult',
    aka: 'Bullous pemphigoid and pemphigus vulgaris',
    level: 'urgent',
    ages: ['adult'],
    patterns: ['blister', 'itchy', 'mucosa'],
    image: 'images/dermnet-bullous-pemphigoid.jpg',
    whole: true,
    credit: '© DermNet, CC BY-NC-ND 4.0, shown unchanged',
    creditUrl: 'https://dermnetnz.org/topics/bullous-pemphigoid',
    photoNote: 'bullous pemphigoid: tense blisters on itchy red patches',
    oneLine: 'Tense itchy blisters in the over-60s are usually pemphigoid. Painful mouth erosions with fragile blisters suggest pemphigus.',
    recognise: [
      'Bullous pemphigoid: mean age about 80. Itch for weeks, with fixed hive-like or eczema-like patches, then crops of large tense blisters on red or normal skin over the trunk, limbs and flexures. The patient is usually otherwise well. The mouth is rarely a problem.',
      'Drugs linked to pemphigoid include gliptins, furosemide, spironolactone, penicillins and checkpoint inhibitors.',
      'Pemphigus vulgaris: younger adults too. Painful mouth erosions often come first, then flaccid blisters that break easily and leave raw areas. Nikolsky sign is positive.',
      'Red flags for something else: fever, skin pain, a new drug in the last 8 weeks, eye or genital erosions (think SJS/TEN).'
    ],
    darkSkin: 'The hive-like patches before the blisters may look dark or violet. Blisters heal leaving dark or pale marks.',
    mimics: ['SJS/TEN', 'Bullous impetigo or cellulitis with blisters', 'Blisters of oedema or diabetes on the lower legs', 'Insect bite reactions', 'Friction or pressure blisters, burns', 'Shingles'],
    actions: [
      'Estimate how much skin is involved and look for infection and dehydration. Check glucose, full blood count, urea and electrolytes.',
      'Leave blister roofs in place. Large tense blisters may be pierced with a sterile needle to drain while the roof stays on. Use non-adherent dressings.',
      'Review the drug list.',
      'Discuss with dermatology. They may ask for blood for skin autoantibodies (indirect immunofluorescence) before treatment starts. Steroids are usually started on their advice.'
    ],
    disposition: 'Admit if blistering is extensive, infected, or the patient cannot manage at home. Others need an urgent dermatology appointment.',
    sources: [
      { label: 'PCDS: Bullous pemphigoid (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/bullous-pemphigoid1' },
      { label: 'PCDS: Pemphigus vulgaris (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/pemphigus-vulgaris' },
      { label: 'DermNet: Bullous pemphigoid (photos)', url: 'https://dermnetnz.org/topics/bullous-pemphigoid' },
      { label: 'DermNet: Pemphigus vulgaris (photos)', url: 'https://dermnetnz.org/topics/pemphigus-vulgaris' }
    ]
  },
  {
    id: 'angioedema',
    name: 'Angioedema without wheals',
    aka: 'ACE inhibitor and hereditary angioedema',
    level: 'urgent',
    ages: ['adult', 'child'],
    patterns: ['wheal', 'drug'],
    image: 'images/angioedema-lips.jpg',
    credit: 'James Heilman, MD, CC BY-SA 3.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:AngioedemaFra.JPG',
    oneLine: 'Swelling of the lips, tongue or throat with no hives. Often bradykinin-driven, so it may not respond to anaphylaxis drugs.',
    recognise: [
      'Deep, non-itchy swelling of the lips, tongue, uvula, eyelids, larynx, hands, feet or genitals. It lasts longer than a wheal, often 1 to 3 days.',
      'ACE inhibitor: two-thirds of cases start within 3 months of the drug, but it can appear after years. More common and more severe in people of Black African descent.',
      'Hereditary angioedema: recurrent attacks from childhood or the teens, a family history, and attacks of abdominal pain that mimic a surgical abdomen. There are never wheals.',
      'With wheals or a clear allergic trigger, see Urticaria and Anaphylaxis.'
    ],
    darkSkin: 'Swelling shows without redness. Compare with a recent photo of the patient.',
    actions: [
      'Airway first. Voice change, stridor, drooling or tongue and floor-of-mouth swelling need senior anaesthetic and ENT help early.',
      'If you cannot tell it from anaphylaxis, give IM adrenaline as for anaphylaxis.',
      'Stop the ACE inhibitor for good and record it as the cause. PCDS advises avoiding angiotensin receptor blockers too, as some patients react to both.',
      'Known or suspected hereditary angioedema: give the patient\'s own rescue treatment (C1 esterase inhibitor concentrate or icatibant) as their plan or your trust protocol sets out, and call immunology.',
      'Take a complement C4 level during the attack if hereditary or acquired angioedema is possible.'
    ],
    disposition: 'Observe until the swelling is clearly improving. Admit any tongue, floor-of-mouth or laryngeal swelling. Refer recurrent or unexplained cases to immunology or allergy.',
    sources: [
      { label: 'PCDS: Angioedema', url: 'https://www.pcds.org.uk/clinical-guidance/angioedema' },
      { label: 'PCDS: Drug rashes, severe', url: 'https://www.pcds.org.uk/clinical-guidance/adverse-cutaneous-drug-reactions-severe' },
      { label: 'DermNet: Angioedema (photos)', url: 'https://dermnetnz.org/topics/angioedema' },
      { label: 'Resuscitation Council UK: Anaphylaxis', url: 'https://www.resus.org.uk/library/additional-guidance/guidance-anaphylaxis/emergency-treatment' }
    ]
  },
  {
    id: 'shingles',
    name: 'Shingles',
    aka: 'Herpes zoster, including the eye and ear',
    level: 'urgent',
    ages: ['adult', 'child'],
    patterns: ['vesicle', 'hot'],
    image: 'images/shingles.jpg',
    credit: 'Clara Heinrich, CC BY-SA 4.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Herpes_Zoster_Front_photo_-_Day_5.jpg',
    photoNote: 'early shingles, before the blisters form',
    oneLine: 'Painful grouped blisters in one dermatome that stop at the midline. The eye and ear forms are urgent.',
    recognise: [
      'Burning or stabbing pain in one dermatome for a few days, then red patches and grouped blisters in a band on one side that crust over 7 to 10 days.',
      'Eye (ophthalmic zoster): forehead, upper eyelid and nose. Blisters on the tip, side or root of the nose (Hutchinson sign) mean a higher risk to the eye, whatever the patient\'s age or the size of the rash.',
      'Ear (Ramsay Hunt syndrome): ear pain, blisters in the ear canal or on the palate, facial weakness, vertigo or hearing loss.',
      'Disseminated: many lesions outside the main dermatome, mostly in immunosuppressed people.'
    ],
    darkSkin: 'The red base may not be obvious. The grouped blisters in a band, the pain and later dark marks are the clues.',
    mimics: ['Herpes simplex (recurs at the same site)', 'Cellulitis or contact dermatitis', 'Before the rash: cardiac, pleuritic, biliary or renal pain'],
    actions: [
      'NICE CKS: admit or get immediate specialist advice for suspected meningitis, encephalitis or myelitis; eye involvement; shingles of the head and neck, especially in older people; haemorrhagic or necrotic lesions; more than one dermatome or lesions scattered beyond it; mucosal involvement; severe immunosuppression; or any immunosuppressed child.',
      'Everyone else (NICE CKS): offer oral aciclovir, valaciclovir or famciclovir within 72 hours of the rash to people aged 50 or over, immunosuppressed people, those with a rash outside the trunk, moderate or severe pain or rash, or a predisposing skin condition. Consider it for other adults under 50. Treatment can be started up to one week after the rash in those at higher risk. Aciclovir is 800 mg five times a day for 7 days; check the BNF in kidney disease.',
      'Antivirals are not recommended for children with a normal immune system (NICE CKS). In pregnancy or breastfeeding, take specialist advice before prescribing.',
      'Any eye involvement: start the antiviral at once whatever the age. A red eye or any visual symptom needs urgent ophthalmology review.',
      'Ramsay Hunt syndrome: start the antiviral and phone ENT the same day.',
      'Immunosuppressed, disseminated or unwell patients: discuss IV aciclovir and admission.',
      'Pain in adults (NICE CKS): paracetamol or an NSAID, with or without codeine. For moderate to severe pain the options are amitriptyline, duloxetine, gabapentin or pregabalin. In children use paracetamol and avoid NSAIDs. Warn about pain that persists afterwards.'
    ],
    disposition: 'Most go home.',
    advice: [
      'The blisters can give chickenpox to people who have never had it. Keep the rash covered and avoid pregnant women, newborn babies and people with weak immune systems until it has crusted.',
      'Stay off work, school or nursery only if the rash is weeping and cannot be covered (NICE CKS).'
    ],
    sources: [
      { label: 'NICE CKS: Shingles (revised January 2026)', url: 'https://cks.nice.org.uk/topics/shingles/' },
      { label: 'PCDS: Herpes zoster (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/herpes-zoster' },
      { label: 'NHS: Shingles', url: 'https://www.nhs.uk/conditions/shingles/' },
      { label: 'DermNet: Herpes zoster (photos)', url: 'https://dermnetnz.org/topics/herpes-zoster' },
      { label: 'UKHSA: Exclusion periods', url: 'https://www.gov.uk/government/publications/health-protection-in-schools-and-other-childcare-facilities/public-health-exclusion-periods-in-children-and-young-peoples-settings' }
    ]
  },
  {
    id: 'cellulitis',
    name: 'Cellulitis and erysipelas',
    aka: 'Hot, red, tender skin',
    level: 'urgent',
    ages: ['adult', 'child'],
    patterns: ['hot', 'fever'],
    image: 'images/cellulitis-leg.jpg',
    credit: 'John Campbell, CC0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Cellulitis_leg_(44699140442).jpg',
    oneLine: 'One-sided, hot, tender, spreading redness. If both legs are red, it is probably not cellulitis.',
    recognise: [
      'Acute redness, warmth, swelling and tenderness, nearly always on one side. Legs first, then the face. Fever and malaise are variable.',
      'Erysipelas is more superficial with a raised, sharply defined edge, and is seen on the leg or the face.',
      'Blistering, bleeding into the skin and a red streak running up the limb (lymphangitis) suggest streptococcal infection.',
      'Look for the way in: athlete\'s foot between the toes, ulcers, eczema, wounds, bites.'
    ],
    darkSkin: 'NICE notes that redness may be less visible on darker skin. Compare with the other limb for warmth, swelling, tenderness and a darker or purplish tone.',
    mimics: [
      'Venous eczema and lipodermatosclerosis (both legs, itchy, no fever). See Red legs.',
      'Deep vein thrombosis, gout, septic arthritis, superficial thrombophlebitis.',
      'Contact dermatitis, insect bite reaction, reaction at an injection site.',
      'Necrotising fasciitis (pain out of proportion). Erythema migrans (not hot or tender).'
    ],
    actions: [
      'Draw around the edge with a single-use skin marker and write the date and time (NICE NG141).',
      'Swab only if the skin is broken. Bloods and cultures if systemically unwell.',
      'First-line antibiotic (NICE NG141): flucloxacillin for 5 to 7 days. Adults 500 mg to 1 g four times a day by mouth, or 1 to 2 g four times a day IV if severe. Children by mouth (BNFC): 1 month to 1 year 62.5 to 125 mg, 2 to 9 years 125 to 250 mg, 10 to 17 years 250 to 500 mg, each four times a day for 5 to 7 days then review; IV 12.5 to 25 mg/kg every 6 hours (maximum 1 g a dose). Penicillin allergy: clarithromycin, or doxycycline in adults who are not pregnant. In pregnancy NICE NG141 gives erythromycin. Near the eyes or nose: co-amoxiclav. Check your local formulary.',
      'Analgesia and elevation. Treat athlete\'s foot and dry skin to reduce recurrence.'
    ],
    disposition: 'Refer to hospital if there are signs of a more serious illness (sepsis, necrotising fasciitis, orbital cellulitis, septic arthritis, osteomyelitis). Consider admission or IV therapy if severely unwell, very young or frail, immunosuppressed, the infection is near the eyes or nose, there is lymphangitis, or it is spreading despite oral antibiotics.',
    advice: ['Redness may spread a little past the line in the first day or two. Come back if it keeps spreading, you feel more unwell, or the pain becomes severe.'],
    sources: [
      { label: 'BNFC: Flucloxacillin', url: 'https://bnfc.nice.org.uk/drugs/flucloxacillin/' },
      { label: 'NICE NG141: Cellulitis and erysipelas, antimicrobial prescribing', url: 'https://www.nice.org.uk/guidance/ng141/chapter/Recommendations' },
      { label: 'PCDS: Cellulitis and erysipelas (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/cellulitis-and-erysipelas' },
      { label: 'DermNet: Cellulitis (photos)', url: 'https://dermnetnz.org/topics/cellulitis' }
    ]
  },
  {
    id: 'chickenpox',
    name: 'Chickenpox',
    aka: 'Varicella',
    level: 'urgent',
    ages: ['child', 'adult'],
    patterns: ['vesicle', 'itchy', 'fever'],
    image: 'images/dermnet-chickenpox.jpg',
    whole: true,
    credit: '© Raimo Suhonen via DermNet, CC BY-NC-ND 4.0, shown unchanged',
    creditUrl: 'https://dermnetnz.org/topics/chickenpox',
    photoNote: 'spots, blisters and crusts at different stages',
    oneLine: 'Itchy crops of spots, blisters and crusts all present together. Usually mild in children; dangerous in a few groups.',
    recognise: [
      'A day or two of cold-like symptoms and fever, then crops of red spots that become small blisters and crust. Lesions at different stages are present at once.',
      'Mostly on the trunk, face and scalp, fewer on the limbs. The mouth can be involved.',
      'Incubation 10 to 21 days. Infectious from 1 to 2 days before the rash until the lesions have crusted, commonly 5 to 6 days.',
      'Higher risk of severe disease: newborn babies, adults, pregnant women, and anyone immunosuppressed, including after recent courses of oral steroids.'
    ],
    darkSkin: 'The red halo may be missing. Blisters and crusts are still visible, and lesions often leave dark marks.',
    mimics: ['Hand, foot and mouth disease', 'Insect bites, scabies', 'Eczema herpeticum', 'Disseminated shingles', 'Mpox (swollen lymph nodes, lesions all at the same stage)'],
    actions: [
      'Keep away from the waiting room and from pregnant, newborn and immunosuppressed patients.',
      'Look for complications: bacterial skin infection (a lesion that becomes very painful, hot and spreading; think group A streptococcus and necrotising fasciitis), pneumonia, dehydration, unsteadiness or drowsiness.',
      'A fever that returns after day 3 or 4, or a child who becomes more unwell, suggests bacterial infection.',
      'Aciclovir is not recommended for otherwise healthy children with uncomplicated chickenpox (NICE CKS).',
      'Adults and adolescents aged 13 or over with a normal immune system who are not pregnant: consider oral aciclovir 800 mg five times a day for 7 days if seen within 24 hours of the rash, particularly if the illness is severe or the risk of complications is raised, for example in smokers (NICE CKS).',
      'Newborn babies (first month), pregnant women and immunosuppressed patients with chickenpox: get immediate specialist advice. IV aciclovir doses are in the BNF and BNFC.',
      'Symptoms (NICE CKS): paracetamol for pain or fever, calamine lotion for itch, and chlorphenamine for itch from 1 year of age.',
      'Pregnant or immunosuppressed contacts with no history of chickenpox or vaccination need urgent advice about post-exposure prophylaxis (UKHSA: oral antivirals taken from day 7 to day 14 after exposure). A baby whose mother develops chickenpox in the 7 days before or the 7 days after delivery needs immediate paediatric advice about immunoglobulin and IV aciclovir.',
      'Chickenpox is a notifiable disease in England (routine notification, within 3 days).'
    ],
    disposition: 'Most children go home with fluids, paracetamol and itch relief. Admit newborn babies, immunosuppressed patients and anyone with complications. Discuss a pregnant woman with chickenpox with obstetrics and infection specialists.',
    advice: [
      'Avoid ibuprofen and other NSAIDs, which are linked with serious skin infections in chickenpox (NHS and NICE CKS). No aspirin under 16.',
      'UKHSA: stay away from nursery or school until 5 days after the rash first appeared.',
      'Since 2026 children in the UK are offered the MMRV vaccine, which includes chickenpox, at 12 and 18 months.'
    ],
    sources: [
      { label: 'NICE CKS: Chickenpox (revised October 2026)', url: 'https://cks.nice.org.uk/topics/chickenpox/' },
      { label: 'BNFC: Aciclovir', url: 'https://bnfc.nice.org.uk/drugs/aciclovir/' },
      { label: 'NHS: Chickenpox', url: 'https://www.nhs.uk/conditions/chickenpox/' },
      { label: 'PCDS: Viral exanthems (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/viral-exanthems' },
      { label: 'UKHSA: Viral rash in pregnancy', url: 'https://www.gov.uk/government/publications/viral-rash-in-pregnancy' },
      { label: 'UKHSA: Exclusion periods', url: 'https://www.gov.uk/government/publications/health-protection-in-schools-and-other-childcare-facilities/public-health-exclusion-periods-in-children-and-young-peoples-settings' },
      { label: 'DermNet: Chickenpox (photos)', url: 'https://dermnetnz.org/topics/chickenpox' },
      { label: 'UKHSA: Post-exposure prophylaxis for chickenpox and shingles', url: 'https://www.gov.uk/government/publications/post-exposure-prophylaxis-for-chickenpox-and-shingles' }
    ]
  },
  {
    id: 'syphilis-hiv',
    name: 'Secondary syphilis and HIV seroconversion',
    aka: 'The adult "viral rash" not to miss',
    level: 'urgent',
    ages: ['adult'],
    patterns: ['macpap', 'palms', 'mucosa', 'fever'],
    image: 'images/syphilis-palms.jpg',
    credit: 'CDC/Robert Sumpter, Public domain, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Secondary_Syphilis_on_palms_CDC_6809_lores.rsh.jpg',
    photoNote: 'secondary syphilis on the palms',
    oneLine: 'A non-itchy widespread rash in a sexually active adult, above all one that involves the palms and soles. Test for both.',
    recognise: [
      'Secondary syphilis: a widespread, symmetrical, usually non-itchy rash of pink, red or coppery spots and scaly bumps. Palms and soles are very often involved.',
      'Also: moist flat-topped lumps around the anus and genitals, mouth patches, patchy hair loss, swollen lymph nodes, fever, headache. The painless primary ulcer may have gone unnoticed weeks earlier.',
      'HIV seroconversion: fever, sore throat, swollen lymph nodes, muscle and joint aches and a brief widespread maculopapular rash, sometimes with mouth or genital ulcers. Most people seroconvert within 45 days of infection.'
    ],
    darkSkin: 'Syphilis lesions on darker skin are often brown or violet. Look at the palms and soles, where they show as darker spots with a rim of scale.',
    mimics: ['Pityriasis rosea', 'Guttate psoriasis', 'Drug rash', 'Viral exanthem and glandular fever', 'Erythema multiforme', 'Hand, foot and mouth disease'],
    actions: [
      'Take a brief, non-judgemental sexual history.',
      'Send syphilis serology and a fourth-generation HIV test. Offer hepatitis B and C testing. Many EDs test for blood-borne viruses on an opt-out basis.',
      'Refer to sexual health (genitourinary medicine) for treatment and partner notification. Use the urgent route if there are eye symptoms, hearing loss, headache or other neurological symptoms, or the patient is pregnant.',
      'An HIV test taken very early can be negative. Tell the patient to repeat it as the sexual health clinic advises.'
    ],
    disposition: 'Home with a confirmed sexual health appointment, unless unwell or there are neurological or eye symptoms.',
    pitfalls: ['A sexually transmitted infection or a genital rash of this kind in anyone under 18 is a safeguarding matter. NICE CG89: suspect sexual abuse in a child under 13 unless there is clear evidence of infection from the mother at birth or from blood; consider it at 13 to 15. Follow your safeguarding procedure and discuss with paediatrics and the named safeguarding professional the same day.'],
    sources: [
      { label: 'PCDS: Syphilis (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/syphilis' },
      { label: 'PCDS: HIV', url: 'https://www.pcds.org.uk/clinical-guidance/hiv' },
      { label: 'DermNet: Syphilis (photos)', url: 'https://dermnetnz.org/topics/syphilis' },
      { label: 'DermNet: Skin conditions relating to HIV infection', url: 'https://dermnetnz.org/topics/skin-conditions-relating-to-hiv-infection' },
      { label: 'NICE CG89: Child maltreatment, when to suspect maltreatment in under 18s', url: 'https://www.nice.org.uk/guidance/cg89/chapter/Recommendations' }
    ]
  },
  {
    id: 'mpox',
    name: 'Mpox',
    aka: 'Formerly monkeypox',
    level: 'urgent',
    ages: ['adult', 'child'],
    patterns: ['vesicle', 'pustule', 'fever', 'palms', 'mucosa'],
    image: 'images/mpox-stages.jpg',
    credit: 'UK Government (UKHSA), Open Government Licence v3.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Stages_of_monkeypox_lesion_development.jpg',
    oneLine: 'Flu-like illness with swollen lymph nodes, then firm deep-seated blisters and pustules, often genital or perianal.',
    recognise: [
      'Fever, headache, muscle and back ache and marked swelling of the lymph nodes. Swollen nodes help to tell it from chickenpox.',
      'Lesions begin as 2 to 5 mm spots and become firm blisters and pustules, often with a central dip, then crust.',
      'Sites: face, palms, soles, hands and feet, mouth, and the genital and perianal skin. Rectal pain can be the main complaint.',
      'Ask about close or sexual contact with a case and about travel to affected countries.'
    ],
    darkSkin: 'Spots may be skin-coloured or dark without a red rim. Feel for firm, deep-seated bumps.',
    mimics: ['Chickenpox', 'Herpes simplex', 'Syphilis', 'Molluscum', 'Hand, foot and mouth disease', 'Scabies with secondary infection'],
    actions: [
      'Isolate in a single room and use the protective equipment your infection control policy sets out.',
      'Phone infection specialists (infectious diseases, microbiology or virology) and the local health protection team. They advise on testing, clade risk and where the patient should be cared for.',
      'Screen for other sexually transmitted infections when the pattern fits.',
      'Mpox is a notifiable disease: phone the health protection team.'
    ],
    disposition: 'As advised by the infection team. Many patients can isolate at home.',
    pitfalls: ['A sexually transmitted infection or a genital rash of this kind in anyone under 18 is a safeguarding matter. NICE CG89: suspect sexual abuse in a child under 13 unless there is clear evidence of infection from the mother at birth or from blood; consider it at 13 to 15. Follow your safeguarding procedure and discuss with paediatrics and the named safeguarding professional the same day.'],
    sources: [
      { label: 'DermNet: Mpox (photos)', url: 'https://dermnetnz.org/topics/mpox' },
      { label: 'UKHSA: Exclusion periods', url: 'https://www.gov.uk/government/publications/health-protection-in-schools-and-other-childcare-facilities/public-health-exclusion-periods-in-children-and-young-peoples-settings' },
      { label: 'NICE CG89: Child maltreatment, when to suspect maltreatment in under 18s', url: 'https://www.nice.org.uk/guidance/cg89/chapter/Recommendations' }
    ],
    note: 'UK mpox case definitions and isolation rules change often. Current UKHSA guidance was not read for this card; follow the advice of your infection team.'
  }
);
