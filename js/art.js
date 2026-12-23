/* EM Evidence: Rashes in the ED. Simple drawings of what each kind of spot looks like.
   Drawn for this tool (not copied from any source). Each drawing shows lighter skin on the left
   and darker skin on the right, because the same rash changes colour with skin tone. */
(function () {
  var W = 160, H = 110;
  var L = { skin: '#f3d6c2', red: '#d8473f', pale: '#f7b8ae', purple: '#7b2d5b', scale: '#ffffff', pus: '#f4e07a', fluid: '#fbe9d7' };
  var D = { skin: '#7c4a30', red: '#4f2130', pale: '#946050', purple: '#2a1026', scale: '#d9c7bd', pus: '#e8d27a', fluid: '#a8765c' };

  // Fixed spot positions (x 0-80, y 0-110) so the drawings never change between visits.
  var P = [[12, 16], [34, 12], [58, 20], [70, 40], [22, 38], [46, 44], [10, 62], [32, 68], [58, 66], [72, 86], [18, 90], [44, 92], [64, 10], [8, 40], [50, 26], [28, 54], [66, 54], [38, 82]];

  function c(x, y, r, fill, extra) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function e(x, y, rx, ry, fill, extra) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' + (extra || '') + '/>'; }

  function half(kind, t, ox) {
    var s = '', i, p;
    function at(n) { return [P[n][0] + ox, P[n][1]]; }
    switch (kind) {
      case 'macpap': case 'measles': case 'fever':
        for (i = 0; i < P.length; i++) { p = at(i); s += e(p[0], p[1], 4 + (i % 3), 3 + (i % 2), t.red, ' opacity="0.8"'); }
        break;
      case 'nonblanch':
        for (i = 0; i < P.length; i++) { p = at(i); s += c(p[0], p[1], i % 5 === 0 ? 4.5 : 1.8, t.purple); }
        break;
      case 'purpura':
        for (i = 0; i < 12; i++) { p = at(i); s += c(p[0], p[1], 3.5 + (i % 3), t.purple) + c(p[0] - 1, p[1] - 1, 1, 'rgba(255,255,255,0.25)'); }
        break;
      case 'bruise':
        s += e(24 + ox, 34, 16, 11, t.purple, ' opacity="0.55"') + e(54 + ox, 70, 18, 12, t.purple, ' opacity="0.45"') + e(30 + ox, 84, 9, 7, '#8a8a3a', ' opacity="0.45"');
        break;
      case 'vesicle': case 'band':
        var pts = kind === 'band' ? [[6, 50], [14, 54], [22, 50], [30, 55], [38, 51], [46, 56], [54, 52], [62, 56], [70, 53], [18, 60], [42, 61], [58, 61]] : [[20, 26], [28, 22], [30, 31], [22, 34], [54, 62], [62, 58], [64, 68], [55, 71], [36, 88], [14, 72], [66, 24]];
        if (kind === 'band') s += '<rect x="' + ox + '" y="42" width="80" height="26" fill="' + t.red + '" opacity="0.35"/>';
        for (i = 0; i < pts.length; i++) { s += c(pts[i][0] + ox, pts[i][1], 5.5, t.red, ' opacity="0.45"') + c(pts[i][0] + ox, pts[i][1], 3.2, t.fluid, ' stroke="rgba(0,0,0,0.25)" stroke-width="0.6"') + c(pts[i][0] + ox - 1, pts[i][1] - 1, 0.9, '#ffffff'); }
        break;
      case 'blister':
        s += e(28 + ox, 36, 20, 15, t.red, ' opacity="0.35"') + e(28 + ox, 36, 15, 11, t.fluid, ' stroke="rgba(0,0,0,0.3)" stroke-width="0.8"') + e(23 + ox, 31, 4, 2.5, '#ffffff', ' opacity="0.7"');
        s += e(54 + ox, 78, 19, 13, t.red, ' opacity="0.8"') + '<path d="M' + (38 + ox) + ' 70 q16 -10 32 0" fill="none" stroke="' + t.scale + '" stroke-width="2"/>';
        break;
      case 'pustule':
        for (i = 0; i < 14; i++) { p = at(i); s += c(p[0], p[1], 5, t.red, ' opacity="0.6"') + c(p[0], p[1], 2.4, t.pus); }
        break;
      case 'wheal': case 'swelling':
        s += e(26 + ox, 32, 22, 15, t.red, ' opacity="0.3"') + e(26 + ox, 32, 15, 9, t.pale, ' stroke="rgba(0,0,0,0.12)" stroke-width="1"');
        s += e(54 + ox, 74, 24, 17, t.red, ' opacity="0.3"') + e(54 + ox, 74, 17, 11, t.pale, ' stroke="rgba(0,0,0,0.12)" stroke-width="1"');
        s += e(16 + ox, 86, 11, 8, t.red, ' opacity="0.3"') + e(16 + ox, 86, 7, 4.5, t.pale);
        break;
      case 'hot': case 'eye':
        s += '<ellipse cx="' + (40 + ox) + '" cy="58" rx="34" ry="40" fill="' + t.red + '" opacity="0.28"/><ellipse cx="' + (40 + ox) + '" cy="58" rx="25" ry="30" fill="' + t.red + '" opacity="0.4"/><ellipse cx="' + (40 + ox) + '" cy="58" rx="14" ry="18" fill="' + t.red + '" opacity="0.5"/>';
        break;
      case 'scaly': case 'itchy':
        var pl = [[24, 30, 17, 11], [56, 66, 19, 12], [22, 86, 12, 8]];
        for (i = 0; i < pl.length; i++) {
          s += e(pl[i][0] + ox, pl[i][1], pl[i][2], pl[i][3], t.red, ' opacity="0.75"');
          for (var k = -2; k <= 2; k++) s += '<path d="M' + (pl[i][0] + ox + k * 5 - 2) + ' ' + (pl[i][1] + (k % 2) * 3) + ' l4 -2" stroke="' + t.scale + '" stroke-width="1.6" stroke-linecap="round"/>';
        }
        if (kind === 'itchy') s += '<path d="M' + (52 + ox) + ' 14 l14 18 M' + (58 + ox) + ' 12 l14 18 M' + (64 + ox) + ' 10 l14 18" stroke="' + t.red + '" stroke-width="1.4" stroke-linecap="round"/>';
        break;
      case 'ring':
        s += '<ellipse cx="' + (30 + ox) + '" cy="36" rx="18" ry="14" fill="none" stroke="' + t.red + '" stroke-width="5" opacity="0.8"/>';
        s += '<ellipse cx="' + (52 + ox) + '" cy="80" rx="20" ry="16" fill="none" stroke="' + t.red + '" stroke-width="5" opacity="0.8"/>';
        break;
      case 'target':
        var tg = [[26, 34, 16], [56, 76, 18], [18, 86, 10]];
        for (i = 0; i < tg.length; i++) s += c(tg[i][0] + ox, tg[i][1], tg[i][2], t.red, ' opacity="0.8"') + c(tg[i][0] + ox, tg[i][1], tg[i][2] * 0.66, t.pale) + c(tg[i][0] + ox, tg[i][1], tg[i][2] * 0.33, t.purple);
        break;
      case 'lumps':
        var lp = [[22, 30, 10], [52, 44, 12], [30, 76, 11], [62, 84, 9]];
        for (i = 0; i < lp.length; i++) s += e(lp[i][0] + ox + 2, lp[i][1] + 3, lp[i][2], lp[i][2] * 0.8, 'rgba(0,0,0,0.18)') + e(lp[i][0] + ox, lp[i][1], lp[i][2], lp[i][2] * 0.8, t.red, ' opacity="0.85"') + e(lp[i][0] + ox - 3, lp[i][1] - 3, 3, 2, '#ffffff', ' opacity="0.35"');
        break;
      case 'redall':
        s += '<rect x="' + ox + '" y="0" width="80" height="' + H + '" fill="' + t.red + '" opacity="0.6"/>';
        for (i = 0; i < 12; i++) { p = at(i); s += '<path d="M' + p[0] + ' ' + p[1] + ' l5 -2" stroke="' + t.scale + '" stroke-width="1.6" stroke-linecap="round"/>'; }
        break;
      case 'palms':
        s += '<path d="M' + (22 + ox) + ' 100 v-34 q-10 -8 -12 -20 q4 -4 8 4 l4 8 v-36 q4 -5 7 0 v26 v-32 q4 -5 7 0 v32 v-28 q4 -5 7 0 v30 v-22 q4 -4 7 0 v40 q0 16 -8 22 v10 z" fill="' + (t === L ? '#f8e3d4' : '#c79a82') + '" stroke="rgba(0,0,0,0.25)" stroke-width="0.8"/>';
        var hp = [[30, 62], [42, 58], [36, 74], [48, 72], [30, 86], [44, 88]];
        for (i = 0; i < hp.length; i++) s += c(hp[i][0] + ox, hp[i][1], 3, t === L ? L.red : '#5a2a22');
        break;
      case 'mucosa':
        s += '<path d="M' + (10 + ox) + ' 56 q14 -22 30 -10 q16 -12 30 10 q-14 26 -30 24 q-16 2 -30 -24 z" fill="' + (t === L ? '#d9737b' : '#6b3340') + '"/><path d="M' + (12 + ox) + ' 56 q28 8 56 0" stroke="rgba(0,0,0,0.4)" stroke-width="1.4" fill="none"/>';
        s += e(28 + ox, 50, 5, 3, '#f5efe6') + e(52 + ox, 64, 6, 3.5, '#f5efe6') + e(40 + ox, 70, 4, 2.5, '#7a1f1f');
        break;
      case 'drug':
        for (i = 0; i < P.length; i++) { p = at(i); s += e(p[0], p[1], 4, 3, t.red, ' opacity="0.7"'); }
        s += '<g transform="translate(' + (40 + ox) + ' 56) rotate(-30)"><rect x="-17" y="-8" width="34" height="16" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.5"/><path d="M0 -8 h9 a8 8 0 0 1 0 16 h-9 z" fill="#2563a8"/></g>';
        break;
      case 'blanch':
        for (i = 0; i < P.length; i++) { p = at(i); if (Math.abs(p[0] - ox - 40) < 20 && Math.abs(p[1] - 55) < 22) continue; s += e(p[0], p[1], 5, 4, t.red, ' opacity="0.8"'); }
        s += c(40 + ox, 55, 24, 'rgba(255,255,255,0.28)', ' stroke="rgba(255,255,255,0.9)" stroke-width="2"');
        break;
      case 'alert':
        s += '<path d="M' + (40 + ox) + ' 24 L' + (68 + ox) + ' 82 H' + (12 + ox) + ' Z" fill="#dc2626" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"/><rect x="' + (37.5 + ox) + '" y="42" width="5" height="22" rx="2" fill="#fff"/><circle cx="' + (40 + ox) + '" cy="72" r="3.2" fill="#fff"/>';
        break;
      case 'ok':
        s += c(40 + ox, 55, 26, '#15803d', ' stroke="#ffffff" stroke-width="3"') + '<path d="M' + (28 + ox) + ' 56 l9 9 l16 -19" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
        break;
      default:
        for (i = 0; i < P.length; i++) { p = at(i); s += c(p[0], p[1], 3, t.red); }
    }
    return s;
  }

  window.rashArt = function (kind, label) {
    return '<svg class="art" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (label || 'Drawing of the rash pattern on lighter and darker skin') + '" preserveAspectRatio="xMidYMid slice">' +
      '<rect width="80" height="' + H + '" fill="' + L.skin + '"/><rect x="80" width="80" height="' + H + '" fill="' + D.skin + '"/>' +
      '<g>' + half(kind, L, 0) + '</g><g>' + half(kind, D, 80) + '</g></svg>';
  };
})();
