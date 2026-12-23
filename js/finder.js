/* EM Evidence: Rashes in the ED. Step-by-step finder, appearance groups and reference tables.
   Each option either leads to another question (next) or ends in a shortlist (likely / dontMiss). */
window.RASH_PATTERNS = [
  { id: 'nonblanch', label: 'Does not fade when pressed', hint: 'Petechiae, purpura, bruises', art: 'nonblanch' },
  { id: 'macpap', label: 'Flat spots and small bumps', hint: 'Blotchy, measles-like, widespread', art: 'macpap' },
  { id: 'vesicle', label: 'Small blisters or crusts', hint: 'Fluid-filled spots under 5 mm, scabs', art: 'vesicle' },
  { id: 'blister', label: 'Large blisters or peeling skin', hint: 'Bullae, raw areas, skin sliding off', art: 'blister' },
  { id: 'pustule', label: 'Pus spots', hint: 'Yellow or white heads', art: 'pustule' },
  { id: 'wheal', label: 'Wheals or swelling', hint: 'Hives, puffy lips or eyelids', art: 'wheal' },
  { id: 'hot', label: 'Red, hot, tender area', hint: 'One region, painful to touch', art: 'hot' },
  { id: 'scaly', label: 'Dry or scaly patches', hint: 'Flaking, rough, often itchy', art: 'scaly' },
  { id: 'ring', label: 'Rings and targets', hint: 'Circles, bull\'s-eyes', art: 'ring' },
  { id: 'lumps', label: 'Firm bumps or lumps', hint: 'Solid, not fluid-filled', art: 'lumps' },
  { id: 'redall', label: 'Red all over', hint: 'Most of the skin involved', art: 'redall' },
  { id: 'palms', label: 'Palms and soles involved', hint: 'A short and useful list', art: 'palms' },
  { id: 'mucosa', label: 'Mouth, eyes or genitals sore', hint: 'Erosions, ulcers, red eyes', art: 'mucosa' },
  { id: 'itchy', label: 'Very itchy', hint: 'Scratching, poor sleep', art: 'itchy' },
  { id: 'fever', label: 'With fever', hint: 'Rash in a febrile patient', art: 'fever' },
  { id: 'drug', label: 'After a new medicine', hint: 'Started in the last 8 weeks', art: 'drug' }
];

window.RASH_REDFLAGS = [
  'Looks unwell, or abnormal observations for age (fast heart rate, fast breathing, low blood pressure, prolonged capillary refill, drowsy or confused)',
  'Spots that do not fade when pressed, in anyone with a fever or who is unwell',
  'Skin that hurts, blisters widely, peels or slides off',
  'Sore or eroded mouth, eyes or genitals with a rash',
  'Redness of nearly all the skin',
  'A hot, red area with severe pain, a dusky colour or rapid spread',
  'Swelling of the tongue or throat, voice change, wheeze or faintness',
  'Fever for 5 days or more in a child',
  'Fever (38°C or higher) in a baby under 3 months',
  'Any blisters or pus spots in a baby under 6 weeks',
  'A weak immune system, pregnancy, or a new medicine in the last 8 weeks alongside any of the above'
];

