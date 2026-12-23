/* EM Evidence: Rashes in the ED. Content part 3: common rashes that usually go home. */
window.RASH_DATA = window.RASH_DATA || [];
window.RASH_DATA.push(
  {
    id: 'urticaria',
    name: 'Urticaria',
    aka: 'Hives, wheals, nettle rash',
    level: 'common',
    ages: ['child', 'adult'],
    patterns: ['wheal', 'itchy'],
    image: 'images/urticaria.jpg',
    credit: 'Gzzz, CC BY-SA 4.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Urticaria_child.jpg',
    oneLine: 'Itchy raised wheals that move around and fade within hours. Exclude anaphylaxis, then treat with antihistamines.',
    recognise: [
      'Smooth, raised, itchy swellings with a red flare and no scale. Each one lasts 30 minutes to a few hours and leaves normal skin, while new ones appear elsewhere.',
      'Wheals can be large, ring-shaped or joined into map-like patterns. Lip and eyelid swelling (angioedema) may come with them.',
      'About half of acute cases have no cause found. In children, viral infection is the usual trigger. Others: drugs (penicillins, aspirin and other NSAIDs), foods, stings.',
      'Wheals that stay in the same place for more than 24 hours, burn rather than itch, or leave bruising suggest urticarial vasculitis.'
    ],
    darkSkin: 'The red flare is hard to see on brown and black skin. Wheals may look skin-coloured or slightly paler or darker. Feel for them, and use the story of marks that come and go.',
    mimics: ['Anaphylaxis', 'Erythema multiforme (fixed for days, target centre)', 'Insect bites', 'Serum sickness-like reaction (fever and joint pain 1 to 3 weeks after a drug)', 'Early bullous pemphigoid in an older adult', 'Scabies'],
    actions: [
      'Check airway, breathing and circulation. Any sudden problem with these means treat as anaphylaxis.',
      'A non-sedating antihistamine (cetirizine, loratadine or fexofenadine) taken regularly while it lasts. PCDS notes that up to four times the standard dose is supported by guidelines for adults when the standard dose fails, which is off-label.',
      'Stop the trigger if one is clear. Advise avoiding NSAIDs if they seem to make it worse.',
      'A short course of oral steroid is sometimes given for severe episodes. Follow your local guidance.'
    ],
    disposition: 'Home. Routine allergy tests are not needed for a single episode with no clear trigger. Refer to allergy if a food, drug or sting is suspected or if there was anaphylaxis.',
    advice: ['Hives often come and go for several days, sometimes weeks. Return at once if there is any difficulty breathing, throat tightness, voice change or faintness.'],
    sources: [
      { label: 'PCDS: Acute urticaria (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/urticaria-acute-and-intermittant-urticaria' },
      { label: 'DermNet: Acute urticaria (photos)', url: 'https://dermnetnz.org/topics/acute-urticaria' },
      { label: 'Resuscitation Council UK: Anaphylaxis', url: 'https://www.resus.org.uk/library/additional-guidance/guidance-anaphylaxis/emergency-treatment' }
    ]
  },
  {
    id: 'viral-exanthem',
    name: 'Non-specific viral rash',
    aka: 'Viral exanthem',
    level: 'common',
    ages: ['child', 'adult'],
    patterns: ['macpap', 'fever'],
    image: 'images/dermnet-viral-exanthem.jpg',
    whole: true,
    credit: '© DermNet, CC BY-NC-ND 4.0, shown unchanged',
    creditUrl: 'https://dermnetnz.org/topics/exanthems',
    photoNote: 'a viral rash on a young child',
    oneLine: 'The commonest rash in a febrile child: widespread, blanching, pink spots in a child who is well. A diagnosis made after excluding the dangerous ones.',
    recognise: [
      'Widespread, symmetrical, blanching pink-red spots and small bumps, mostly on the trunk, with a cough, cold, sore throat or loose stools.',
      'The child is alert, feeding and has normal observations for age.',
      'No mucosal erosions, no skin pain, no blisters, no purpura.',
      'Adults: think also of glandular fever, HIV seroconversion, secondary syphilis and drug rash.'
    ],
    darkSkin: 'The rash may be visible only as a fine bumpy texture or slight darkening. Stretch the skin and look from the side in good light.',
    mimics: ['Early meningococcal disease (can begin as a blanching rash)', 'Measles', 'Scarlet fever', 'Kawasaki disease (fever for 5 days)', 'Drug rash', 'Roseola'],
    actions: [
      'Full set of observations and a look at all of the skin and the mouth.',
      'Apply NICE NG143 traffic lights in under 5s.',
      'No tests are needed in a well child with a clear viral illness.'
    ],
    disposition: 'Home with fluids and paracetamol or ibuprofen for distress.',
    advice: ['Come back at once if the rash stops fading under a glass or pressure, or your child becomes drowsy, has cold hands and feet, breathes fast, stops drinking or passing urine, or has had a fever for 5 days.'],
    sources: [
      { label: 'PCDS: Viral exanthems (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/viral-exanthems' },
      { label: 'NICE NG143: Fever in under 5s', url: 'https://www.nice.org.uk/guidance/ng143/chapter/Recommendations' },
      { label: 'DermNet: Exanthems (photos)', url: 'https://dermnetnz.org/topics/exanthems' }
    ]
  },
  {
    id: 'scarlet-fever',
    name: 'Scarlet fever',
    aka: 'Scarlatina; group A streptococcus',
    level: 'common',
    ages: ['child', 'adult'],
    patterns: ['macpap', 'fever', 'mucosa'],
    image: 'images/scarlet-fever.jpg',
    credit: 'Estreya at English Wikipedia, CC BY-SA 2.5, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Scarlet_fever_2.jpg',
    photoNote: 'the rash is felt more than seen, and a photo cannot show the sandpaper texture',
    oneLine: 'Sore throat and fever, then a fine rough rash like sandpaper. Treat with antibiotics and notify.',
    recognise: [
      'Mostly ages 2 to 8. Fever, sore throat and swollen neck glands, sometimes headache and vomiting.',
      'The rash follows 12 to 48 hours later: fine pinhead bumps that feel like sandpaper, starting on the chest and tummy and spreading.',
      'Flushed cheeks with a pale ring around the mouth. A white-coated tongue that peels to leave a red, swollen strawberry tongue.',
      'The rash is often more marked in the skin folds. Fingertips, toes and groin may peel as it fades.'
    ],
    darkSkin: 'Colour change can be hard to see on brown and black skin. You can still feel the sandpaper texture and see the raised bumps.',
    mimics: ['Kawasaki disease (fever for 5 days, red eyes)', 'Toxic shock syndrome (shocked)', 'Measles', 'Viral rash', 'Drug rash', 'Staphylococcal scalded skin syndrome'],
    actions: [
      'Clinical diagnosis. A throat swab is taken when the diagnosis is uncertain or during an outbreak, as local guidance sets out.',
      'Phenoxymethylpenicillin for 10 days is first choice (NICE CKS). The BNFC oral doses are: 1 to 11 months 62.5 mg, 1 to 5 years 125 mg, 6 to 11 years 250 mg, 12 to 17 years 500 mg, each four times a day. The BNFC lists these for sore throat and does not have a separate scarlet fever entry.',
      'Penicillin allergy (NICE CKS): from 6 months of age, azithromycin for 5 days or clarithromycin for 10 days; under 6 months, clarithromycin for 10 days; in pregnancy or within 28 days of childbirth, erythromycin for 10 days.',
      'Admit if symptoms are severe, a serious complication is suspected, or the risk of complications is high (NICE CKS).',
      'Scarlet fever is notifiable. NICE CKS says to notify the local health protection team within 3 days of suspecting it.',
      'An unwell child with scarlet fever may have invasive group A streptococcal infection. Look for sepsis, severe localised pain, pneumonia or empyema, and treat as sepsis.',
      'Adults: phenoxymethylpenicillin 500 mg four times a day for 10 days.'
    ],
    disposition: 'Home if well.',
    advice: ['Stay off nursery, school or work until 24 hours after the first dose of antibiotic. Finish the course. Come back if things get worse or are no better after 7 days. Chickenpox or flu at the same time as scarlet fever raises the risk of serious infection, so return if your child gets worse.'],
    sources: [
      { label: 'NICE CKS: Scarlet fever (revised September 2024)', url: 'https://cks.nice.org.uk/topics/scarlet-fever/' },
      { label: 'BNFC: Phenoxymethylpenicillin', url: 'https://bnfc.nice.org.uk/drugs/phenoxymethylpenicillin/' },
      { label: 'NHS: Scarlet fever', url: 'https://www.nhs.uk/conditions/scarlet-fever/' },
      { label: 'UKHSA: Scarlet fever, managing outbreaks in schools and nurseries', url: 'https://www.gov.uk/government/publications/scarlet-fever-managing-outbreaks-in-schools-and-nurseries' },
      { label: 'PCDS: Viral exanthems (includes scarlet fever)', url: 'https://www.pcds.org.uk/clinical-guidance/viral-exanthems' },
      { label: 'DermNet: Scarlet fever (photos)', url: 'https://dermnetnz.org/topics/scarlet-fever' }
    ]
  },
  {
    id: 'hfmd',
    name: 'Hand, foot and mouth disease',
    aka: 'Coxsackievirus and other enteroviruses',
    level: 'common',
    ages: ['child', 'adult'],
    patterns: ['vesicle', 'palms', 'mucosa', 'fever'],
    image: 'images/hand-foot-mouth.jpg',
    credit: '1006will, CC BY-SA 4.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Hand_foot_and_mouth_disease_on_a_child.jpg',
    oneLine: 'Mouth ulcers and small grey blisters on the hands, feet and bottom in a young child. The risk is dehydration.',
    recognise: [
      'Mostly children under 10. A day or so of mild fever, sore mouth and poor appetite.',
      'Painful mouth ulcers on the tongue, palate and inside the cheeks.',
      'Small red spots with a grey, oval blister on the hands and feet, more on the sides and backs of the fingers than on the palms. The bottom, knees and elbows are often involved.',
      'Atypical disease and eczema coxsackium: a more widespread blistering rash, concentrated on areas of eczema or broken skin, around the mouth and on the limbs.',
      'Nails may shed some weeks later. This is harmless.'
    ],
    darkSkin: 'Spots may be skin-coloured, grey or dark rather than red. Look at the palms, soles and in the mouth.',
    mimics: ['Chickenpox (trunk and scalp, itchy)', 'Herpes gingivostomatitis (gums swollen and bleeding, no hand or foot lesions)', 'Eczema herpeticum (punched-out erosions, unwell)', 'Erythema multiforme', 'Scabies in infants (soles and palms)'],
    actions: [
      'Assess hydration. Give regular analgesia and time it before drinks. Offer cool fluids, ice lollies and soft food.',
      'No tests or antivirals are needed.',
      'Rare complications are viral meningitis and encephalitis: admit a child who is drowsy, irritable, unsteady or has a severe headache.'
    ],
    disposition: 'Home unless dehydrated or unable to drink.',
    advice: ['UKHSA advises no exclusion from nursery or school once the child feels well enough to attend. Wash hands well, as the virus stays in the stool for weeks.'],
    sources: [
      { label: 'PCDS: Viral exanthems (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/viral-exanthems' },
      { label: 'DermNet: Hand, foot and mouth disease (photos)', url: 'https://dermnetnz.org/topics/hand-foot-and-mouth-disease' },
      { label: 'UKHSA: Exclusion periods', url: 'https://www.gov.uk/government/publications/health-protection-in-schools-and-other-childcare-facilities/public-health-exclusion-periods-in-children-and-young-peoples-settings' }
    ]
  },
  {
    id: 'slapped-cheek',
    name: 'Slapped cheek syndrome',
    aka: 'Erythema infectiosum, fifth disease, parvovirus B19',
    level: 'common',
    ages: ['child', 'adult'],
    patterns: ['macpap'],
    image: 'images/dermnet-slapped-cheek.jpg',
    whole: true,
    credit: '© DermNet, CC BY-NC-ND 4.0, shown unchanged',
    creditUrl: 'https://dermnetnz.org/topics/erythema-infectiosum',
    photoNote: 'the lacy rash on a forearm, which follows the bright red cheeks',
    oneLine: 'Bright red cheeks in a well child, then a lacy rash on the limbs. The people at risk are the contacts.',
    recognise: [
      'Mostly ages 4 to 10, in winter and spring. A mild cold-like illness may come first.',
      'Bright red, slightly swollen cheeks that spare the bridge of the nose and the skin around the eyes and mouth. They fade over 1 to 4 days.',
      'Then a pink rash on the limbs and trunk that clears in patches to leave a lacy, net-like pattern. It can come and go for weeks with heat, sun, exercise or a bath.',
      'Adults more often have joint pain and little rash. A gloves-and-socks pattern of purpura on the hands and feet also occurs in young adults.'
    ],
    darkSkin: 'The cheek redness may be subtle or look like a darker flush. The lacy rash can be easier to see on the forearms and thighs.',
    mimics: ['Scarlet fever', 'Rubella, measles', 'Sunburn or windburn', 'Contact dermatitis of the cheeks', 'Lupus rash in an older child or adult'],
    actions: [
      'No tests or treatment are needed for a well child.',
      'Ask about contact with anyone who is pregnant, or who has sickle cell disease, thalassaemia, another haemolytic anaemia or a weak immune system.',
      'A child with a haemolytic anaemia and parvovirus can develop an aplastic crisis: check a full blood count and reticulocytes and discuss with paediatrics or haematology.',
      'A pregnant contact should phone her midwife or GP for blood tests, as UKHSA guidance on viral rash in pregnancy sets out. Infection in the first 20 weeks can cause fetal anaemia and loss.'
    ],
    disposition: 'Home.',
    advice: ['Once the rash is out the child is no longer infectious, so there is no need to stay off school (UKHSA).'],
    sources: [
      { label: 'PCDS: Viral exanthems (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/viral-exanthems' },
      { label: 'UKHSA: Viral rash in pregnancy', url: 'https://www.gov.uk/government/publications/viral-rash-in-pregnancy' },
      { label: 'DermNet: Erythema infectiosum (photos)', url: 'https://dermnetnz.org/topics/erythema-infectiosum' }
    ]
  },
  {
    id: 'roseola',
    name: 'Roseola',
    aka: 'Roseola infantum, sixth disease, HHV-6',
    level: 'common',
    ages: ['child'],
    patterns: ['macpap', 'fever'],
    image: 'images/roseola.jpg',
    credit: 'Emiliano Burzagli, Public domain, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Sestamalattia.JPG',
    oneLine: 'Three days of high fever in a baby or toddler, then a rash appears as the fever goes.',
    recognise: [
      'Children up to about 3 years. High fever for around 3 days in a child who is otherwise fairly well.',
      'As the fever settles, small pink spots appear on the trunk, then the neck and arms, with little on the face and legs. They last 1 to 2 days.',
      'Puffy eyelids in about a third. Febrile convulsions can occur during the fever.'
    ],
    darkSkin: 'The rash can be very faint. The timing, after the fever has gone, makes the diagnosis.',
    mimics: ['Measles (rash while still febrile and unwell)', 'Drug rash, if an antibiotic was started for the fever', 'Kawasaki disease (fever continues)'],
    actions: ['During the fever, assess as for any febrile child under NICE NG143, including a urine sample when there is no focus.', 'Once the typical rash has appeared in a well child, reassure.'],
    disposition: 'Home.',
    sources: [
      { label: 'PCDS: Viral exanthems', url: 'https://www.pcds.org.uk/clinical-guidance/viral-exanthems' },
      { label: 'DermNet: Roseola (photos)', url: 'https://dermnetnz.org/topics/roseola' }
    ]
  },
  {
    id: 'drug-rash',
    name: 'Simple drug rash',
    aka: 'Morbilliform or maculopapular drug eruption',
    level: 'common',
    ages: ['adult', 'child'],
    patterns: ['macpap', 'itchy', 'drug'],
    image: 'images/drug-rash.jpg',
    credit: 'Skoch3, CC BY-SA 4.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Amoxicillin_rash_11_hours_after_17th_dose.JPG',
    photoNote: 'an amoxicillin rash in a child',
    oneLine: 'A measles-like itchy rash 4 to 14 days after a new drug in a well patient. Check for the signs of a severe reaction.',
    recognise: [
      'Symmetrical pink-red spots and bumps that start on the trunk and spread to the limbs. Often itchy. Mucous membranes are spared.',
      'Usually begins 4 to 14 days after starting the drug, sooner on re-exposure, and settles within weeks of stopping it.',
      'Common culprits: penicillins and cephalosporins, sulfonamides, anticonvulsants, allopurinol, NSAIDs.',
      'Amoxicillin given during glandular fever causes a rash in many patients. This is not a true allergy.',
      'Fixed drug eruption: one or a few round, dusky red or purple patches that return at exactly the same site each time the drug is taken, and leave a dark mark.'
    ],
    darkSkin: 'The rash may appear violet, brown or simply as rough bumps. Ask about itch and timing.',
    mimics: ['Viral exanthem', 'Measles', 'Secondary syphilis, HIV seroconversion', 'Early DRESS or SJS/TEN'],
    actions: [
      'Check for danger signs of a severe reaction: fever, facial swelling, enlarged lymph nodes, skin pain, blisters, skin that shears, mouth, eye or genital erosions, purpura, pustules, or redness of nearly all the skin. Any of these means see SJS/TEN, DRESS, Erythroderma or the pustular card.',
      'If the patient is unwell or the rash is extensive, check a full blood count for eosinophils, liver function and kidney function.',
      'Stop the drug if it is not essential and arrange an alternative with the prescriber. Emollient, a moderate-potency topical steroid and an antihistamine help the itch.'
    ],
    disposition: 'Home. Record the reaction accurately in the notes and tell the GP: the drug, the day of onset and what the rash looked like.',
    advice: ['The rash may spread for a few days after the drug is stopped and often peels as it clears. Return if blisters, mouth or eye soreness, facial swelling or fever develop.'],
    sources: [
      { label: 'PCDS: Drug rashes, mild to moderate (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/adverse-cutaneous-drug-reactions-mild-to-moderate' },
      { label: 'DermNet: Morbilliform drug reaction (photos)', url: 'https://dermnetnz.org/topics/morbilliform-drug-reaction' }
    ]
  },
  {
    id: 'erythema-multiforme',
    name: 'Erythema multiforme',
    aka: 'Target lesions',
    level: 'common',
    ages: ['child', 'adult'],
    patterns: ['palms', 'mucosa', 'ring'],
    image: 'images/erythema-multiforme.jpg',
    credit: 'James Heilman, MD, CC BY-SA 3.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Erythema_multiforme_minor_of_the_hand.jpg',
    oneLine: 'Target-shaped spots on the hands and feet, usually triggered by herpes simplex. Self-limiting, and distinct from SJS.',
    recognise: [
      'Sudden crops of round spots on the backs of the hands, palms, feet, forearms and face. Each stays put for a week or more.',
      'A typical target has three zones: a dusky or blistered centre, a pale raised ring, and a red outer ring.',
      'The mouth or lips may have a few erosions. When mucosal involvement is marked it is called erythema multiforme major.',
      'Herpes simplex is the commonest trigger, often a cold sore a week or two earlier. Mycoplasma and drugs are others. No trigger is found in up to half.'
    ],
    darkSkin: 'Targets may look purple, grey or dark brown with a darker centre.',
    mimics: ['Urticaria (each wheal gone within 24 hours)', 'SJS/TEN (flat atypical targets on the trunk, skin pain, erosions at two or more mucosal sites)', 'Mycoplasma mucositis (RIME)', 'Fixed drug eruption', 'Kawasaki disease in a febrile child', 'Hand, foot and mouth disease'],
    actions: [
      'Check all mucosal sites and whether the patient can eat and drink.',
      'Look for a trigger and stop any suspect drug.',
      'Symptom relief: a topical steroid and an antihistamine for itch, mouthwash and analgesia for a sore mouth.',
      'Eye involvement needs ophthalmology review.'
    ],
    disposition: 'Home if eating and drinking. Admit if oral intake fails or SJS cannot be excluded. Recurrent attacks should be referred, as preventive antiviral treatment is an option.',
    sources: [
      { label: 'PCDS: Erythema multiforme (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/erythema-multiforme' },
      { label: 'DermNet: Erythema multiforme (photos)', url: 'https://dermnetnz.org/topics/erythema-multiforme' },
      { label: 'PCDS: Mycoplasma infections, cutaneous features', url: 'https://www.pcds.org.uk/clinical-guidance/mycoplasma-infections-cutaneous-features' }
    ]
  },
  {
    id: 'impetigo',
    name: 'Impetigo',
    aka: 'School sores',
    level: 'common',
    ages: ['child', 'adult'],
    patterns: ['vesicle', 'pustule'],
    image: 'images/impetigo.jpg',
    credit: 'Evanherk at Dutch Wikipedia, CC BY-SA 3.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Impetigo_elbow.jpg',
    oneLine: 'Golden crusts around the nose and mouth. Localised disease is treated with an antiseptic cream first.',
    recognise: [
      'Non-bullous: thin-walled blisters or pustules that break quickly and leave golden-yellow crusts, usually around the nose and mouth or on the limbs.',
      'Bullous: larger, floppy blisters with clear or cloudy fluid that leave a thin brown crust and a rim of scale, often on the trunk and in skin folds.',
      'Staphylococcus aureus is the commonest cause in the UK, then Streptococcus pyogenes. It often starts on eczema, scabies, bites or grazes.'
    ],
    darkSkin: 'The crusts look the same. Lesions often heal with dark or pale marks that fade over months.',
    mimics: ['Cold sores', 'Eczema herpeticum', 'Chickenpox', 'Scabies or eczema with secondary infection', 'Cigarette burns', 'Staphylococcal scalded skin syndrome (widespread, tender)'],
    actions: [
      'Localised non-bullous impetigo, patient well (NICE NG153): hydrogen peroxide 1% cream two or three times a day for 5 days. If that is unsuitable, for example near the eyes, use fusidic acid 2% three times a day for 5 days.',
      'Widespread non-bullous impetigo: a short course of a topical or an oral antibiotic.',
      'Bullous impetigo, or a patient who is unwell or at high risk of complications: an oral antibiotic. Flucloxacillin for 5 days is first choice (adults 500 mg four times a day; children by mouth from the BNFC: 1 month to 1 year 62.5 to 125 mg, 2 to 9 years 125 to 250 mg, 10 to 17 years 250 to 500 mg, each four times a day).',
      'Do not combine topical and oral antibiotics.',
      'Treat the underlying eczema or scabies.',
      'Penicillin allergy: clarithromycin, or erythromycin in pregnancy (NICE NG153).'
    ],
    disposition: 'Home. Refer if there are signs of deeper infection, widespread disease in a baby or an immunosuppressed patient.',
    advice: ['Stay off nursery, school or work until all the sores have formed scabs or until 2 days after starting an antibiotic (UKHSA). Wash hands, do not share towels, and do not pick.'],
    sources: [
      { label: 'BNFC: Flucloxacillin', url: 'https://bnfc.nice.org.uk/drugs/flucloxacillin/' },
      { label: 'NICE NG153: Impetigo, antimicrobial prescribing', url: 'https://www.nice.org.uk/guidance/ng153/chapter/Recommendations' },
      { label: 'PCDS: Impetigo (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/impetigo' },
      { label: 'UKHSA: Exclusion periods', url: 'https://www.gov.uk/government/publications/health-protection-in-schools-and-other-childcare-facilities/public-health-exclusion-periods-in-children-and-young-peoples-settings' },
      { label: 'DermNet: Impetigo (photos)', url: 'https://dermnetnz.org/topics/impetigo' }
    ]
  },
  {
    id: 'eczema-flare',
    name: 'Eczema flare and infected eczema',
    aka: 'Atopic eczema',
    level: 'common',
    ages: ['child', 'adult'],
    patterns: ['itchy', 'scaly'],
    image: 'images/eczema-arm.jpg',
    credit: 'Eisfelder, CC BY-SA 3.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Atopic_dermatitis_child.JPG',
    photoNote: 'atopic eczema on the arm of a 5-year-old',
    oneLine: 'Itchy, dry, inflamed skin. Weeping and crusting are common in a flare and do not always mean infection.',
    recognise: [
      'Itch is constant. Babies: cheeks, scalp and the outer limbs. Older children and adults: the creases of the elbows, knees, wrists and neck.',
      'A flare is redder, more swollen and itchier, and may weep and crust.',
      'Bacterial infection: weeping, pustules, golden crusts, rapidly worsening eczema, fever or malaise. Eczema is often colonised by bacteria without being infected.',
      'Punched-out erosions, clustered blisters or pain mean eczema herpeticum (see that card).'
    ],
    darkSkin: 'Eczema on brown and black skin often looks dark brown, purple or grey rather than red, and may show as small bumps around hair follicles. Redness is a poor guide to severity, so judge by swelling, warmth, weeping, scratching and sleep loss.',
    mimics: ['Scabies', 'Eczema herpeticum', 'Tinea', 'Psoriasis', 'Contact dermatitis', 'Seborrhoeic dermatitis in babies'],
    actions: [
      'Not systemically unwell: NICE NG190 says do not routinely give a topical or oral antibiotic for infected eczema, and do not routinely swab. Treat the flare with emollient and a topical steroid of suitable strength.',
      'Systemically unwell, or cellulitis around the eczema: an oral antibiotic as NICE NG190 and the BNF set out (flucloxacillin is first choice).',
      'Give enough emollient and a clear written steroid plan. The PCDS eczema pathways give suitable strengths by age and body site.',
      'Under 12s with a lesion that could be herpes simplex: treat with oral aciclovir even when it is localised (NICE CG57).'
    ],
    disposition: 'Home with GP follow-up. Same-day dermatology advice for eczema herpeticum, or for severe widespread eczema in an unwell child.',
    sources: [
      { label: 'NICE NG190: Secondary bacterial infection of eczema', url: 'https://www.nice.org.uk/guidance/ng190/chapter/Recommendations' },
      { label: 'NICE CG57: Atopic eczema in under 12s', url: 'https://www.nice.org.uk/guidance/cg57/chapter/Recommendations' },
      { label: 'PCDS: Atopic eczema (photos and treatment pathways)', url: 'https://www.pcds.org.uk/clinical-guidance/atopic-eczema' }
    ]
  },
  {
    id: 'scabies',
    name: 'Scabies',
    aka: 'The itch that keeps the household awake',
    level: 'common',
    ages: ['child', 'adult'],
    patterns: ['itchy', 'palms'],
    image: 'images/scabies-hand.jpg',
    credit: 'Gzzz, CC BY-SA 4.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Scabies_hand_and_fingers_2.jpg',
    oneLine: 'Intense itch, worse at night, with other people itching at home. Treat the patient and every close contact together.',
    recognise: [
      'Severe itch that is worse at night and after a bath. Ask who else at home, or in the care home, is itching.',
      'Burrows: short, wavy, thread-like tracks on the sides of the fingers, finger webs, wrists and borders of the hands and feet.',
      'Itchy bumps and scratch marks on the wrists, armpits, waist, nipples, buttocks and male genitals.',
      'Babies and frail elderly people can have the face, scalp, palms and soles involved, with blisters or pustules on the soles.',
      'Crusted scabies: thick scaly crusts on the hands and feet with little itch, in frail or immunosuppressed people. Highly contagious.'
    ],
    darkSkin: 'Burrows can look pale or grey. Itchy nodules on the genitals and in the armpits are a useful clue.',
    mimics: ['Eczema', 'Insect bites and papular urticaria', 'Impetigo (which may sit on top of scabies)', 'Urticaria', 'Bullous pemphigoid in the elderly'],
    actions: [
      'Permethrin 5% cream is first choice and is safe in pregnancy (PCDS). Apply a thin layer to the whole body, including the face, neck, scalp and ears, between the fingers and toes, under the nails, the genitals and between the buttocks. Repeat after 7 days.',
      'Treat all household members and close physical contacts at the same time, whether or not they itch.',
      'Wash bedding and clothing on a hot cycle at the time of each treatment.',
      'Treat any bacterial infection on top.',
      'Crusted scabies, or an outbreak in a care home or ward: tell infection control and the health protection team and take dermatology advice.',
      'Babies under 2 months: get paediatric or dermatology advice before treating. Children under 2 years should be treated under medical supervision.',
      'Crusted scabies, or failure of permethrin: oral ivermectin is an option on specialist advice.'
    ],
    disposition: 'Home.',
    advice: ['Itch often lasts for several weeks after successful treatment. UKHSA: children aged 5 and under, and anyone who cannot follow the hygiene advice, stay away from nursery or school until 24 hours after the first treatment.'],
    pitfalls: ['Severe or persistent scabies in a child can be a sign of neglect (NICE CG89). Ask about the home and follow your safeguarding procedure if concerned.'],
    sources: [
      { label: 'PCDS: Scabies (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/scabies' },
      { label: 'NHS: Scabies', url: 'https://www.nhs.uk/conditions/scabies/' },
      { label: 'UKHSA: Exclusion periods', url: 'https://www.gov.uk/government/publications/health-protection-in-schools-and-other-childcare-facilities/public-health-exclusion-periods-in-children-and-young-peoples-settings' },
      { label: 'DermNet: Scabies (photos)', url: 'https://dermnetnz.org/topics/scabies' }
    ]
  },
  {
    id: 'bites',
    name: 'Insect bites and papular urticaria',
    aka: 'Fleas, bed bugs, midges, mites',
    level: 'common',
    ages: ['child', 'adult'],
    patterns: ['itchy', 'wheal', 'lumps'],
    image: 'images/insect-bites.jpg',
    credit: 'Whispyhistory, CC0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Skin_reaction_to_insect_bites.jpg',
    photoNote: 'insect bites in a line',
    oneLine: 'Itchy bumps in groups or lines on exposed skin. A fast-onset red swelling after a bite is a reaction, not an infection.',
    recognise: [
      'Itchy red bumps, often with a central punctum, in clusters or rows on exposed skin or along clothing lines. Some blister, especially on the lower legs.',
      'Papular urticaria: crops of very itchy firm bumps in a child, a sensitivity reaction to bites from fleas on cats and dogs, mites or bed bugs. Old bites can flare when new ones occur.',
      'A large local reaction, with redness and swelling spreading over hours and itch more than pain, is inflammatory or allergic.',
      'Infection is suggested by worsening pain, warmth and redness after a day or two, pus, or fever.'
    ],
    darkSkin: 'Bumps may be skin-coloured or dark, and often leave dark marks for months.',
    mimics: ['Scabies', 'Chickenpox', 'Cellulitis', 'Erythema migrans after a tick bite (not itchy or hot)', 'Shingles', 'Bullous pemphigoid'],
    actions: [
      'NICE NG182: do not offer an antibiotic for a bite or sting when there are no symptoms or signs of infection.',
      'Cold compress, a topical steroid for itch, and an oral antihistamine if the patient wishes (over 1 year old).',
      'Infected bite: treat as cellulitis (NICE NG141).',
      'Systemic symptoms after a sting: assess for anaphylaxis.',
      'Tick bite: remove the tick with fine tweezers and explain the signs of Lyme disease.'
    ],
    disposition: 'Home.',
    sources: [
      { label: 'NICE NG182: Insect bites and stings, antimicrobial prescribing', url: 'https://www.nice.org.uk/guidance/ng182/chapter/Recommendations' },
      { label: 'PCDS: Papular urticaria (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/papular-urticaria' },
      { label: 'DermNet: Papular urticaria (photos)', url: 'https://dermnetnz.org/topics/papular-urticaria' }
    ]
  },
  {
    id: 'erythema-migrans',
    name: 'Erythema migrans',
    aka: 'Lyme disease rash',
    level: 'common',
    ages: ['child', 'adult'],
    patterns: ['ring'],
    image: 'images/erythema-migrans.jpg',
    credit: 'James Gathany, CDC, Public domain, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Bullseye_rash_linked_to_Lyme_disease.jpg',
    oneLine: 'A slowly expanding red ring at the site of a tick bite. Diagnose on sight and treat without a blood test.',
    recognise: [
      'A red patch that grows over days to weeks and may clear in the centre to give a ring or bull\'s-eye.',
      'It is not usually itchy, hot or painful.',
      'It appears 1 to 4 weeks after the bite (range 3 days to 3 months), lasts several weeks, and is usually at the bite site. Many people do not recall a tick.',
      'A small red itchy bump that appears within hours of a bite and fades in a few days is a bite reaction, not Lyme disease.'
    ],
    darkSkin: 'The ring may look like a bruise or a faint darker patch. Measure it and ask whether it is growing.',
    mimics: ['Insect bite reaction', 'Cellulitis (hot, tender, unwell)', 'Ringworm (scaly edge, itchy)', 'Erythema multiforme', 'Granuloma annulare', 'Fixed drug eruption'],
    actions: [
      'NICE NG95: diagnose Lyme disease clinically when erythema migrans is present. Do not wait for serology.',
      'Adults and young people aged 12 and over: doxycycline 100 mg twice a day, or 200 mg once a day, for 21 days. Alternative: amoxicillin 1 g three times a day for 21 days.',
      'Children under 12: doses by age and weight are in NICE NG95 and the BNFC.',
      'Ask about facial weakness, other neurological symptoms, palpitations, fainting and joint swelling. Any of these changes the treatment and needs specialist discussion.',
      'Pregnancy: do not use doxycycline. Amoxicillin is the usual alternative; check NICE NG95 and the BNF.'
    ],
    disposition: 'Home with GP follow-up.',
    sources: [
      { label: 'NICE NG95: Lyme disease', url: 'https://www.nice.org.uk/guidance/ng95/chapter/Recommendations' },
      { label: 'PCDS: Lyme disease and erythema migrans (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/lyme-disease' },
      { label: 'DermNet: Lyme disease (photos)', url: 'https://dermnetnz.org/topics/lyme-disease' }
    ]
  },
  {
    id: 'red-legs',
    name: 'Red legs that are not cellulitis',
    aka: 'Venous eczema and lipodermatosclerosis',
    level: 'common',
    ages: ['adult'],
    patterns: ['hot', 'itchy', 'scaly'],
    image: 'images/venous-eczema.jpg',
    credit: 'Cardiologist61, Public domain, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Stasis_dermatitis_(Gravitational_eczema).jpg',
    photoNote: 'venous (stasis) eczema of both legs',
    oneLine: 'Both lower legs red, itchy and scaly in a well, afebrile older adult. Bilateral cellulitis is extremely rare.',
    recognise: [
      'Venous (gravitational) eczema: red, itchy, dry and scaly or weepy skin around the gaiter area, often on both legs, with brown staining, varicose veins and swelling.',
      'Acute lipodermatosclerosis: tender, red, warm, firm skin above the ankle, on one or both legs, in an afebrile patient. In time the leg takes on an upside-down bottle shape.',
      'Against cellulitis: both legs, itch, a long history, no fever, normal or near-normal inflammatory markers, and repeated courses of antibiotics that did not help.'
    ],
    darkSkin: 'Look for brown or purple-black staining, scale and thickening rather than redness.',
    mimics: ['Cellulitis (one leg, acute, tender, unwell)', 'Deep vein thrombosis', 'Heart failure and other causes of oedema with blistering', 'Contact allergy to dressings or creams'],
    actions: [
      'Take a temperature, compare both legs and feel for tenderness and warmth.',
      'If one leg is acutely more painful, hot and swollen, treat as cellulitis on top of eczema and consider a deep vein thrombosis.',
      'Venous eczema: plenty of emollient and a moderate or potent topical steroid ointment for a few weeks, with leg elevation.',
      'Ask the GP or community team to check foot pulses or ankle-brachial pressure index before compression is started.'
    ],
    disposition: 'Home with GP follow-up. Stop antibiotics that are not needed.',
    sources: [
      { label: 'PCDS: Gravitational (venous) eczema (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/eczema-gravitational-eczema-syn-varicose-eczema-or-stasis-dermatitis' },
      { label: 'PCDS: Cellulitis, differential diagnosis', url: 'https://www.pcds.org.uk/clinical-guidance/cellulitis-and-erysipelas' },
      { label: 'DermNet: Venous eczema (photos)', url: 'https://dermnetnz.org/topics/venous-eczema' },
      { label: 'DermNet: Lipodermatosclerosis (photos)', url: 'https://dermnetnz.org/topics/lipodermatosclerosis' }
    ]
  },
  {
    id: 'herpes-simplex',
    name: 'Herpes simplex',
    aka: 'Gingivostomatitis, cold sores, herpetic whitlow',
    level: 'common',
    ages: ['child', 'adult'],
    patterns: ['vesicle', 'mucosa', 'fever'],
    image: 'images/herpes-labialis.jpg',
    credit: 'Metju12, Public domain, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Herpes_labialis.jpg',
    oneLine: 'Grouped painful blisters on a red base. A first infection in a young child causes a very sore mouth and refusal to drink.',
    recognise: [
      'Primary gingivostomatitis: most cases are between 6 months and 5 years. Fever, swollen neck glands, red swollen bleeding gums, and many ulcers on the tongue, lips, gums and palate. Drooling and refusal to drink.',
      'Cold sore: tingling, then a cluster of small blisters at the lip border that crusts.',
      'Herpetic whitlow: painful grouped blisters on a fingertip. It looks like a bacterial pulp infection.',
      'Other sites: the face of people in contact sports, the buttock, and the eye (red painful eye with blisters on the lid).'
    ],
    darkSkin: 'The red base may not show. Look for the grouped blisters and crusts.',
    mimics: ['Hand, foot and mouth disease', 'Herpangina (ulcers at the back of the mouth only)', 'Impetigo', 'Shingles (one dermatome)', 'Bacterial paronychia or pulp infection for whitlow'],
    actions: [
      'Gingivostomatitis: assess hydration, give paracetamol or ibuprofen and fluids. NICE CKS says to consider an oral antiviral for a first episode of oral herpes in a healthy person, and for immunosuppressed people, for at least 5 days. BNFC oral aciclovir for herpes simplex: 100 mg five times a day from 1 to 23 months, 200 mg five times a day from 2 years, usually for 5 days.',
      'Do not routinely prescribe aciclovir cream or oral antivirals for ordinary cold sores in healthy people (NICE CKS).',
      'Consider admission if the patient cannot swallow because of pain and risks dehydration, or is immunosuppressed with severe infection (NICE CKS).',
      'Do not incise a herpetic whitlow. Cover it and give analgesia.',
      'Eye involvement: same-day ophthalmology.',
      'Widespread lesions on eczema: treat as eczema herpeticum.',
      'Immunosuppressed patients and newborn babies need specialist advice.'
    ],
    disposition: 'Home if drinking. Admit a child who cannot maintain hydration.',
    advice: ['No exclusion from school is needed for cold sores (UKHSA). Do not kiss babies while you have a cold sore.'],
    pitfalls: ['Genital herpes in a child under 13 means sexual abuse must be suspected (NICE CG89), unless infection clearly came from the mother at birth. Consider it at 13 to 15. Follow your safeguarding procedure the same day.'],
    sources: [
      { label: 'NICE CKS: Herpes simplex, oral', url: 'https://cks.nice.org.uk/topics/herpes-simplex-oral/' },
      { label: 'BNFC: Aciclovir', url: 'https://bnfc.nice.org.uk/drugs/aciclovir/' },
      { label: 'PCDS: Herpes simplex (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/herpes-simplex' },
      { label: 'DermNet: Herpes simplex (photos)', url: 'https://dermnetnz.org/topics/herpes-simplex' },
      { label: 'NHS: Neonatal herpes', url: 'https://www.nhs.uk/conditions/neonatal-herpes/' },
      { label: 'NICE CG89: Child maltreatment, when to suspect maltreatment in under 18s', url: 'https://www.nice.org.uk/guidance/cg89/chapter/Recommendations' }
    ]
  },
  {
    id: 'tinea',
    name: 'Ringworm and kerion',
    aka: 'Tinea of the body and scalp',
    level: 'common',
    ages: ['child', 'adult'],
    patterns: ['ring', 'scaly', 'itchy', 'lumps'],
    image: 'images/dermnet-tinea-corporis.jpg',
    whole: true,
    credit: '© DermNet, CC BY-NC-ND 4.0, shown unchanged',
    creditUrl: 'https://dermnetnz.org/topics/tinea-corporis',
    oneLine: 'An itchy ring with a scaly raised edge. A boggy, pus-studded scalp swelling in a child is a kerion, not an abscess.',
    recognise: [
      'Body: one or a few round or oval patches with a red, scaly, raised edge and clearer centre, growing slowly. One-sided or asymmetrical.',
      'After steroid cream the scale and edge fade and the rash spreads (tinea incognito).',
      'Scalp, mostly in children: patches of scale and hair loss with broken hairs or black dots, and swollen glands at the back of the neck.',
      'Kerion: a boggy, tender, inflamed scalp mass with pustules and crusting, and hair that pulls out easily.'
    ],
    darkSkin: 'The ring may be brown or grey with a scaly edge. Scalp ringworm is common in children of African and Caribbean heritage.',
    mimics: ['Discoid eczema', 'Psoriasis', 'Pityriasis rosea', 'Erythema migrans', 'Granuloma annulare (no scale)', 'Scalp abscess or impetigo for kerion'],
    actions: [
      'Body: a topical antifungal such as terbinafine or clotrimazole. Take skin scrapings first if the diagnosis is in doubt.',
      'Scalp ringworm and kerion need oral antifungal treatment for weeks, so topical treatment alone fails. Send plucked hairs and scale for mycology and arrange GP or dermatology follow-up to start treatment. A kerion can scar and leave permanent hair loss: discuss with dermatology or paediatrics promptly so that the oral antifungal is not delayed while waiting for mycology.',
      'Do not incise a kerion. Antibiotics are needed only if there is true bacterial infection on top.'
    ],
    disposition: 'Home.',
    advice: ['UKHSA: stay away from nursery or school only until treatment has started. Check pets and other family members.'],
    sources: [
      { label: 'PCDS: Tinea of the body and groin (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/tinea-corporis-body-cruris-groin-and-incognito-steroid-exacerbated' },
      { label: 'PCDS: Tinea capitis (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/tinea-capitis-scalp' },
      { label: 'DermNet: Kerion (photos)', url: 'https://dermnetnz.org/topics/kerion' },
      { label: 'UKHSA: Exclusion periods', url: 'https://www.gov.uk/government/publications/health-protection-in-schools-and-other-childcare-facilities/public-health-exclusion-periods-in-children-and-young-peoples-settings' }
    ]
  },
  {
    id: 'pityriasis-rosea',
    name: 'Pityriasis rosea',
    aka: 'Herald patch rash',
    level: 'common',
    ages: ['child', 'adult'],
    patterns: ['scaly', 'itchy', 'ring'],
    image: 'images/pityriasis-rosea.jpg',
    credit: 'Aceofhearts1968, Public domain, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Pityriasis_rosea-4.jpg',
    oneLine: 'One larger scaly patch, then many small oval ones on the trunk a few days later. Harmless and self-limiting.',
    recognise: [
      'Mostly ages 10 to 35. A herald patch comes first: a single pink-red oval patch of 2 to 5 cm with fine scale and a sharp edge.',
      'Days later, many smaller oval patches appear on the trunk and upper limbs, lying along the skin lines to give a fir-tree pattern on the back. Each has a collar of fine scale just inside its edge.',
      'The patient is well. Itch varies. The face, palms and soles are usually spared.'
    ],
    darkSkin: 'Patches may be grey, dark brown or purplish, more bumpy, and can involve the face and limbs more. They often leave dark marks.',
    mimics: ['Secondary syphilis (palms and soles involved, unwell, swollen nodes): test if there is any doubt', 'Guttate psoriasis', 'Ringworm (the herald patch)', 'Drug rash', 'Discoid eczema'],
    actions: ['Reassure. Emollient, with a moderate topical steroid if itchy.', 'Send syphilis serology in a sexually active adult when the rash is atypical or involves the palms and soles.', 'In pregnancy, tell the midwife or obstetric team.'],
    disposition: 'Home. It clears over about 6 to 10 weeks.',
    sources: [
      { label: 'PCDS: Pityriasis rosea (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/pityriasis-rosea' },
      { label: 'DermNet: Pityriasis rosea (photos)', url: 'https://dermnetnz.org/topics/pityriasis-rosea' }
    ]
  },
  {
    id: 'guttate-psoriasis',
    name: 'Guttate psoriasis',
    aka: 'Raindrop psoriasis',
    level: 'common',
    ages: ['child', 'adult'],
    patterns: ['scaly'],
    image: 'images/dermnet-guttate-psoriasis.jpg',
    whole: true,
    credit: '© DermNet, CC BY-NC-ND 4.0, shown unchanged',
    creditUrl: 'https://dermnetnz.org/topics/guttate-psoriasis',
    oneLine: 'A sudden shower of small scaly spots on the trunk a week or so after a sore throat.',
    recognise: [
      'Children and young adults. Typically 7 to 10 days after a streptococcal throat infection.',
      'Many small (under 1 cm) pink-red, slightly scaly spots, scattered like raindrops over the trunk and upper limbs.',
      'The patient is well.'
    ],
    darkSkin: 'Spots may look violet or dark brown with grey scale.',
    mimics: ['Pityriasis rosea', 'Secondary syphilis', 'Viral rash (no scale)', 'Drug rash', 'Ringworm'],
    actions: ['Reassure. Emollient, and a mild or moderate topical steroid if itchy.', 'Treat a streptococcal sore throat if it is still active.', 'Fever, pustules, skin pain or redness of most of the skin mean pustular or erythrodermic psoriasis: see those cards.'],
    disposition: 'Home with GP follow-up. It often clears by itself over weeks to a few months. Refer to dermatology if it is extensive, as light treatment works well.',
    sources: [
      { label: 'PCDS: Guttate psoriasis (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/guttate-psoriasis' },
      { label: 'DermNet: Guttate psoriasis (photos)', url: 'https://dermnetnz.org/topics/guttate-psoriasis' }
    ]
  },
  {
    id: 'molluscum',
    name: 'Molluscum contagiosum',
    aka: 'Water warts',
    level: 'common',
    ages: ['child', 'adult'],
    patterns: ['lumps'],
    image: 'images/dermnet-molluscum.jpg',
    whole: true,
    credit: '© DermNet, CC BY-NC-ND 4.0, shown unchanged',
    creditUrl: 'https://dermnetnz.org/topics/molluscum-contagiosum',
    oneLine: 'Small, smooth, pearly bumps with a central dimple in a well child. They clear without treatment.',
    recognise: [
      'Firm, dome-shaped, shiny bumps of 2 to 5 mm with a central dimple, in groups on the trunk, skin folds, limbs and face.',
      'Common in children, more numerous and longer lasting in those with eczema, and a patch of eczema often forms around them.',
      'A bump that becomes red, swollen and crusted is usually the immune response clearing it, not an infection.',
      'In adults, lesions on the genitals and lower abdomen are usually sexually acquired. Very many or large facial lesions suggest a weak immune system.'
    ],
    darkSkin: 'Bumps are skin-coloured or paler. Inflammation around them looks dark, not red.',
    mimics: ['Viral warts', 'Chickenpox', 'Folliculitis', 'Milia', 'Mpox'],
    actions: ['Reassure. No treatment is needed in most children.', 'Treat surrounding eczema with emollient and a mild steroid.', 'A lesion on the eyelid margin with a red eye needs ophthalmology review.', 'Adults with genital lesions: offer a sexual health screen.'],
    disposition: 'Home. Bumps usually clear within 12 to 18 months.',
    advice: ['No need to stay off school or swimming. Avoid sharing towels and baths, and try not to scratch.'],
    sources: [
      { label: 'PCDS: Molluscum contagiosum (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/molluscum-contagiosum' },
      { label: 'DermNet: Molluscum contagiosum (photos)', url: 'https://dermnetnz.org/topics/molluscum-contagiosum' }
    ]
  },
  {
    id: 'erythema-nodosum',
    name: 'Erythema nodosum',
    aka: 'Tender red lumps on the shins',
    level: 'common',
    ages: ['adult', 'child'],
    patterns: ['lumps', 'hot'],
    image: 'images/erythema-nodosum.jpg',
    credit: 'Doc James, CC BY-SA 4.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:EN2021.jpg',
    oneLine: 'Crops of hot, tender, red lumps on both shins that fade like bruises. Look for the cause.',
    recognise: [
      'Tender, warm, red lumps of 1 to 5 cm on the front of both lower legs, sometimes the thighs and forearms. They are easier to feel than to see.',
      'Over one to two weeks they turn purple, then yellow-green like a bruise. They do not ulcerate.',
      'Fever, malaise and aching joints are common.',
      'Causes: none found in about a third. Streptococcal throat infection, sarcoidosis, tuberculosis, inflammatory bowel disease, pregnancy, and drugs including the combined contraceptive pill and sulfonamides.'
    ],
    darkSkin: 'Lumps may look dark brown or purple from the start. Tenderness and warmth are the guide.',
    mimics: ['Cellulitis (one leg, one area)', 'Bruising, including inflicted injury in a child', 'Superficial thrombophlebitis', 'Insect bites', 'Other forms of panniculitis'],
    actions: [
      'Ask about sore throat, cough, weight loss, bowel symptoms, pregnancy, travel and new drugs.',
      'Reasonable first tests: full blood count, CRP, urea and electrolytes, liver function, a chest X-ray (for sarcoidosis and tuberculosis), a throat swab or streptococcal antibody titre, and a pregnancy test.',
      'Rest, leg elevation and an NSAID if there is no contraindication (avoid NSAIDs if inflammatory bowel disease is suspected).'
    ],
    disposition: 'Home with GP follow-up of the results. It usually settles within about 6 to 8 weeks.',
    sources: [
      { label: 'PCDS: Erythema nodosum (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/erythema-nodusum' },
      { label: 'DermNet: Erythema nodosum (photos)', url: 'https://dermnetnz.org/topics/erythema-nodosum' }
    ]
  },
  {
    id: 'gianotti-crosti',
    name: 'Gianotti-Crosti syndrome',
    aka: 'Papular acrodermatitis of childhood',
    level: 'common',
    ages: ['child'],
    patterns: ['lumps', 'macpap'],
    image: 'images/gianotti-crosti.jpg',
    credit: 'gerard cohen, Public domain, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Gianotti-Crosti.jpg',
    oneLine: 'A well young child with many firm bumps on the cheeks, bottom and outer limbs, sparing the trunk, after a viral illness.',
    recognise: [
      'Mostly ages 1 to 6, after a cold or fever. Epstein-Barr virus is the main trigger in the UK.',
      'Crops of similar-looking, firm, pink to red-purple bumps, sometimes with tiny blisters, on the face, buttocks and the outer surfaces of the arms and legs.',
      'The trunk is largely spared. Itch is mild or absent.',
      'It lasts 2 to 8 weeks.'
    ],
    darkSkin: 'Bumps may be skin-coloured or brown, not pink.',
    mimics: ['Scabies', 'Insect bites', 'Hand, foot and mouth disease', 'Molluscum', 'IgA vasculitis (does not blanch)'],
    actions: ['Reassure. No tests are needed in a well child.', 'Emollient, and an antihistamine at night if itchy.'],
    disposition: 'Home.',
    sources: [
      { label: 'PCDS: Viral exanthems (includes Gianotti-Crosti)', url: 'https://www.pcds.org.uk/clinical-guidance/viral-exanthems' },
      { label: 'DermNet: Papular acrodermatitis of childhood (photos)', url: 'https://dermnetnz.org/topics/papular-acrodermatitis-of-childhood' }
    ]
  },
  {
    id: 'nappy-rash',
    name: 'Nappy rash',
    aka: 'Napkin dermatitis, irritant nappy dermatitis, diaper rash',
    level: 'common',
    ages: ['child'],
    patterns: ['macpap', 'pustule', 'scaly'],
    oneLine: 'Red, sore skin where the nappy touches, with the skin creases spared. Look for thrush, bacterial infection and the few serious mimics.',
    recognise: [
      'Irritant nappy rash: well-defined redness with scattered small bumps on the skin that touches the nappy (buttocks, genitals, lower tummy, upper thighs). The groin creases and the cleft between the buttocks are spared.',
      'It can look glazed when new and finely scaly when it has lasted. Severe rash can erode or ulcerate, and the baby is sore and unsettled at nappy changes.',
      'Thrush (candida): sharply edged bright red patches that go into the skin creases, with small bumps or pus spots beyond the edge (satellite spots) and a rim of scale. Look in the mouth for thrush as well.',
      'Bacterial infection: marked redness with oozing, pus spots, blisters or crusts.',
      'Ask about recent diarrhoea or antibiotics, how often the nappy is changed, wipes and creams used, and what has been tried.'
    ],
    darkSkin: 'Redness may look dark brown, purple or grey. Shine, swelling, soreness and the sparing of the creases are more reliable than colour.',
    mimics: [
      'Seborrhoeic dermatitis (yellow scale, cradle cap, creases involved, baby not bothered)',
      'Atopic eczema (dry skin and rash elsewhere)',
      'Perianal streptococcal infection (bright red, sharply edged ring around the anus, painful stools)',
      'Scabies', 'Psoriasis', 'Ringworm', 'Heat rash', 'Allergic contact dermatitis',
      'Eczema herpeticum (painful uniform blisters, unwell)',
      'Staphylococcal scalded skin syndrome (tender peeling skin, fever)',
      'Kawasaki disease (peeling in the nappy area with prolonged fever)',
      'Zinc deficiency (rash around the mouth and bottom, diarrhoea, poor growth)'
    ],
    actions: [
      'No tests are needed for a typical rash. Consider a skin swab if it is severe or infection is suspected (NICE CKS).',
      'Mild redness, baby not bothered: a barrier preparation applied thinly at each nappy change, such as zinc and castor oil ointment or white soft paraffin.',
      'Inflamed and sore, aged 1 month or over: consider hydrocortisone 1% cream once a day until settled, for 7 days at most, with the barrier preparation applied a few minutes afterwards (NICE CKS).',
      'Thrush suspected or confirmed: a topical imidazole cream (clotrimazole, econazole or miconazole), and stop the barrier preparation until it has settled (NICE CKS).',
      'Bacterial infection suspected or confirmed: oral flucloxacillin for 7 days, or clarithromycin for 7 days in penicillin allergy (NICE CKS). Doses are in the BNFC.'
    ],
    disposition: 'Home with GP review if it is not settling. Refer to paediatrics the same day if the baby is unwell or febrile, the skin is blistering or peeling, or you have a safeguarding concern. CKS advises considering a paediatric dermatology referral when the diagnosis is uncertain, the rash persists despite treatment, or severe episodes keep returning.',
    advice: [
      'Leave the nappy off for as long as you can. Change it every 2 to 3 hours, and as soon as possible after it is wet or soiled.',
      'Clean with water or fragrance-free and alcohol-free wipes, and pat dry gently.',
      'Bath once a day. Avoid soap, bubble bath, lotions and talcum powder.',
      'Use a well-fitting, highly absorbent nappy. See your GP if it is no better in a few days, or sooner if the baby becomes unwell or the skin blisters.'
    ],
    pitfalls: [
      'Using a barrier cream alone when the creases are involved and there are satellite spots: that pattern is thrush and needs an antifungal.',
      'Missing a scald or burn. A sharply edged red or blistered area that does not fit the nappy pattern, or a story that does not fit, needs a safeguarding assessment.',
      'A rash that will not clear with good treatment needs another diagnosis considered, including a weak immune system (NICE CKS).'
    ],
    sources: [
      { label: 'NICE CKS: Nappy rash (last revised May 2024)', url: 'https://cks.nice.org.uk/topics/nappy-rash/' },
      { label: 'NHS: Nappy rash', url: 'https://www.nhs.uk/conditions/baby/caring-for-a-newborn/nappy-rash/' },
      { label: 'DermNet: Napkin dermatitis (photos)', url: 'https://dermnetnz.org/topics/napkin-dermatitis' }
    ],
    note: 'There is no photo on this card because any photo of nappy rash shows a baby\'s genitals. The DermNet link has pictures.'
  }
);
