/* EM Evidence: Rashes in the ED. Screens and navigation. No libraries, no network calls. */
(function () {
  'use strict';
  var REVIEWED = '23 December 2026';
  var DATA = window.RASH_DATA || [];
  var PATTERNS = window.RASH_PATTERNS || [];
  var FINDER = window.RASH_FINDER || {};
  var byId = {};
  DATA.forEach(function (r) { byId[r.id] = r; });

  var LEVELS = {
    emergency: { label: 'Act now', blurb: 'Life or sight is at risk. Start treatment and get senior help.' },
    urgent: { label: 'Same-day decision', blurb: 'Needs tests, isolation, a specialist opinion or a firm plan today.' },
    common: { label: 'Common, usually goes home', blurb: 'Recognise it, treat it, and give clear advice on when to come back.' }
  };
  var LEVEL_ORDER = ['emergency', 'urgent', 'common'];

  var view = document.getElementById('view');
  var dialog = document.getElementById('card');
  var cardTitle = document.getElementById('card-title');
  var cardBody = document.getElementById('card-body');

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]; }); }
  function list(items) { return '<ul>' + items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>'; }
  function patternOf(id) { for (var i = 0; i < PATTERNS.length; i++) if (PATTERNS[i].id === id) return PATTERNS[i]; return null; }
  function ageLabel(r) { return r.ages.length === 2 ? 'Adults and children' : (r.ages[0] === 'child' ? 'Children' : 'Adults'); }

  function picture(r, cls) {
    if (r.image) return '<img class="' + (cls || '') + (r.whole ? ' whole' : '') + '" src="' + esc(r.image) + '" alt="Example photo: ' + esc(r.photoNote || r.name) + '" loading="lazy">';
    return window.rashArt(r.patterns[0], 'Drawing: ' + (patternOf(r.patterns[0]) || {}).label);
  }
  function optionPicture(o) {
    if (o.img) return '<img' + (o.img.indexOf('dermnet-') > -1 ? ' class="whole"' : '') + ' src="' + esc(o.img) + '" alt="" loading="lazy">';
    return window.rashArt(o.art || 'macpap');
  }

  function tile(r) {
    return '<a class="tile lv-' + r.level + '" href="#/rash/' + r.id + '">' +
      '<span class="tile-pic">' + picture(r) + '</span>' +
      '<span class="tile-text"><span class="tile-name">' + esc(r.name) + '</span>' +
      '<span class="tile-line">' + esc(r.oneLine) + '</span>' +
      '<span class="chips"><span class="chip lv">' + LEVELS[r.level].label + '</span><span class="chip">' + ageLabel(r) + '</span></span></span></a>';
  }

  /* ---------- Load check ---------- */
  /* If any file failed to load, cards would silently vanish from the lists and shortlists.
     Check that every part arrived and every card named in the finder exists before showing anything. */
  function loadedFully() {
    if (typeof window.rashArt !== 'function' || !PATTERNS.length || !FINDER.start || !DATA.length) return false;
    return Object.keys(FINDER).every(function (k) {
      return FINDER[k].options.every(function (o) {
        return (!o.next || FINDER[o.next]) && (o.likely || []).concat(o.dontMiss || []).every(function (id) { return byId[id]; });
      });
    });
  }
  var complete = loadedFully();
  function renderIncomplete() {
    view.innerHTML = '<section class="panel alert-panel" role="alert"><h1>This guide did not load completely</h1>' +
      '<p>Part of the guide is missing, so no rashes are shown. Check your connection and try again. Do not wait for this guide if the patient is unwell: get senior help now.</p>' +
      '<p><button id="retry" class="btn btn-red" type="button">Try again</button></p></section>';
    document.getElementById('retry').addEventListener('click', function () { location.reload(); });
  }

  /* ---------- Start screen ---------- */
  function renderHome() {
    var flags = (window.RASH_REDFLAGS || []).map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('');
    view.innerHTML =
      '<section class="panel alert-panel"><h1>Sick first</h1>' +
      '<p>Before you name the rash, decide whether the patient is unwell. Any of these means senior review now:</p><ul class="flags">' + flags + '</ul>' +
      '<p><a class="btn btn-red" href="#/browse/level/emergency">See the rashes that need action now</a></p></section>' +
      '<section><h2>Find a rash</h2><div class="ways">' +
      '<a class="way" href="#/find"><span class="way-pic">' + window.rashArt('blanch') + '</span><span class="way-name">Step by step</span><span class="way-text">Answer a few questions with example pictures to reach a shortlist of rashes to consider.</span></a>' +
      '<a class="way" href="#/browse"><span class="way-pic">' + window.rashArt('vesicle') + '</span><span class="way-name">By what it looks like</span><span class="way-text">Pick an appearance, an age group or a feature such as fever or itch.</span></a>' +
      '<a class="way" href="#/browse/search"><span class="way-pic">' + window.rashArt('ring') + '</span><span class="way-name">By name</span><span class="way-text">Search all ' + DATA.length + ' rashes, including other names and abbreviations.</span></a>' +
      '<a class="way" href="#/reference"><span class="way-pic">' + window.rashArt('scaly') + '</span><span class="way-name">Describe and refer</span><span class="way-text">The words to use, what to write, darker skin, and time off school.</span></a>' +
      '</div></section>' +
      '<section><h2>Five questions for any rash</h2><ol class="steps">' +
      '<li><strong>Is the patient sick?</strong> Observations, hydration, behaviour. Treat sepsis and anaphylaxis before naming the rash.</li>' +
      '<li><strong>Does it blanch?</strong> Non-blanching spots with fever are meningococcal disease until proven otherwise.</li>' +
      '<li><strong>Is the skin failing?</strong> Skin pain, blisters, peeling, or redness of nearly all the skin.</li>' +
      '<li><strong>Are the mouth, eyes or genitals involved?</strong> Erosions point to SJS/TEN, herpes and hand, foot and mouth disease. Red eyes and lips without erosions point to Kawasaki disease and measles.</li>' +
      '<li><strong>What is the story?</strong> New medicines in the last 8 weeks, contacts, travel, immunisations, immune status, pregnancy, and who else is itching.</li>' +
      '</ol></section>';
    /* By name promises a search of every rash, so clear any filters left from an earlier visit. */
    view.querySelector('.way[href="#/browse/search"]').addEventListener('click', function () { state.q = ''; state.age = 'all'; state.pattern = ''; state.level = ''; });
  }

  /* ---------- Step-by-step finder ---------- */
  function renderFind(path) {
    var steps = path.length ? path : ['start'];
    var nodeId = steps[steps.length - 1];
    var html = '<h1 class="sr-only">Step-by-step rash finder</h1>';
    var crumbs = '<a href="#/find">Start again</a>';
    if (steps.length > 1) crumbs += ' <span aria-hidden="true">·</span> <a href="#/find/' + steps.slice(0, -1).join('/') + '">Back one step</a>';

    // A result is written as node~optionIndex at the end of the path.
    if (nodeId.indexOf('~') > -1) {
      var parts = nodeId.split('~');
      var node = FINDER[parts[0]];
      var opt = node && node.options[+parts[1]];
      if (!opt) { location.hash = '#/find'; return; }
      var likely = (opt.likely || []).map(function (id) { return byId[id]; }).filter(Boolean);
      var miss = (opt.dontMiss || []).map(function (id) { return byId[id]; }).filter(Boolean);
      html += '<p class="crumbs">' + crumbs + '</p>' +
        '<section class="panel"><p class="eyebrow">You chose</p><h2>' + esc(opt.label) + '</h2>' + (opt.desc ? '<p>' + esc(opt.desc) + '</p>' : '') + '</section>' +
        '<section><h2>Most likely</h2><div class="grid">' + likely.map(tile).join('') + '</div></section>' +
        (miss.length ? '<section><h2>Do not miss</h2><p class="muted">Open these if anything does not fit, or the patient is more unwell than expected.</p><div class="grid">' + miss.map(tile).join('') + '</div></section>' : '') +
        '<p class="notice">This is a guide to what is most likely from the features you chose. It is not a diagnosis. If nothing fits, <a href="#/browse">browse by appearance</a> or ask a senior.</p>';
      view.innerHTML = html;
      return;
    }

    var n = FINDER[nodeId];
    if (!n) { location.hash = '#/find'; return; }
    html += (steps.length > 1 ? '<p class="crumbs">' + crumbs + '</p>' : '') +
      '<section class="panel"><p class="eyebrow">Step ' + steps.length + '</p><h2>' + esc(n.q) + '</h2>' + (n.help ? '<p>' + esc(n.help) + '</p>' : '') +
      (n.redflags ? '<ul class="flags">' + (window.RASH_REDFLAGS || []).map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' : '') + '</section>' +
      '<div class="options">' + n.options.map(function (o, i) {
        var target = o.next ? steps.concat([o.next]) : steps.concat([nodeId + '~' + i]);
        return '<a class="option" href="#/find/' + target.join('/') + '"><span class="option-pic">' + optionPicture(o) + '</span>' +
          '<span class="option-text"><span class="option-name">' + esc(o.label) + '</span>' + (o.desc ? '<span class="option-desc">' + esc(o.desc) + '</span>' : '') + '</span></a>';
      }).join('') + '</div>' +
      '<p class="muted small">Drawings show the pattern on lighter skin (left) and darker skin (right). Photos are examples only: the same rash varies between patients.</p>';
    view.innerHTML = html;
  }

  /* ---------- Browse ---------- */
  var state = { q: '', age: 'all', pattern: '', level: '' };

  /* Search: every word typed must be found. A word matches if it appears in the text,
     or if it is one letter out (two for long words) from a word in the text, so that
     'menigitis' still finds meningitis. rank() is 0 for no match; higher is better. */
  function near(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return false;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i]; var best = i;
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
        if (i > 1 && j > 1 && a.charAt(i - 1) === b.charAt(j - 2) && a.charAt(i - 2) === b.charAt(j - 1)) cur[j] = Math.min(cur[j], prev2[j - 2] + 1);
        if (cur[j] < best) best = cur[j];
      }
      if (best > max) return false;
      var prev2 = prev; prev = cur;
    }
    return prev[b.length] <= max;
  }
  function hit(word, text) {
    if (text.indexOf(word) > -1) return true;
    if (word.length < 5) return false;
    var max = word.length >= 9 ? 2 : 1, ws = text.split(/[^a-z0-9]+/);
    for (var i = 0; i < ws.length; i++) if (ws[i].length >= 4 && near(word, ws[i], max)) return true;
    return false;
  }
  var hayCache = {};
  function hay(r) {
    if (!hayCache[r.id]) {
      var pats = r.patterns.map(function (p) { var x = patternOf(p); return x ? x.label + ' ' + x.hint : ''; }).join(' ');
      hayCache[r.id] = [(r.name + ' ' + (r.aka || '')).toLowerCase(),
        (r.oneLine + ' ' + r.recognise.join(' ') + ' ' + (r.mimics || []).join(' ') + ' ' + pats + (r.patterns.indexOf('nonblanch') > -1 ? ' non-blanching petechial glass test' : '')).toLowerCase()];
    }
    return hayCache[r.id];
  }
  function rank(r) {
    if (!state.q) return 1;
    var h = hay(r), words = state.q.toLowerCase().split(/\s+/).filter(Boolean), inName = 0;
    for (var i = 0; i < words.length; i++) {
      if (hit(words[i], h[0])) inName++;
      else if (!hit(words[i], h[1])) return 0;
    }
    return 1 + inName;
  }

  function matches(r) {
    if (state.age !== 'all' && r.ages.indexOf(state.age) === -1) return false;
    if (state.pattern && r.patterns.indexOf(state.pattern) === -1) return false;
    if (state.level && r.level !== state.level) return false;
    if (state.q && rank(r) === 0) return false;
    return true;
  }

  function renderResults() {
    var out = document.getElementById('results');
    if (!out) return;
    var found = DATA.filter(matches);
    var html = '<p class="muted" role="status">' + found.length + ' of ' + DATA.length + ' rashes shown</p>';
    var named = state.q ? found.filter(function (r) { return rank(r) > 1; }) : [];
    if (named.length && named.length < found.length) {
      html += '<section class="group"><h2>Best matches by name</h2><div class="grid">' + named.map(tile).join('') + '</div></section>';
    }
    LEVEL_ORDER.forEach(function (lv) {
      var group = found.filter(function (r) { return r.level === lv; }).sort(function (a, b) { return a.name.localeCompare(b.name); });
      if (!group.length) return;
      html += '<section class="group lv-' + lv + '"><h2>' + LEVELS[lv].label + '</h2><p class="muted">' + LEVELS[lv].blurb + '</p><div class="grid">' + group.map(tile).join('') + '</div></section>';
    });
    if (!found.length) html += '<p class="notice">Nothing matches. Clear a filter, try another word, or use <a href="#/find">Step by step</a>.</p>';
    out.innerHTML = html;
  }

  function renderBrowse(focusSearch) {
    view.innerHTML =
      '<h1>Browse rashes</h1>' +
      '<div class="controls">' +
      '<label class="search"><span class="sr-only">Search by name or feature</span><input id="q" type="search" placeholder="Search, for example Kawasaki, target, sandpaper" autocomplete="off" value="' + esc(state.q) + '"></label>' +
      '<div class="seg" role="group" aria-label="Age group">' + [['all', 'All ages'], ['child', 'Children'], ['adult', 'Adults']].map(function (a) {
        return '<button type="button" data-age="' + a[0] + '" aria-pressed="' + (state.age === a[0]) + '">' + a[1] + '</button>'; }).join('') + '</div>' +
      '<div class="seg" role="group" aria-label="Urgency">' + [['', 'Any urgency'], ['emergency', 'Act now'], ['urgent', 'Same day'], ['common', 'Common']].map(function (a) {
        return '<button type="button" data-level="' + a[0] + '" aria-pressed="' + (state.level === a[0]) + '">' + a[1] + '</button>'; }).join('') + '</div>' +
      '</div>' +
      '<h2 class="h-small">What does it look like?</h2>' +
      '<div class="patterns">' + PATTERNS.map(function (p) {
        return '<button type="button" class="pattern" data-pattern="' + p.id + '" aria-pressed="' + (state.pattern === p.id) + '"><span class="pattern-pic">' + window.rashArt(p.art) + '</span><span class="pattern-name">' + esc(p.label) + '</span><span class="pattern-hint">' + esc(p.hint) + '</span></button>'; }).join('') + '</div>' +
      '<div id="results"></div>';
    renderResults();
    var q = document.getElementById('q');
    q.addEventListener('input', function () { state.q = q.value.trim(); renderResults(); });
    if (focusSearch) q.focus();
    view.querySelectorAll('[data-age]').forEach(function (b) { b.addEventListener('click', function () { state.age = b.dataset.age; press('[data-age]', b); renderResults(); }); });
    view.querySelectorAll('[data-level]').forEach(function (b) { b.addEventListener('click', function () { state.level = b.dataset.level; press('[data-level]', b); renderResults(); }); });
    view.querySelectorAll('[data-pattern]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.pattern = state.pattern === b.dataset.pattern ? '' : b.dataset.pattern;
        view.querySelectorAll('[data-pattern]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.pattern === state.pattern)); });
        renderResults();
        if (state.pattern) document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }
  function press(sel, on) { view.querySelectorAll(sel).forEach(function (x) { x.setAttribute('aria-pressed', String(x === on)); }); }

  /* ---------- Reference ---------- */
  function renderReference() {
    function table(rows, heads) {
      return '<div class="table-wrap"><table><thead><tr><th>' + heads[0] + '</th><th>' + heads[1] + '</th></tr></thead><tbody>' +
        rows.map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</tbody></table></div>';
    }
    view.innerHTML =
      '<h1>Describe and refer</h1>' +
      '<section class="panel"><h2>Describe a rash in six lines</h2><ol class="steps">' +
      '<li><strong>Where.</strong> Sites, one side or both, and the pattern: flexures, extensor surfaces, sun-exposed skin, a dermatome, palms and soles.</li>' +
      '<li><strong>What.</strong> The main type of spot, using the words below, and its size in millimetres.</li>' +
      '<li><strong>Colour and blanching.</strong> Does it fade with pressure? State the patient\'s skin tone.</li>' +
      '<li><strong>Surface and feel.</strong> Scale, crust, weeping, blisters, warmth, tenderness, sandpaper texture, skin that shears.</li>' +
      '<li><strong>Mouth, eyes, genitals, scalp, nails and lymph nodes.</strong></li>' +
      '<li><strong>The patient.</strong> Observations, fever, pain, itch, percentage of skin involved, and how fast it is changing.</li></ol>' +
      '<p class="muted">Example: "Well 4-year-old. Symmetrical, raised, non-blanching purple spots of 3 to 8 mm over the buttocks and backs of both legs. No mucosal lesions. Both ankles swollen. Afebrile, normal observations, blood pressure 96/58, urine dipstick negative."</p></section>' +

      '<section><h2>The words to use</h2>' + table(window.RASH_TERMS || [], ['Term', 'Meaning']) + '</section>' +

      '<section class="panel"><h2>Rashes on brown and black skin</h2><ul>' +
      '<li>Redness is often hard to see. Inflamed skin may look purple, grey, dark brown or simply darker than the skin around it.</li>' +
      '<li>Use touch: warmth, swelling, tenderness, raised bumps and a sandpaper texture do not depend on colour.</li>' +
      '<li>For petechiae, pallor and cyanosis, check the conjunctivae, lips, tongue, palate, palms, soles and nail beds. NICE advises looking in the conjunctivae when checking for a meningococcal rash.</li>' +
      '<li>Ask the patient or parent what has changed. They know the usual colour of the skin.</li>' +
      '<li>Rashes commonly leave darker or paler marks for months. This is not scarring.</li>' +
      '<li>Photo libraries that show a range of skin tones: <a href="https://dftbskindeep.com/" target="_blank" rel="noopener">Skin Deep (Don\'t Forget the Bubbles)</a>, <a href="https://www.blackandbrownskin.co.uk/mindthegap" target="_blank" rel="noopener">Mind the Gap</a>, <a href="https://www.pcds.org.uk/clinical-guidance/black-skin-clinical-variations" target="_blank" rel="noopener">PCDS skin of colour</a> and <a href="https://dermnetnz.org/topics/skin-conditions-in-skin-of-colour" target="_blank" rel="noopener">DermNet skin of colour</a>.</li></ul></section>' +

      '<section class="panel"><h2>Before you phone dermatology</h2><ul>' +
      '<li>Observations, and whether the patient looks unwell.</li><li>Your six-line description, with the percentage of skin involved.</li>' +
      '<li>Mouth, eye and genital findings.</li><li>Every medicine started in the last 8 weeks, with dates, including over-the-counter and herbal products.</li>' +
      '<li>Past skin disease, immune status, pregnancy.</li><li>Blood results, where taken: full blood count with eosinophils, kidney and liver function, CRP.</li>' +
      '<li>Photographs taken and stored under your trust policy, with consent: one of the whole area, one close up, in good light with a scale.</li></ul></section>' +

      '<section><h2>Time away from nursery, school or work</h2><p class="muted">From the UK Health Security Agency table of exclusion periods. Children who feel unwell stay at home whatever the table says.</p>' +
      table(window.RASH_EXCLUSION || [], ['Infection', 'Stay away']) +
      '<p class="small"><a href="https://www.gov.uk/government/publications/health-protection-in-schools-and-other-childcare-facilities/public-health-exclusion-periods-in-children-and-young-peoples-settings" target="_blank" rel="noopener">UKHSA: Public health exclusion periods in children and young people\'s settings</a></p></section>' +

      '<section class="panel"><h2>Rash illness and pregnancy</h2><ul>' +
      '<li>Ask every patient with chickenpox, shingles, measles, rubella or slapped cheek whether they have been near anyone who is pregnant.</li>' +
      '<li>A pregnant woman with a rash illness, or in contact with one, should be assessed under the UKHSA guidance on viral rash in pregnancy. Phone obstetrics or the infection team the same day.</li>' +
      '<li>Parvovirus (slapped cheek) in the first 20 weeks can cause fetal anaemia and loss. Chickenpox in pregnancy risks pneumonia in the mother and harm to the baby. Rubella in early pregnancy causes birth defects.</li>' +
      '<li><a href="https://www.gov.uk/government/publications/viral-rash-in-pregnancy" target="_blank" rel="noopener">UKHSA: Viral rash in pregnancy</a></li></ul></section>' +

      '<section class="panel"><h2>Notifiable rash illnesses</h2><p>In England, tell the local health protection team on clinical suspicion of measles, rubella, scarlet fever, invasive group A streptococcal disease, meningococcal septicaemia, acute meningitis and mpox. Do not wait for laboratory confirmation.</p>' +
      '<p class="small"><a href="https://www.gov.uk/guidance/notifiable-diseases-and-causative-organisms-how-to-report" target="_blank" rel="noopener">UKHSA: Notifiable diseases and how to report</a></p></section>' +

      '<section><h2>Main sources</h2><ul>' +
      '<li><a href="https://www.pcds.org.uk/clinical-a-z-list" target="_blank" rel="noopener">Primary Care Dermatology Society: clinical A to Z</a></li>' +
      '<li><a href="https://dermnetnz.org/" target="_blank" rel="noopener">DermNet</a></li>' +
      '<li><a href="https://www.nice.org.uk/guidance" target="_blank" rel="noopener">NICE guidance</a>, <a href="https://www.resus.org.uk/" target="_blank" rel="noopener">Resuscitation Council UK</a> and the <a href="https://www.gov.uk/government/organisations/uk-health-security-agency" target="_blank" rel="noopener">UK Health Security Agency</a></li>' +
      '<li><a href="https://www.bad.org.uk/guidelines-and-standards/clinical-guidelines/" target="_blank" rel="noopener">British Association of Dermatologists: clinical guidelines</a></li></ul>' +
      '<p class="muted">Each rash page lists the sources read for it. Text and pictures on those sites belong to their owners, so this guide summarises them in its own words and links to them for photographs.</p></section>';
  }

  /* ---------- Rash card ---------- */
  function section(title, body, cls) { return body ? '<section class="sec ' + (cls || '') + '"><h3>' + title + '</h3>' + body + '</section>' : ''; }

  function openCard(id) {
    var r = byId[id];
    if (!r) return false;
    cardTitle.textContent = r.name;
    var related = [];
    DATA.forEach(function (o) { if (o.id !== r.id && o.level !== 'common' && o.patterns[0] === r.patterns[0]) related.push(o); });
    cardBody.className = 'card-body lv-' + r.level;
    cardBody.innerHTML =
      '<p class="chips"><span class="chip lv">' + LEVELS[r.level].label + '</span><span class="chip">' + ageLabel(r) + '</span>' +
      r.patterns.map(function (p) { var pt = patternOf(p); return pt ? '<span class="chip">' + esc(pt.label) + '</span>' : ''; }).join('') + '</p>' +
      (r.aka ? '<p class="aka">' + esc(r.aka) + '</p>' : '') +
      '<p class="lead">' + esc(r.oneLine) + '</p>' +
      '<figure class="fig">' + picture(r) + '<figcaption>' + (r.image
        ? 'Example photo' + (r.photoNote ? ': ' + esc(r.photoNote) : '') + '. <a href="' + esc(r.creditUrl) + '" target="_blank" rel="noopener">' + esc(r.credit) + '</a>'
        : 'Drawing of the pattern on lighter and darker skin. Use the source links below for clinical photographs.') + '</figcaption></figure>' +
      section('How to recognise it', list(r.recognise)) +
      section('On brown and black skin', r.darkSkin ? '<p>' + esc(r.darkSkin) + '</p>' : '', 'tone') +
      section('What to do in the ED', list(r.actions), 'do') +
      section('Where the patient goes', r.disposition ? '<p>' + esc(r.disposition) + '</p>' : '') +
      section('What to tell the patient or parent', r.advice ? list(r.advice) : '') +
      section('What else it could be', r.mimics ? list(r.mimics) : '') +
      section('Common mistakes', r.pitfalls ? list(r.pitfalls) : '') +
      section('Sources and photographs', '<ul class="sources">' + r.sources.map(function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + '</a></li>'; }).join('') + '</ul>' +
        (r.note ? '<p class="note"><strong>Check before relying on this page:</strong> ' + esc(r.note) + '</p>' : '')) +
      (related.length ? section('Urgent rashes that can look similar', '<p class="links">' + related.map(function (o) { return '<a href="#/rash/' + o.id + '">' + esc(o.name) + '</a>'; }).join('') + '</p>') : '') +
      '<p class="muted small">Educational aid. Check doses in the BNF or BNFC and follow your local guidelines. Last reviewed ' + REVIEWED + '.</p>';
    if (!dialog.open) { if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open', ''); }
    cardBody.scrollTop = 0;
    document.title = r.name + ' | Rashes in the ED';
    return true;
  }

  /* Each card's history entry stores { back: steps back to its list, direct: true if opened from a direct link }.
     Closing a card goes back to the list already in the history, so browser Back does not reopen the card.
     A direct link has no list behind it, so its entry is replaced instead. */
  var leavingDirect = false;
  function markCard(first) {
    if (history.state && typeof history.state.back === 'number') return;
    history.replaceState(first ? { back: 0, direct: true } : { back: shown.back + 1, direct: shown.direct }, '');
  }
  var shown = { back: 0, direct: false };
  function closeCard() {
    if (dialog.open) dialog.close();
  }
  dialog.addEventListener('close', function () {
    document.title = 'Rashes in the ED: adults and children | EM Evidence';
    if (location.hash.indexOf('#/rash/') !== 0) return;
    if (shown.direct && !shown.back) { history.replaceState(null, '', rendered); shown = { back: 0, direct: false }; }
    else { leavingDirect = shown.direct; history.go(-shown.back); }
  });
  document.getElementById('card-close').addEventListener('click', closeCard);
  dialog.addEventListener('click', function (e) { if (e.target === dialog) closeCard(); });

  /* ---------- Router ---------- */
  function setTab(name) {
    document.querySelectorAll('.tabs a').forEach(function (a) {
      if (a.dataset.tab === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }
  var rendered = '';
  function route() {
    if (!complete) { renderIncomplete(); return; }
    var parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    var top = parts[0] || 'home';
    if (top === 'rash') {
      if (leavingDirect) { leavingDirect = false; history.replaceState(null, '', rendered); shown = { back: 0, direct: false }; return; }
      var first = !rendered;
      if (first) { renderHome(); setTab('home'); rendered = '#/'; }
      if (!openCard(parts[1])) { location.hash = '#/'; return; }
      markCard(first);
      shown = history.state;
      return;
    }
    leavingDirect = false;
    shown = { back: 0, direct: false };
    if (dialog.open) dialog.close();
    /* Leaving a card returns to the list already on screen: keep the reader's place. */
    if ((location.hash || '#/') === rendered) return;
    rendered = location.hash || '#/';
    if (top === 'find') { setTab('find'); renderFind(parts.slice(1)); }
    else if (top === 'browse') {
      if (parts[1] === 'level' && LEVELS[parts[2]]) { state.level = parts[2]; state.pattern = ''; state.q = ''; state.age = 'all'; }
      if (parts[1] === 'pattern' && patternOf(parts[2])) { state.pattern = parts[2]; }
      setTab('browse'); renderBrowse(parts[1] === 'search');
    }
    else if (top === 'reference') { setTab('reference'); renderReference(); }
    else { setTab('home'); renderHome(); }
    window.scrollTo(0, 0);
    if (!(top === 'browse' && parts[1] === 'search')) document.getElementById('main').focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', route);

  /* The router reads the hash, so "Skip to content" moves focus without changing it. */
  document.querySelector('.skip').addEventListener('click', function (e) {
    e.preventDefault();
    var main = document.getElementById('main');
    main.focus({ preventScroll: true });
    main.scrollIntoView();
  });

  /* ---------- Theme, footer ---------- */
  document.getElementById('theme-toggle').addEventListener('click', function () {
    var dark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
  });
  document.getElementById('reviewed').textContent = REVIEWED;
  document.getElementById('year').textContent = new Date().getFullYear();
  document.getElementById('credits').innerHTML = DATA.filter(function (r) { return r.image; }).map(function (r) {
    return '<li>' + esc(r.name) + ': <a href="' + esc(r.creditUrl) + '" target="_blank" rel="noopener">' + esc(r.credit) + '</a></li>';
  }).join('');

  route();
})();