window.RASH_FINDER = {
  start: {
    q: 'First, check for red flags',
    help: 'Take a full set of observations and look at all of the skin, the mouth and the eyes before deciding.',
    redflags: true,
    options: [
      { label: 'A red flag is present, or I am not sure', desc: 'Go to the rashes that need action now', art: 'alert', next: 'sick' },
      { label: 'No red flags. The patient is well', desc: 'Work through what the rash looks like', art: 'ok', next: 'blanch' }
    ]
  },
  sick: {
    q: 'Which of these fits best?',
    help: 'Start treatment and call for senior help while you work out the cause.',
    options: [
      { label: 'Spots that do not fade when pressed', desc: 'Petechiae or purpura with fever or illness', art: 'nonblanch', likely: ['meningococcal'], dontMiss: ['toxic-shock', 'iga-vasculitis', 'vasculitis-adult', 'bruising-safeguarding'] },
      { label: 'Fever and unwell with a blotchy rash that fades', desc: 'Sepsis can start with a rash that blanches, or with no rash', art: 'macpap', likely: ['meningococcal', 'toxic-shock'], dontMiss: ['measles', 'kawasaki', 'scarlet-fever', 'dress'] },
      { label: 'Painful skin, blisters or peeling', desc: 'Often with a sore mouth or sore eyes', art: 'blister', next: 'sickblister' },
      { label: 'Red all over', desc: 'Most of the skin red, with or without scale or pus spots', art: 'redall', likely: ['erythroderma', 'toxic-shock', 'dress'], dontMiss: ['sjs-ten', 'ssss', 'pustular', 'kawasaki', 'scarlet-fever'] },
      { label: 'A hot, red, very painful area', desc: 'Pain out of proportion, dusky skin, fast spread', art: 'hot', likely: ['nec-fasc'], dontMiss: ['cellulitis', 'orbital'] },
      { label: 'Hives or swelling with breathing or circulation problems', desc: 'Sudden onset', art: 'wheal', likely: ['anaphylaxis'], dontMiss: ['angioedema'] },
      { label: 'Child with fever for 5 days or more', desc: 'Red eyes, red lips or tongue, red hands and feet', img: 'images/kawasaki-strawberry-tongue.jpg', likely: ['kawasaki'], dontMiss: ['measles', 'scarlet-fever', 'toxic-shock', 'meningococcal', 'sjs-ten'] },
      { label: 'Baby under 3 months with fever, or under 6 weeks with blisters or pus spots', desc: 'Needs paediatric assessment today', art: 'vesicle', likely: ['newborn'], dontMiss: ['ssss', 'meningococcal'] },
      { label: 'Fever and rash weeks after a new medicine', desc: 'Swollen face, swollen glands', art: 'drug', likely: ['dress'], dontMiss: ['sjs-ten', 'pustular'] },
      { label: 'Small punched-out sores on eczema', desc: 'Painful, spreading over days', img: 'images/eczema-herpeticum.jpg', likely: ['eczema-herpeticum'], dontMiss: ['chickenpox', 'impetigo'] }
    ]
  },
  sickblister: {
    q: 'Painful skin, blisters or peeling: which fits best?',
    options: [
      { label: 'Sore mouth, eyes or genitals, and a medicine started in the last 2 months', desc: 'Any age', img: 'images/sjs-mucosal.jpg', likely: ['sjs-ten'], dontMiss: ['dress', 'erythema-multiforme'] },
      { label: 'Young child, tender red skin, inside of the mouth normal', desc: 'Peeling in the skin folds and around the mouth', img: 'images/dermnet-ssss.jpg', likely: ['ssss'], dontMiss: ['sjs-ten', 'toxic-shock', 'bruising-safeguarding'] },
      { label: 'Blisters over a hot, swollen, very painful area', desc: 'Unwell, fast spread', art: 'hot', likely: ['nec-fasc'], dontMiss: ['cellulitis'] },
      { label: 'Sheets of tiny pus spots on red skin', desc: 'Fever, sore skin', art: 'pustule', likely: ['pustular'], dontMiss: ['dress', 'sjs-ten'] },
      { label: 'Older adult with many tense blisters', desc: 'Itchy for weeks, otherwise fairly well', art: 'blister', likely: ['blistering-adult'], dontMiss: ['sjs-ten'] }
    ]
  },
  blanch: {
    q: 'Press on the rash. Does it fade?',
    help: 'Press a clear glass on the spots, or stretch the skin between two fingers. On darker skin, check paler areas such as the palms, soles, tummy, palate and the inside of the eyelids.',
    options: [
      { label: 'It fades (blanches)', desc: 'The colour goes with pressure and returns when released', art: 'blanch', next: 'main' },
      { label: 'It does not fade', desc: 'Pinpoint red, purple or brown spots, or bruise-like patches', art: 'nonblanch', next: 'nb' }
    ]
  },
  nb: {
    q: 'Spots that do not fade: which fits best?',
    help: 'If there is fever, or the patient is unwell, treat as meningococcal disease until proven otherwise.',
    options: [
      { label: 'Fever or unwell, any age', desc: 'Or spots larger than 2 mm, or spreading', img: 'images/meningococcal-septicaemia.jpg', likely: ['meningococcal'], dontMiss: ['toxic-shock', 'petechiae-well-child'] },
      { label: 'Well child, flat pinpoint spots', desc: 'Sometimes easy bruising or nosebleeds', art: 'nonblanch', likely: ['petechiae-well-child'], dontMiss: ['meningococcal', 'bruising-safeguarding'] },
      { label: 'Child with raised purple spots on the legs and bottom', desc: 'With joint or tummy pain', img: 'images/hsp.jpg', likely: ['iga-vasculitis'], dontMiss: ['meningococcal', 'petechiae-well-child'] },
      { label: 'Adult with raised purple spots on the lower legs', desc: 'Crops over days', art: 'purpura', likely: ['vasculitis-adult'], dontMiss: ['meningococcal', 'iga-vasculitis'] },
      { label: 'Adult with flat pinpoint spots or easy bruising', desc: 'Check a full blood count, film and clotting today', art: 'nonblanch', likely: ['vasculitis-adult'], dontMiss: ['meningococcal', 'bruising-safeguarding'] },
      { label: 'Bruises or marks in a pattern, or in a baby who is not mobile', desc: 'Or a story that does not fit', art: 'bruise', likely: ['bruising-safeguarding'], dontMiss: ['petechiae-well-child'] }
    ]
  },
  main: {
    q: 'What is the main thing you see?',
    help: 'Pick the most typical single spot. Many rashes show more than one feature, so try a second route if the result does not fit.',
    options: [
      { label: 'Flat spots and small bumps', desc: 'Blotchy, widespread', art: 'macpap', next: 'mp' },
      { label: 'Small blisters or crusts', desc: 'Under 5 mm, grouped or scattered', art: 'vesicle', next: 'ves' },
      { label: 'Large blisters or peeling skin', desc: 'Bigger than 5 mm, raw areas', art: 'blister', next: 'bl' },
      { label: 'Pus spots', desc: 'Yellow or white heads', art: 'pustule', next: 'pus' },
      { label: 'Wheals or swelling', desc: 'Raised, smooth, itchy, moving around', art: 'wheal', next: 'wh' },
      { label: 'A red, hot, tender area', desc: 'One region of the body', art: 'hot', next: 'hot' },
      { label: 'Dry or scaly patches', desc: 'Flaky, rough', art: 'scaly', next: 'sc' },
      { label: 'Rings or targets', desc: 'Circles, bull\'s-eyes', art: 'ring', next: 'rg' },
      { label: 'Firm bumps or lumps', desc: 'Solid to the touch', art: 'lumps', next: 'lu' },
      { label: 'Rash in the nappy area of a baby', desc: 'Red, sore skin under the nappy', art: 'macpap', likely: ['nappy-rash'], dontMiss: ['ssss', 'kawasaki', 'scabies', 'bruising-safeguarding', 'eczema-herpeticum'] },
      { label: 'Red all over', desc: 'Most of the skin', art: 'redall', likely: ['erythroderma', 'scarlet-fever', 'drug-rash'], dontMiss: ['sjs-ten', 'toxic-shock', 'dress', 'ssss', 'kawasaki', 'pustular'] }
    ]
  },
  mp: {
    q: 'Flat spots and small bumps: which story fits best?',
    options: [
      { label: 'Cough or cold, mild fever, child is well', desc: 'Pink spots mainly on the trunk', art: 'macpap', likely: ['viral-exanthem'], dontMiss: ['meningococcal', 'kawasaki', 'measles'] },
      { label: 'Cough, runny nose, red eyes, looks ill', desc: 'Rash began on the face and spread down', art: 'measles', likely: ['measles'], dontMiss: ['kawasaki'] },
      { label: 'Sore throat, rash feels like sandpaper', desc: 'Flushed cheeks, red tongue', img: 'images/scarlet-fever.jpg', likely: ['scarlet-fever'], dontMiss: ['kawasaki', 'toxic-shock'] },
      { label: 'Bright red cheeks, lacy rash on the limbs', desc: 'Child otherwise well', img: 'images/dermnet-slapped-cheek.jpg', likely: ['slapped-cheek'], dontMiss: [] },
      { label: 'Toddler: rash came out as a 3-day fever settled', desc: 'Mostly on the trunk', art: 'macpap', likely: ['roseola'], dontMiss: ['measles', 'kawasaki'] },
      { label: 'Fever for 5 days or more', desc: 'Red eyes, lips, hands or feet', img: 'images/kawasaki-strawberry-tongue.jpg', likely: ['kawasaki'], dontMiss: ['measles', 'scarlet-fever'] },
      { label: 'New medicine in the last 2 weeks, itchy, patient well', desc: 'Measles-like rash from the trunk outwards', art: 'drug', likely: ['drug-rash'], dontMiss: ['dress', 'sjs-ten'] },
      { label: 'New medicine 2 to 8 weeks ago, fever, swollen face', desc: 'Swollen glands, feels ill', art: 'drug', likely: ['dress'], dontMiss: ['sjs-ten', 'erythroderma'] },
      { label: 'Adult, not itchy, palms and soles involved', desc: 'Or recent sexual risk, sore throat and swollen glands', art: 'palms', likely: ['syphilis-hiv'], dontMiss: ['pityriasis-rosea', 'drug-rash'] },
      { label: 'Firm bumps on the cheeks, bottom and limbs of a young child', desc: 'Trunk spared, child well', art: 'lumps', likely: ['gianotti-crosti'], dontMiss: ['scabies'] }
    ]
  },
  ves: {
    q: 'Small blisters or crusts: which fits best?',
    options: [
      { label: 'Itchy crops on the trunk, spots at different stages', desc: 'Red spots, blisters and scabs together', img: 'images/dermnet-chickenpox.jpg', likely: ['chickenpox'], dontMiss: ['eczema-herpeticum', 'mpox'] },
      { label: 'A band on one side of the body, burning pain', desc: 'Stops at the midline', art: 'band', likely: ['shingles'], dontMiss: ['herpes-simplex'] },
      { label: 'Mouth ulcers with spots on the hands, feet or bottom', desc: 'Young child', img: 'images/hand-foot-mouth.jpg', likely: ['hfmd'], dontMiss: ['herpes-simplex', 'eczema-herpeticum'] },
      { label: 'On eczema: painful, punched-out, all the same size', desc: 'Getting worse quickly', img: 'images/eczema-herpeticum.jpg', likely: ['eczema-herpeticum'], dontMiss: ['impetigo'] },
      { label: 'Golden crusts around the nose and mouth', desc: 'Or on the limbs', img: 'images/impetigo.jpg', likely: ['impetigo'], dontMiss: ['eczema-herpeticum', 'herpes-simplex'] },
      { label: 'A cluster on the lip or finger, or a very sore mouth', desc: 'Swollen bleeding gums in a young child', art: 'vesicle', likely: ['herpes-simplex'], dontMiss: ['hfmd', 'eczema-herpeticum'] },
      { label: 'Intense itch, worse at night, between the fingers', desc: 'Others at home are itching', art: 'itchy', likely: ['scabies'], dontMiss: ['eczema-flare'] },
      { label: 'Firm, deep blisters with swollen glands', desc: 'Genital, perianal, face, palms or soles', art: 'pustule', likely: ['mpox'], dontMiss: ['chickenpox', 'syphilis-hiv', 'herpes-simplex'] },
      { label: 'Baby under 6 weeks', desc: 'Any blisters', art: 'vesicle', likely: ['newborn'], dontMiss: ['ssss', 'impetigo'] }
    ]
  },
  bl: {
    q: 'Large blisters or peeling skin: which fits best?',
    help: 'Skin pain, a sore mouth or sore eyes, or fever with blistering is an emergency.',
    options: [
      { label: 'Skin hurts, mouth or eyes sore, new medicine', desc: 'Dusky red patches that blister and peel', img: 'images/sjs-mucosal.jpg', likely: ['sjs-ten'], dontMiss: ['dress', 'erythema-multiforme'] },
      { label: 'Young child, tender red skin that wrinkles and peels', desc: 'Inside of the mouth normal', img: 'images/dermnet-ssss.jpg', likely: ['ssss'], dontMiss: ['sjs-ten', 'bruising-safeguarding'] },
      { label: 'Older adult, tense itchy blisters, otherwise well', desc: 'Often after weeks of itch', art: 'blister', likely: ['blistering-adult'], dontMiss: ['sjs-ten', 'cellulitis'] },
      { label: 'A few floppy blisters with thin brown crusts', desc: 'Child, skin folds or trunk, well', img: 'images/impetigo.jpg', likely: ['impetigo'], dontMiss: ['ssss', 'bruising-safeguarding'] },
      { label: 'Blisters on a hot, swollen, painful limb', desc: 'Fever', art: 'hot', likely: ['cellulitis'], dontMiss: ['nec-fasc'] },
      { label: 'Itchy blisters on the lower legs or ankles', desc: 'In groups or lines, outdoors or pets', art: 'lumps', likely: ['bites'], dontMiss: ['blistering-adult'] },
      { label: 'A burn or scald pattern without a clear story', desc: 'Any age', art: 'bruise', likely: ['bruising-safeguarding'], dontMiss: ['ssss'] }
    ]
  },
  pus: {
    q: 'Pus spots: which fits best?',
    options: [
      { label: 'Sheets of pinhead pus spots on red, sore skin', desc: 'Fever, unwell', art: 'pustule', likely: ['pustular'], dontMiss: ['dress', 'eczema-herpeticum'] },
      { label: 'Pus spots that break into golden crusts', desc: 'Face or limbs, child', img: 'images/impetigo.jpg', likely: ['impetigo'], dontMiss: ['eczema-herpeticum'] },
      { label: 'Boggy, tender scalp swelling with hair loss', desc: 'Child', art: 'lumps', likely: ['tinea'], dontMiss: [] },
      { label: 'Baby in the first 2 weeks, blotchy with tiny pus spots, completely well', desc: 'Moves around from day to day', art: 'pustule', likely: ['newborn'], dontMiss: ['ssss'] },
      { label: 'Firm, deep, dimpled pus spots with swollen glands', desc: 'Genital, face, palms or soles', art: 'pustule', likely: ['mpox'], dontMiss: ['chickenpox', 'syphilis-hiv'] },
      { label: 'Infant with itchy pus spots on the soles and palms', desc: 'Family itching', art: 'palms', likely: ['scabies'], dontMiss: ['hfmd'] }
    ]
  },
  wh: {
    q: 'Wheals or swelling: which fits best?',
    help: 'Check the airway, breathing and circulation first.',
    options: [
      { label: 'Any breathing, throat or circulation problem', desc: 'Sudden onset', art: 'alert', likely: ['anaphylaxis'], dontMiss: ['angioedema'] },
      { label: 'Itchy wheals that move around and fade within a day', desc: 'Patient otherwise well', img: 'images/urticaria.jpg', likely: ['urticaria'], dontMiss: ['anaphylaxis'] },
      { label: 'Swollen lips, tongue or face with no wheals', desc: 'On an ACE inhibitor, or repeated attacks', art: 'swelling', likely: ['angioedema'], dontMiss: ['anaphylaxis'] },
      { label: 'Spots that stay in place for days, with a darker centre', desc: 'Hands and feet', art: 'ring', likely: ['erythema-multiforme'], dontMiss: ['sjs-ten'] },
      { label: 'Itchy bumps in clusters or lines', desc: 'Exposed skin', art: 'lumps', likely: ['bites'], dontMiss: ['scabies'] },
      { label: 'Older adult, itchy hive-like patches that do not move', desc: 'For weeks, blisters may follow', art: 'wheal', likely: ['blistering-adult'], dontMiss: [] }
    ]
  },
  hot: {
    q: 'A red, hot, tender area: which fits best?',
    options: [
      { label: 'Pain far worse than it looks, or very unwell', desc: 'Dusky patches, blisters, crackling under the skin', art: 'alert', likely: ['nec-fasc'], dontMiss: ['cellulitis'] },
      { label: 'One limb or one side of the face, spreading over days', desc: 'Hot, swollen, tender', art: 'hot', likely: ['cellulitis'], dontMiss: ['nec-fasc'] },
      { label: 'Around the eye', desc: 'Swollen red eyelid', art: 'eye', likely: ['orbital'], dontMiss: ['shingles'] },
      { label: 'Both lower legs, itchy, scaly, patient well', desc: 'Present for weeks or longer', art: 'scaly', likely: ['red-legs'], dontMiss: ['cellulitis'] },
      { label: 'Tender red lumps on both shins', desc: 'Fading like bruises', art: 'lumps', likely: ['erythema-nodosum'], dontMiss: ['cellulitis'] },
      { label: 'Burning pain in a band, then blisters', desc: 'One side only', art: 'band', likely: ['shingles'], dontMiss: ['cellulitis'] },
      { label: 'Swelling and itch within hours of a bite or sting', desc: 'Itch more than pain', art: 'wheal', likely: ['bites'], dontMiss: ['cellulitis', 'anaphylaxis'] },
      { label: 'A slowly growing red ring that is not hot or sore', desc: 'After time outdoors', art: 'ring', likely: ['erythema-migrans'], dontMiss: ['cellulitis'] }
    ]
  },
  sc: {
    q: 'Dry or scaly patches: which fits best?',
    options: [
      { label: 'Itchy, in the skin creases, long history', desc: 'Now redder, weepy or crusted', art: 'scaly', likely: ['eczema-flare'], dontMiss: ['eczema-herpeticum', 'scabies'] },
      { label: 'One large oval patch, then many small ones on the trunk', desc: 'Teenager or young adult, well', art: 'scaly', likely: ['pityriasis-rosea'], dontMiss: ['syphilis-hiv'] },
      { label: 'A shower of small scaly spots after a sore throat', desc: 'Child or young adult', art: 'macpap', likely: ['guttate-psoriasis'], dontMiss: ['syphilis-hiv', 'pityriasis-rosea'] },
      { label: 'A ring with a raised scaly edge', desc: 'Itchy, slowly growing', art: 'ring', likely: ['tinea'], dontMiss: ['erythema-migrans'] },
      { label: 'Both shins: red, scaly, brown staining', desc: 'Older adult, varicose veins', art: 'scaly', likely: ['red-legs'], dontMiss: ['cellulitis'] },
      { label: 'Intense itch at night, others itching', desc: 'Wrists, finger webs, waist', art: 'itchy', likely: ['scabies'], dontMiss: ['eczema-flare'] },
      { label: 'Scale and redness of nearly all the skin', desc: 'Shivering, unwell', art: 'redall', likely: ['erythroderma'], dontMiss: ['dress', 'pustular'] },
      { label: 'Scaly patch of hair loss on a child\'s scalp', desc: 'Broken hairs, swollen glands', art: 'scaly', likely: ['tinea'], dontMiss: [] }
    ]
  },
  rg: {
    q: 'Rings or targets: which fits best?',
    options: [
      { label: 'Targets with a dark centre on the hands and feet', desc: 'Each stays for days', art: 'target', likely: ['erythema-multiforme'], dontMiss: ['sjs-ten', 'kawasaki'] },
      { label: 'One smooth ring that grows over days to weeks', desc: 'Not itchy, hot or scaly', art: 'ring', likely: ['erythema-migrans'], dontMiss: ['cellulitis'] },
      { label: 'A ring with a scaly, raised edge', desc: 'Itchy', art: 'ring', likely: ['tinea'], dontMiss: ['pityriasis-rosea'] },
      { label: 'Raised itchy rings that change shape within hours', desc: 'Come and go', img: 'images/urticaria.jpg', likely: ['urticaria'], dontMiss: ['anaphylaxis', 'erythema-multiforme'] },
      { label: 'A round dusky patch that returns in the same place', desc: 'After a medicine, such as a painkiller', art: 'ring', likely: ['drug-rash'], dontMiss: ['erythema-multiforme'] },
      { label: 'Lacy, net-like pattern on the limbs of a child', desc: 'After red cheeks', img: 'images/dermnet-slapped-cheek.jpg', likely: ['slapped-cheek'], dontMiss: [] }
    ]
  },
  lu: {
    q: 'Firm bumps or lumps: which fits best?',
    options: [
      { label: 'Small pearly bumps with a central dimple', desc: 'Child, well', art: 'lumps', likely: ['molluscum'], dontMiss: [] },
      { label: 'Tender red lumps on both shins', desc: 'Fever and aching joints', art: 'lumps', likely: ['erythema-nodosum'], dontMiss: ['cellulitis', 'bruising-safeguarding'] },
      { label: 'Itchy bumps in clusters or lines', desc: 'Exposed skin, pets, travel', art: 'lumps', likely: ['bites'], dontMiss: ['scabies'] },
      { label: 'Many firm bumps on the cheeks, bottom and outer limbs', desc: 'Young child after a viral illness', art: 'lumps', likely: ['gianotti-crosti'], dontMiss: ['scabies'] },
      { label: 'Boggy, tender scalp swelling with pus spots', desc: 'Child, hair loss', art: 'lumps', likely: ['tinea'], dontMiss: [] },
      { label: 'Raised purple spots that do not fade', desc: 'Legs and bottom', art: 'purpura', likely: ['iga-vasculitis', 'vasculitis-adult'], dontMiss: ['meningococcal'] }
    ]
  }
};

