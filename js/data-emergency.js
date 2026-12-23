/* EM Evidence: Rashes in the ED. Content part 1: act-now rashes.
   Every clinical line is written in our own words from the sources listed on each card.
   Doses appear only where a named UK guideline gives them; otherwise the card says BNF/BNFC. */
window.RASH_DATA = window.RASH_DATA || [];
window.RASH_DATA.push(
  {
    id: 'meningococcal',
    name: 'Meningococcal disease',
    aka: 'Fever with a non-blanching rash; meningococcal septicaemia',
    level: 'emergency',
    ages: ['child', 'adult'],
    patterns: ['nonblanch', 'fever'],
    image: 'images/meningococcal-septicaemia.jpg',
    credit: 'Глей А.І., Шкурба А.В., Public domain, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:%D0%A2%D0%B8%D0%BF%D0%BE%D0%B2%D0%B8%D0%B9_%D0%B2%D0%B8%D1%81%D0%B8%D0%BF_%D0%BD%D0%B0_%D0%BA%D0%B8%D1%81%D1%82%D1%96_%D0%BF%D1%80%D0%B8_%D0%BC%D0%B5%D0%BD%D1%96%D0%BD%D0%B3%D0%BE%D0%BA%D0%BE%D0%BA%D1%86%D0%B5%D0%BC%D1%96%D1%97.jpg',
    oneLine: 'Sepsis that can kill within hours. Purpura in an unwell patient is meningococcal until proven otherwise.',
    recognise: [
      'NICE red flags (any one means strongly suspect): non-blanching lesions larger than 2 mm (purpura); a non-blanching rash that is spreading or progressing quickly; any sign of meningitis together with a non-blanching rash.',
      'The rash may be absent, sparse, or start as a blanching pink maculopapular rash. Do not rule the disease out because there is no rash.',
      'Often non-specific at first: ill appearance, lethargy, cold hands and feet, mottled or pale skin, limb or body pain, vomiting, parent or carer concern.',
      'Young people and young adults can look well at first. Altered behaviour is easily put down to alcohol or drugs.',
      'Examine all of the skin, including the nappy area, and look in the conjunctivae and at the palate.'
    ],
    darkSkin: 'Petechiae, purpura, pallor and mottling are harder to see on brown and black skin. NICE advises checking the conjunctivae. Also look at the palms, soles and palate, and use good light.',
    mimics: [
      'Petechiae only above the nipple line after forceful coughing or vomiting in a well child (superior vena cava distribution).',
      'Viral illness with scattered petechiae (enterovirus, adenovirus, influenza).',
      'IgA vasculitis, immune thrombocytopenia (ITP), leukaemia, and inflicted injury (see those cards).',
      'Other sepsis: pneumococcus, group A streptococcus, toxic shock.'
    ],
    actions: [
      'Treat as sepsis in resus with senior help now. Use your sepsis pathway (NICE NG253 for 16 and over, NG254 for under 16s).',
      'Bloods before antibiotics if that causes no delay: blood culture, full blood count, CRP, lactate, clotting, glucose, and whole-blood PCR for meningococcus and pneumococcus.',
      'Give IV ceftriaxone without delay (NICE NG240). BNF and BNFC dose for meningococcal disease: adults and children aged 12 to 17, 2 g every 12 hours or 4 g once daily; children aged 1 month to 11 years and under 50 kg, 100 mg/kg once daily (maximum 4 g; consider two divided doses if the daily total is over 2 g). Newborn babies have different doses: use the BNFC. In severe antibiotic allergy, get infection specialist advice; NICE says consider chloramphenicol.',
      'Treat shock with fluid boluses as set out in current Resuscitation Council UK and APLS guidance, and reassess after each one.',
      'Do not do a lumbar puncture if purpura is extensive or spreading, or if there is shock, a bleeding risk or signs of raised intracranial pressure.',
      'A normal CRP or white cell count does not rule out meningococcal disease.',
      'If bacterial meningitis is strongly suspected in anyone over 3 months old, NICE NG240 advises IV dexamethasone with or just before the first antibiotic dose, without delaying the antibiotic. Do not give steroids routinely for meningococcal sepsis without meningitis.',
      'For a child aged 9 to 11 who weighs 50 kg or more, check the BNFC for the dose band.'
    ],
    disposition: 'Admit all. Early paediatric or adult critical care involvement if shocked. Notify the local health protection team urgently on clinical suspicion, as close contacts may need antibiotic prophylaxis.',
    pitfalls: [
      'Sending home a febrile child with a few petechiae without bloods, a period of observation and a senior review.',
      'Waiting for the rash to "declare itself" in a patient who already looks septic.'
    ],
    sources: [
      { label: 'BNF: Ceftriaxone', url: 'https://bnf.nice.org.uk/drugs/ceftriaxone/' },
      { label: 'BNFC: Ceftriaxone', url: 'https://bnfc.nice.org.uk/drugs/ceftriaxone/' },
      { label: 'NICE NG240: Meningitis (bacterial) and meningococcal disease (2024)', url: 'https://www.nice.org.uk/guidance/ng240/chapter/Recommendations' },
      { label: 'NICE NG143: Fever in under 5s', url: 'https://www.nice.org.uk/guidance/ng143/chapter/Recommendations' },
      { label: 'PCDS: Meningococcal septicaemia (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/meningococcal-septicaemia' },
      { label: 'DermNet: Meningococcal disease (photos)', url: 'https://dermnetnz.org/topics/meningococcal-disease' },
      { label: 'Meningitis Research Foundation', url: 'https://www.meningitis.org/' }
    ]
  },
  {
    id: 'anaphylaxis',
    name: 'Anaphylaxis',
    aka: 'Hives or swelling with airway, breathing or circulation problems',
    level: 'emergency',
    ages: ['child', 'adult'],
    patterns: ['wheal'],
    image: 'images/hives-trunk.jpg',
    credit: 'Psixtras, CC0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Hives_urticaria.jpg',
    photoNote: 'widespread hives on the trunk, the commonest skin sign',
    oneLine: 'Sudden airway, breathing or circulation problems, usually with hives, flushing or swelling. IM adrenaline first.',
    recognise: [
      'Sudden onset and rapid progression, usually within minutes of a food, drug or sting.',
      'Airway: hoarse voice, stridor, swollen tongue or throat. Breathing: wheeze, increased work of breathing, fatigue, SpO2 below 94%. Circulation: low blood pressure, signs of shock, confusion, reduced consciousness.',
      'Skin changes (itchy wheals, flushing, angioedema) are usual but can be absent or subtle.',
      'Hives alone, with normal airway, breathing and circulation, are not anaphylaxis (see Urticaria).'
    ],
    darkSkin: 'Flushing and the red flare around wheals are harder to see on brown and black skin. Feel for raised wheals and rely on the ABC findings.',
    mimics: ['Isolated urticaria or angioedema', 'Asthma attack', 'Vasovagal episode or panic attack', 'ACE inhibitor or hereditary angioedema (no wheals, poor response to adrenaline)'],
    actions: [
      'Call for help. Remove the trigger. Lie the patient flat (sitting may help breathing; left side if pregnant).',
      'IM adrenaline 1 mg/mL (1:1000) into the anterolateral mid-thigh (Resuscitation Council UK 2021): adult and child over 12 years 500 micrograms (0.5 mL); 6 to 12 years 300 micrograms (0.3 mL); 6 months to 6 years 150 micrograms (0.15 mL); under 6 months 100 to 150 micrograms (0.1 to 0.15 mL).',
      'High-flow oxygen, monitoring, IV access. Repeat IM adrenaline after 5 minutes if there is no response, and give an IV crystalloid bolus (adults 500 to 1000 mL, children 10 mL/kg).',
      'No improvement after two IM doses: follow the RCUK refractory anaphylaxis algorithm and get critical care help.',
      'Antihistamines and steroids are not first-line treatment for anaphylaxis. Send a timed mast cell tryptase as your local pathway asks.'
    ],
    disposition: 'Observe for the period that NICE NG258, RCUK and your local policy set out, which is longer after a severe reaction or more than one dose of adrenaline. Under 16s who do not meet the discharge criteria are admitted under paediatrics (NICE NG258). Discharge with adrenaline auto-injectors and training where indicated, written advice about a late (biphasic) reaction, and an allergy clinic referral.',
    sources: [
      { label: 'Resuscitation Council UK: Emergency treatment of anaphylaxis (2021)', url: 'https://www.resus.org.uk/library/additional-guidance/guidance-anaphylaxis/emergency-treatment' },
      { label: 'RCUK anaphylaxis algorithm (PDF)', url: 'https://www.resus.org.uk/sites/default/files/2021-04/Anaphylaxis%20algorithm%202021.pdf' },
      { label: 'PCDS: Acute urticaria', url: 'https://www.pcds.org.uk/clinical-guidance/urticaria-acute-and-intermittant-urticaria' },
      { label: 'DermNet: Anaphylaxis', url: 'https://dermnetnz.org/topics/anaphylaxis' },
      { label: 'NICE NG258: Anaphylaxis, assessment and referral after emergency treatment', url: 'https://www.nice.org.uk/guidance/ng258' }
    ]
  },
  {
    id: 'sjs-ten',
    name: 'Stevens-Johnson syndrome and toxic epidermal necrolysis',
    aka: 'SJS, TEN',
    level: 'emergency',
    ages: ['child', 'adult'],
    patterns: ['blister', 'mucosa', 'fever', 'drug'],
    image: 'images/sjs-mucosal.jpg',
    credit: 'James Heilman, MD, CC BY-SA 3.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Mucosal_desquamation_in_a_person_with_Stevens%E2%80%93Johnson_syndrome.jpg',
    oneLine: 'Painful skin, mucosal erosions and skin that slides off, usually days to weeks after a new drug. Stop the drug today.',
    recognise: [
      'A flu-like prodrome for a few days (fever, sore throat, sore red eyes), then tender or painful dusky red skin starting on the face and upper trunk and spreading over hours to days.',
      'Blisters and erosions merge into sheets of skin loss. Skin pain is an early warning sign.',
      'Mucosal involvement is the rule: eyes, lips and mouth, and often genitals, airway and gut.',
      'Usually starts within days to a month of a new drug; anticonvulsants can take up to 2 months. Common culprits: allopurinol, sulfonamide antibiotics (including co-trimoxazole), carbamazepine, lamotrigine, phenytoin, phenobarbital and oxicam NSAIDs.',
      'Naming is by the area of detached skin: SJS under 10% of body surface, overlap 10 to 30%, TEN over 30%. In children, herpes simplex and Mycoplasma can be triggers.'
    ],
    darkSkin: 'Early lesions may look dusky, purple or grey rather than red. Pain, mucosal erosions and skin that shears with gentle pressure matter more than colour.',
    mimics: [
      'Staphylococcal scalded skin syndrome: young child, no mucosal erosions, more superficial peeling.',
      'Erythema multiforme: raised typical targets on the hands and feet, patient much less unwell.',
      'Mycoplasma-induced rash and mucositis (RIME): marked mucositis with little skin involvement, usually a child or young adult with a cough.',
      'Pemphigus and pemphigoid, generalised fixed drug eruption, DRESS, toxic shock syndrome, burns.'
    ],
    actions: [
      'Stop every possible culprit drug now. Early withdrawal improves survival.',
      'Manage like a burn: ABCDE, warm environment, IV access through unaffected skin, fluids, analgesia, handle the skin gently and leave blister roofs on. Avoid adhesive dressings and tape.',
      'Record the percentage of body surface with detached or detachable skin, and photograph.',
      'Bloods: full blood count, urea and electrolytes, glucose, bicarbonate, liver function, CRP, clotting. Culture if febrile. SCORTEN uses age over 40, cancer, heart rate over 120, detachment over 10%, urea, glucose and bicarbonate. It was developed in adults. The British Association of Dermatologists also has a 2019 guideline for children and young people.',
      'Same-day dermatology and ophthalmology review. Involve critical care early. Do not start systemic steroids or other immune treatment in the ED without specialist advice.'
    ],
    disposition: 'Admit all. The British Association of Dermatologists guidelines advise care by a specialist multidisciplinary team, in a burns centre or ICU when skin loss is extensive. Follow your regional pathway for transfer.',
    pitfalls: ['Labelling early SJS as a simple drug rash or as conjunctivitis with mouth ulcers.', 'Continuing the culprit drug while waiting for a review.'],
    sources: [
      { label: 'BAD guideline: SJS/TEN in adults (Br J Dermatol 2016)', url: 'https://academic.oup.com/bjd/article/174/6/1194/6617016' },
      { label: 'PCDS: Drug rashes, severe (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/adverse-cutaneous-drug-reactions-severe' },
      { label: 'DermNet: SJS/TEN (photos)', url: 'https://dermnetnz.org/topics/stevens-johnson-syndrome-toxic-epidermal-necrolysis' },
      { label: 'DermNet: Reactive infectious mucocutaneous eruption', url: 'https://dermnetnz.org/topics/reactive-infectious-mucocutaneous-eruption' }
    ]
  },
  {
    id: 'nec-fasc',
    name: 'Necrotising fasciitis',
    aka: 'Necrotising soft tissue infection',
    level: 'emergency',
    ages: ['child', 'adult'],
    patterns: ['hot', 'blister', 'fever'],
    image: 'images/necrotising-fasciitis.jpg',
    credit: 'Smuszkiewicz, Trojanowska and Tomczak, CC BY 2.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Necrotizing_fasciitis_left_leg.JPEG',
    photoNote: 'advanced disease with dead skin on the day of admission; early disease can show very little',
    oneLine: 'Pain or systemic illness out of proportion to what the skin shows. A surgical emergency.',
    recognise: [
      'Early: redness with moderate to severe pain and tenderness, or a patient far sicker than the skin suggests.',
      'Then: dusky or violaceous patches within the redness, blisters (sometimes blood-filled), crepitus, numb skin, necrosis and a very toxic patient, all over a short time.',
      'A wound or portal of entry may not be visible. Group A streptococcus is the best-known cause; mixed infections also occur.',
      'In children, think of it when chickenpox lesions become very painful with spreading redness.'
    ],
    darkSkin: 'Redness and dusky change are less visible on brown and black skin. Rely on pain, warmth, swelling, tight shiny skin and the observations.',
    mimics: ['Cellulitis', 'Deep vein thrombosis', 'Compartment syndrome', 'Pyomyositis'],
    actions: [
      'Resuscitate as sepsis. Senior ED and surgical review immediately (general, orthopaedic or plastic surgery by site).',
      'Blood cultures, lactate, full blood count, CRP, urea and electrolytes, creatine kinase, clotting.',
      'Broad-spectrum IV antibiotics as your trust necrotising infection policy sets out, and microbiology advice.',
      'Do not let imaging or a normal scoring tool delay surgery when the clinical picture fits. The diagnosis is made in theatre.',
      'Mark the edge and time it. Give strong analgesia.'
    ],
    disposition: 'Theatre for urgent debridement, then critical care. PCDS quotes a mortality of up to 25%.',
    sources: [
      { label: 'PCDS: Cellulitis, erysipelas and necrotising fasciitis', url: 'https://www.pcds.org.uk/clinical-guidance/cellulitis-and-erysipelas' },
      { label: 'NICE NG141: Cellulitis and erysipelas', url: 'https://www.nice.org.uk/guidance/ng141/chapter/Recommendations' },
      { label: 'DermNet: Necrotising fasciitis (photos)', url: 'https://dermnetnz.org/topics/necrotising-fasciitis' }
    ]
  },
  {
    id: 'toxic-shock',
    name: 'Toxic shock syndrome',
    aka: 'Staphylococcal or streptococcal TSS',
    level: 'emergency',
    ages: ['child', 'adult'],
    patterns: ['redall', 'fever', 'mucosa'],
    image: 'images/toxic-shock.jpg',
    credit: 'Koizumi et al., Cureus 2025, CC BY 4.0, cropped',
    creditUrl: 'https://doi.org/10.7759/cureus.78573',
    photoNote: 'a young child with red skin of the head and trunk on admission, then peeling of the lips and arm',
    oneLine: 'Fever, shock and a widespread sunburn-like or sandpaper rash. Look for the source.',
    recognise: [
      'High fever, muscle aches, vomiting or diarrhoea, confusion, then hypotension and multi-organ failure, coming on fast.',
      'Widespread flat red rash like sunburn, or rough like sandpaper. Red eyes, lips and tongue can occur. The skin, especially palms and soles, peels one to two weeks later.',
      'Sources: retained tampon or menstrual cup, wounds, burns (including small burns in children), surgical sites, skin infections, nasal packs, and after childbirth. Sometimes no source is found.'
    ],
    darkSkin: 'The diffuse redness may be faint or look like a darkening of the normal skin tone. Feel for the sandpaper texture and warmth and look at the lips, tongue, palms and soles.',
    mimics: ['Meningococcal sepsis', 'Scarlet fever (not shocked)', 'Kawasaki disease', 'SJS/TEN', 'DRESS', 'Staphylococcal scalded skin syndrome'],
    actions: [
      'Resuscitate as septic shock with senior and critical care help.',
      'Find and remove the source: remove a tampon or packing, examine wounds and burns under their dressings, and ask surgeons to drain or debride.',
      'Blood cultures and swabs from the suspected source. Lactate, full blood count, urea and electrolytes, liver function, creatine kinase, clotting.',
      'IV antibiotics as your trust policy for toxic shock sets out (these usually include an agent that suppresses toxin production). Discuss with microbiology.'
    ],
    disposition: 'Admit to critical care. Invasive group A streptococcal infection is notifiable.',
    sources: [
      { label: 'NHS: Toxic shock syndrome', url: 'https://www.nhs.uk/conditions/toxic-shock-syndrome/' },
      { label: 'NICE NG253: Suspected sepsis in people aged 16 or over', url: 'https://www.nice.org.uk/guidance/ng253' },
      { label: 'NICE NG254: Suspected sepsis in under 16s', url: 'https://www.nice.org.uk/guidance/ng254' }
    ],
    note: 'The source and antibiotic points on this card are standard emergency practice written from general knowledge. The only source read for it was the NHS page.'
  },
  {
    id: 'ssss',
    name: 'Staphylococcal scalded skin syndrome',
    aka: 'SSSS, Ritter disease',
    level: 'emergency',
    ages: ['child', 'adult'],
    patterns: ['blister', 'redall', 'fever'],
    image: 'images/dermnet-ssss.jpg',
    whole: true,
    credit: '© Te Whatu Ora via DermNet, CC BY-NC-ND 4.0, shown unchanged',
    creditUrl: 'https://dermnetnz.org/topics/staphylococcal-scalded-skin-syndrome',
    photoNote: 'red skin that wrinkles and peels in thin sheets',
    oneLine: 'A young child with tender red skin that blisters and peels in sheets, with the mouth spared.',
    recognise: [
      'Mostly children under 5, especially neonates. Rare in adults, where it suggests kidney failure or immunosuppression and carries a high mortality.',
      'Fever and irritability, then widespread redness, worse in the flexures and around the mouth, followed by fragile blisters and superficial peeling that leaves moist red skin.',
      'Nikolsky sign positive: gentle rubbing makes the top layer of skin slide off.',
      'The starting infection (skin, nose, throat, umbilicus, eye) can be small or unnoticed.',
      'The inside of the mouth is not eroded. This is the key difference from SJS/TEN.'
    ],
    darkSkin: 'Redness may be subtle. Look for tenderness when the child is handled, crusting around the mouth and eyes, and skin that wrinkles or shears.',
    mimics: ['SJS/TEN (mucosal erosions, drug history)', 'Bullous impetigo (localised)', 'Scald or inflicted burn', 'Toxic shock syndrome', 'Kawasaki disease'],
    actions: [
      'IV antibiotics that cover Staphylococcus aureus, as your paediatric antimicrobial guideline and the BNFC set out.',
      'Analgesia, fluids (losses are higher than they look), keep warm, handle gently, non-adherent dressings.',
      'Swab likely sources (nose, throat, umbilicus, any skin lesion). Swabs of the blistered skin are often negative because a toxin causes the peeling.'
    ],
    disposition: 'Admit under paediatrics with same-day dermatology advice. PCDS notes that children usually heal within 5 to 7 days of starting treatment.',
    sources: [
      { label: 'PCDS: Staphylococcal scalded skin syndrome (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/staphylococcal-scalded-skin-syndrome' },
      { label: 'DermNet: SSSS (photos)', url: 'https://dermnetnz.org/topics/staphylococcal-scalded-skin-syndrome' }
    ]
  },
  {
    id: 'eczema-herpeticum',
    name: 'Eczema herpeticum',
    aka: 'Widespread herpes simplex on eczema',
    level: 'emergency',
    ages: ['child', 'adult'],
    patterns: ['vesicle', 'fever', 'itchy'],
    image: 'images/eczema-herpeticum.jpg',
    credit: 'Mohammad2018, CC BY-SA 4.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Eczema_herpitcum.jpg',
    oneLine: 'Eczema that suddenly becomes painful, with clusters of small punched-out erosions. Start aciclovir now.',
    recognise: [
      'Areas of rapidly worsening, painful eczema.',
      'Clustered blisters that look like early cold sores, then uniform punched-out erosions of 1 to 3 mm that may merge and crust.',
      'Most often the face and neck. New crops appear over 7 to 10 days and can become widespread.',
      'Fever, lethargy or distress may be present. Ask about cold sores in the family.',
      'It can also complicate other broken skin, such as burns.'
    ],
    darkSkin: 'The surrounding redness may not show. Look for the monomorphic punched-out erosions, which can appear as small dark, grey or pink craters.',
    mimics: ['Bacterially infected eczema or impetigo (golden crusts, lesions of different sizes)', 'Chickenpox', 'Eczema coxsackium (hand, foot and mouth on eczema)'],
    actions: [
      'Start systemic aciclovir immediately on suspicion and get same-day dermatology advice (NICE CG57). IV if the patient is unwell, the rash is widespread, the patient is very young or immunosuppressed, or tablets are not tolerated. Dose from the BNF or BNFC.',
      'Skin around the eyes involved: same-day ophthalmology as well.',
      'Viral swab for HSV PCR from the base of a fresh blister. Do not wait for the result, and remember swabs can be falsely negative.',
      'If bacterial infection is also suspected, add systemic antibiotics.',
      'Ask dermatology what to do about topical steroids and calcineurin inhibitors on the affected areas.'
    ],
    disposition: 'Low threshold to admit children. Systemic infection is uncommon but can be fatal.',
    pitfalls: ['Treating as infected eczema with flucloxacillin alone.'],
    sources: [
      { label: 'NICE CG57: Atopic eczema in under 12s', url: 'https://www.nice.org.uk/guidance/cg57/chapter/Recommendations' },
      { label: 'PCDS: Eczema herpeticum (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/eczema-eczema-herpeticum' },
      { label: 'DermNet: Eczema herpeticum (photos)', url: 'https://dermnetnz.org/topics/eczema-herpeticum' }
    ]
  },
  {
    id: 'kawasaki',
    name: 'Kawasaki disease',
    aka: 'Fever for 5 days or more in a child',
    level: 'emergency',
    ages: ['child'],
    patterns: ['macpap', 'fever', 'mucosa', 'palms'],
    image: 'images/kawasaki-strawberry-tongue.jpg',
    credit: 'Dong Soo Kim (derivative work: Natr), CC BY 2.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Kawasaki_symptoms_B.jpg',
    oneLine: 'An irritable child with 5 days of fever. Treatment prevents coronary artery aneurysms.',
    recognise: [
      'Think of it in any child with fever lasting 5 days or longer (NICE NG143). Most are under 5.',
      'Other features: red eyes on both sides without discharge; red cracked lips, strawberry tongue or red mouth and throat; red swollen hands and feet; a rash of varied appearance that is not blistering; enlarged neck lymph node.',
      'Features come and go. Ask what the parents have seen since the fever began, because signs may have settled by the time you examine.',
      'Babies under 1 year may show few features yet have a higher risk of coronary artery changes.',
      'Irritability is often out of proportion. Redness and peeling in the nappy area is a useful early clue; fingertip peeling comes later.'
    ],
    darkSkin: 'The rash and redness of the palms and soles can be faint. The lips, tongue and eyes are more reliable.',
    mimics: ['Scarlet fever', 'Measles', 'Adenovirus and other viral illness', 'Toxic shock syndrome', 'SJS', 'Drug reaction', 'Paediatric inflammatory multisystem syndrome after COVID-19'],
    actions: [
      'Discuss with paediatrics the same day.',
      'Bloods: full blood count (platelets rise in the second week), CRP, ESR, urea and electrolytes, liver function, albumin. Urine dipstick. Other tests as the paediatric team asks.',
      'Treatment is IV immunoglobulin with aspirin, started by the paediatric team. Echocardiography is arranged for every child.'
    ],
    disposition: 'Admit all suspected cases.',
    pitfalls: ['Waiting for every classical feature before referring. Incomplete Kawasaki disease is common, above all in infants.', 'Do not wait for day 5 if the features are typical. Refer when you suspect it. Redness at the BCG scar is a useful clue.'],
    sources: [
      { label: 'NICE NG143: Fever in under 5s (Kawasaki disease)', url: 'https://www.nice.org.uk/guidance/ng143/chapter/Recommendations' },
      { label: 'PCDS: Kawasaki disease (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/kawasaki-disease' },
      { label: 'DermNet: Kawasaki disease (photos)', url: 'https://dermnetnz.org/topics/kawasaki-disease' }
    ]
  },
  {
    id: 'dress',
    name: 'DRESS',
    aka: 'Drug reaction with eosinophilia and systemic symptoms; drug hypersensitivity syndrome',
    level: 'emergency',
    ages: ['child', 'adult'],
    patterns: ['macpap', 'redall', 'fever', 'drug'],
    image: 'images/dress.jpg',
    credit: 'Olsson et al., Acta Derm Venereol 2026, CC BY 4.0',
    creditUrl: 'https://doi.org/10.2340/actadv.v106.adv-2026-0767',
    photoNote: 'the rash at 5 weeks, and widespread redness with scaling at 9 weeks',
    oneLine: 'Fever, facial swelling and a widespread rash 2 to 8 weeks after a new drug, with organ involvement.',
    recognise: [
      'Late onset: usually 2 to 8 weeks after starting the drug. This is much later than an ordinary drug rash.',
      'High fever first, then a widespread measles-like rash that can become confluent, with papules and plaques. Blisters, pustules and targets can occur.',
      'Swelling of the face, and enlarged lymph nodes.',
      'Organs: hepatitis in about half, also kidney and lung involvement. Blood: eosinophilia, atypical lymphocytes.',
      'Culprits: carbamazepine, phenytoin, lamotrigine, allopurinol, sulfasalazine, minocycline, dapsone and sulfonamides.'
    ],
    darkSkin: 'Facial swelling, fever and lymph nodes are easier to detect than the colour of the rash.',
    mimics: ['Viral exanthem, glandular fever', 'Simple morbilliform drug rash (early onset, well patient, normal bloods)', 'SJS/TEN', 'Sepsis', 'Lymphoma'],
    actions: [
      'Stop the suspected drug. Symptoms can keep worsening for a time after it is stopped.',
      'Full blood count with differential and film, urea and electrolytes, liver function. Chest X-ray if there are respiratory symptoms. Add urinalysis, clotting and troponin if unwell.',
      'Discuss with the on-call dermatologist the same day. Treatment is usually a prolonged course of systemic steroids, started on specialist advice.'
    ],
    disposition: 'Admit if there is organ involvement, the rash is extensive or the patient is unwell. PCDS quotes a mortality of about 10%.',
    advice: ['Record the drug as an allergy. Close relatives have a higher risk of the same reaction.'],
    sources: [
      { label: 'PCDS: Drug rashes, severe (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/adverse-cutaneous-drug-reactions-severe' },
      { label: 'DermNet: Drug hypersensitivity syndrome (photos)', url: 'https://dermnetnz.org/topics/drug-hypersensitivity-syndrome' }
    ]
  },
  {
    id: 'erythroderma',
    name: 'Erythroderma',
    aka: 'Red all over; exfoliative dermatitis',
    level: 'emergency',
    ages: ['adult', 'child'],
    patterns: ['redall', 'scaly', 'itchy'],
    image: 'images/erythroderma.jpg',
    credit: 'Arandes-Marcocci et al., An Bras Dermatol 2020, CC BY 4.0, cropped',
    creditUrl: 'https://doi.org/10.1016/j.abd.2019.05.004',
    photoNote: 'redness and fine scale across the whole trunk',
    oneLine: 'Redness of 90% or more of the skin. The skin fails as an organ: heat, fluid and protein are lost.',
    recognise: [
      'Redness spreads quickly to nearly all of the skin, then scaling follows within days.',
      'The skin feels hot but the patient feels cold and shivers.',
      'Thickened palms and soles, swollen lymph nodes, later nail and hair changes.',
      'Causes in order of frequency: eczema, psoriasis, lymphoma and leukaemia (including Sézary syndrome), drugs, and no cause found.'
    ],
    darkSkin: 'The skin may look darker, purple, grey or brown rather than red. Widespread scaling, heat, swelling and shivering are the clues.',
    mimics: ['DRESS', 'Toxic shock syndrome', 'SSSS in children', 'Generalised pustular psoriasis'],
    actions: [
      'Check temperature, fluid status, heart rate and blood pressure. Risks are hypothermia, dehydration, high-output heart failure and infection.',
      'Bloods: full blood count and film, urea and electrolytes, liver function, albumin, CRP. Cultures if febrile.',
      'Keep warm. Apply a greasy emollient generously and often.',
      'Review the drug chart and stop non-essential drugs. Ask about recent steroid withdrawal in psoriasis.',
      'Discuss with the on-call dermatologist the same day. Do not start oral steroids without their advice.'
    ],
    disposition: 'Admit if systemically unwell, frail, elderly, living alone or in poor general health. Others need an urgent dermatology appointment arranged before they leave.',
    sources: [
      { label: 'PCDS: Erythroderma (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/erythroderma' },
      { label: 'DermNet: Erythroderma (photos)', url: 'https://dermnetnz.org/topics/erythroderma' }
    ]
  },
  {
    id: 'pustular',
    name: 'Generalised pustular psoriasis and AGEP',
    aka: 'Sheets of tiny pustules on red skin',
    level: 'emergency',
    ages: ['adult', 'child'],
    patterns: ['pustule', 'redall', 'fever', 'drug'],
    image: 'images/pustular-psoriasis.jpg',
    credit: 'Taiwanese Dermatological Association, CC BY-SA 4.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:%E5%85%A8%E8%BA%AB%E5%9E%8B%E8%86%BF%E7%96%B1%E6%80%A7%E4%B9%BE%E7%99%AC.jpg',
    photoNote: 'generalised pustular psoriasis',
    oneLine: 'Widespread red, sore skin studded with pinhead sterile pustules in an unwell patient.',
    recognise: [
      'Generalised pustular psoriasis: red, tender skin, then 1 to 2 mm pustules within hours, especially in the flexures and genital area. Pustules merge into lakes of pus, dry and peel, and new crops follow. Fever and malaise.',
      'Triggers: stopping oral steroids or very potent topical steroids in someone with psoriasis, pregnancy, and drugs such as lithium.',
      'Acute generalised exanthematous pustulosis (AGEP): a similar picture that starts within days of a drug, most often an antibiotic, and settles once the drug is stopped.'
    ],
    darkSkin: 'Background redness may look violet or dark brown. The pinhead pus spots and later scale are easier to see than the colour.',
    mimics: ['Bacterial folliculitis', 'Candida', 'Eczema herpeticum', 'DRESS', 'SJS/TEN'],
    actions: [
      'Treat as skin failure: observations, fluids, warmth, emollient.',
      'Bloods: full blood count, urea and electrolytes, calcium, liver function, CRP. Cultures if febrile. A bacterial swab of a pustule helps to exclude infection.',
      'Stop the suspected drug if AGEP is possible.',
      'Phone the on-call dermatologist. Do not give oral steroids for presumed psoriasis without their advice.'
    ],
    disposition: 'Usually admitted.',
    sources: [
      { label: 'PCDS: Generalised pustular psoriasis (photos)', url: 'https://www.pcds.org.uk/clinical-guidance/psoriasis-generalised-pustular-psoriasis' },
      { label: 'DermNet: Generalised pustular psoriasis', url: 'https://dermnetnz.org/topics/generalised-pustular-psoriasis' },
      { label: 'DermNet: AGEP (photos)', url: 'https://dermnetnz.org/topics/acute-generalised-exanthematous-pustulosis' }
    ]
  },
  {
    id: 'newborn',
    name: 'Blisters or pustules in a baby under 6 weeks',
    aka: 'Neonatal herpes simplex, and the harmless newborn rashes',
    level: 'emergency',
    ages: ['child'],
    patterns: ['vesicle', 'pustule'],
    image: 'images/neonatal-herpes.jpg',
    credit: 'Kapitainekavern, CC BY-SA 4.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Herpes_n%C3%A9onatal_Herpes_simplex_b.jpg',
    photoNote: 'neonatal herpes, with clustered blisters on the scalp',
    oneLine: 'Grouped blisters in a young baby are herpes simplex until proven otherwise. Most other newborn spots are harmless.',
    recognise: [
      'Worrying: grouped small blisters or erosions on the scalp, face, mouth, eyes or the part that presented first at delivery, or any blistering rash in a baby who is feeding poorly, sleepy, irritable, febrile or cold, or has seizures. Babies are most at risk in the first 6 weeks.',
      'The mother often has no history of genital herpes. A cold sore in someone who kissed the baby is another source.',
      'Also worrying: fragile blisters with crusts or peeling (bullous impetigo or SSSS), and petechiae or purpura.',
      'Usually harmless: toxic erythema of the newborn. It appears in the first few days of life, up to 2 weeks, as blotchy red patches with small bumps and pustules that move around within a day. It spares the palms and soles and the baby is completely well.',
      'Also harmless: milia (tiny white bumps) and heat rash.',
      'Also harmless: transient neonatal pustular melanosis, seen mostly in babies with black or brown skin. Fragile pus spots without redness are present at birth and wipe off to leave small brown marks with a rim of scale. The baby is well.'
    ],
    darkSkin: 'The red flare of toxic erythema is hard to see on darker skin, so only the bumps or pustules may be visible. Judge by how well the baby is.',
    actions: [
      'If herpes simplex is possible: urgent paediatric review, a full septic screen, HSV PCR from a blister swab and blood, and IV aciclovir started without waiting for results, as your neonatal guideline sets out.',
      'Any fever in a baby under 3 months needs assessment under NICE NG143, whatever the rash looks like.',
      'A well baby with typical toxic erythema needs reassurance only.',
      'Neonatal herpes is a notifiable disease in England.'
    ],
    disposition: 'Admit any baby with suspected herpes simplex, staphylococcal blistering or fever.',
    pitfalls: ['A well-looking baby with grouped blisters still needs the full herpes simplex work-up. Blisters or pus spots on the palms and soles: think of congenital syphilis and scabies, and discuss with paediatrics.'],
    sources: [
      { label: 'NHS: Neonatal herpes', url: 'https://www.nhs.uk/conditions/neonatal-herpes/' },
      { label: 'DermNet: Toxic erythema of the newborn (photos)', url: 'https://dermnetnz.org/topics/toxic-erythema-of-the-newborn' },
      { label: 'PCDS: Herpes simplex', url: 'https://www.pcds.org.uk/clinical-guidance/herpes-simplex' },
      { label: 'NICE NG143: Fever in under 5s', url: 'https://www.nice.org.uk/guidance/ng143/chapter/Recommendations' }
    ],
    note: 'The septic screen and IV aciclovir advice is standard paediatric practice written from general knowledge. No UK neonatal herpes guideline was read for this card.'
  },
  {
    id: 'orbital',
    name: 'Periorbital and orbital cellulitis',
    aka: 'Red swollen eyelid',
    level: 'emergency',
    ages: ['child', 'adult'],
    patterns: ['hot', 'fever'],
    image: 'images/periorbital-cellulitis.jpg',
    credit: 'Afrodriguezg, CC BY-SA 3.0, via Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Celulitis_Periorbitaria_(Preseptal).JPG',
    photoNote: 'periorbital (preseptal) cellulitis in an adult',
    oneLine: 'A red swollen eyelid. Pain on eye movement, a bulging eye or reduced vision means orbital cellulitis.',
    recognise: [
      'Periorbital (preseptal): red, swollen, tender eyelid. The eye itself is white, moves fully without pain and sees normally.',
      'Orbital: sudden one-sided swelling of the lids and conjunctiva with painful or restricted eye movements, a bulging eye, double vision, reduced acuity or colour vision, or an abnormal pupil. Often follows sinusitis.',
      'You must be able to open the lids and examine the eye. If you cannot, treat as orbital.'
    ],
    darkSkin: 'Redness is less visible. Compare the two sides for swelling, warmth and tenderness.',
    mimics: ['Allergic eyelid swelling or insect bite (itchy, not tender, well)', 'Stye or chalazion', 'Shingles of the forehead and eyelid', 'Dacryocystitis', 'Nephrotic syndrome when both sides are puffy and painless'],
    actions: [
      'Test acuity, colour vision, pupils, eye movements and look for proptosis. Record them.',
      'Orbital signs or an unwell patient: IV antibiotics as your trust policy sets out, bloods and culture, urgent ophthalmology and ENT review, and CT of the orbits and sinuses as they advise.',
      'Periorbital only: NICE NG141 advises considering hospital referral or specialist advice for any infection near the eyes. NICE lists co-amoxiclav as the first choice when infection is near the eyes or nose.'
    ],
    disposition: 'Admit orbital cellulitis, young children, and anyone who is unwell or cannot be examined properly. Mild periorbital cellulitis in a well older child or adult may go home on oral antibiotics, with a review in 24 to 48 hours, if your local pathway and ophthalmology agree.',
    sources: [
      { label: 'NICE NG141: Cellulitis and erysipelas', url: 'https://www.nice.org.uk/guidance/ng141/chapter/Recommendations' },
      { label: 'PCDS: Cellulitis and erysipelas', url: 'https://www.pcds.org.uk/clinical-guidance/cellulitis-and-erysipelas' }
    ]
  }
);