window.RASH_TERMS = [
  ['Macule', 'Flat area of colour change under 1 cm. You cannot feel it.'],
  ['Patch', 'Flat area of colour change over 1 cm.'],
  ['Papule', 'Raised solid bump under 1 cm.'],
  ['Plaque', 'Raised flat-topped area over 1 cm.'],
  ['Nodule', 'Solid lump over 1 cm that extends deeper into the skin.'],
  ['Vesicle', 'Clear fluid-filled blister under 5 mm.'],
  ['Bulla', 'Fluid-filled blister over 5 mm. Tense or flaccid.'],
  ['Pustule', 'Small blister filled with pus. Not always infected.'],
  ['Wheal', 'Smooth raised swelling that lasts under 24 hours and leaves normal skin.'],
  ['Petechiae', 'Pinpoint non-blanching spots of 2 mm or less.'],
  ['Purpura', 'Non-blanching spots over 2 mm. Palpable purpura is raised and suggests vasculitis.'],
  ['Ecchymosis', 'Bruise: a larger area of bleeding into the skin.'],
  ['Erosion', 'Loss of the surface layer only. Moist, heals without a scar.'],
  ['Ulcer', 'Loss of the surface layer and at least part of the deeper layer of the skin. Heals with a scar.'],
  ['Crust', 'Dried serum, blood or pus. Golden crust suggests impetigo.'],
  ['Scale', 'Flakes of the outer skin layer.'],
  ['Excoriation', 'Scratch mark.'],
  ['Lichenification', 'Thickened skin with exaggerated lines from long-term rubbing.'],
  ['Erythema', 'Redness that blanches. On darker skin it may look purple, grey or dark brown.'],
  ['Maculopapular', 'A mix of flat and raised spots. Morbilliform means measles-like.'],
  ['Annular', 'Ring-shaped. Target (iris) lesions have concentric rings.'],
  ['Dermatomal', 'In a band on one side, following a nerve root.'],
  ['Nikolsky sign', 'Gentle sideways pressure makes the top layer of skin slide off. Seen in SJS/TEN, SSSS and pemphigus.'],
  ['Koplik spots', 'Small white spots inside the cheek early in measles.']
];

window.RASH_EXCLUSION = [
  ['Chickenpox', 'Until 5 days after the rash first appeared'],
  ['Shingles', 'Only if the rash cannot be covered and has not scabbed'],
  ['Measles', 'Until 4 days after the rash started. Health protection team to be told'],
  ['Rubella', 'Until 5 days after the rash started'],
  ['Scarlet fever and other group A streptococcal infection', 'Until 24 hours after starting antibiotics'],
  ['Impetigo', 'Until all blisters have scabbed, or 2 days after starting antibiotics'],
  ['Scabies', 'Aged 5 and under, or unable to follow advice: until 24 hours after the first treatment'],
  ['Ringworm', 'Until treatment has started'],
  ['Hand, foot and mouth disease', 'None'],
  ['Slapped cheek', 'None'],
  ['Cold sores', 'None'],
  ['Mpox', 'Until the healthcare professional confirms it is safe. Health protection team to be told'],
  ['Meningococcal disease', 'Until recovered. Health protection team to be told']
];
