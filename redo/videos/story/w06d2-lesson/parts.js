/* The places of this video (the first 14-step video of the lesson has the same ones): Emma's second café at the left, flat lists at the right. Objects: objects-cafe.js, objects-kitchen.js (Cook) */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var F = 1.32, CX = 356, CY = 372, at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [CX + F * q[0], CY + F * q[1]]; };
  // real results: 20 short texts, one for each return code; the merged order of both searches for Emma's question; the points of qwen3.5:4b
  var ORDER = ['R07', 'R09', 'R05', 'R23', 'R01', 'R11', 'R10', 'R06', 'R24', 'R20', 'R08', 'R16', 'R04', 'R12', 'R17', 'R14', 'R02', 'R15', 'R03', 'R13'], POINTS = [2, 1, 1, 1, 2, 9, 2, 2, 8, 1, 1, 0, 0, 1, 2, 0, 1, 0, 0, 0];
  var CODES = ORDER.slice().sort(), sorted = function (p) { return p.map(function (v, i) { return i; }).sort(function (a, b) { return p[b] - p[a] || a - b; }); };
  // the twenty people: their look on the CV, and example points after the talk
  var LOOK = [['#8DA3C4', '#5B4436'], ['#A394B8', '#241D1B'], ['#93AB90', '#8A6A4A'], ['#C08A77', '#3A2F2B'], ['#7D9AA0', '#B08A5A']], TALK = [2, 7, 8, 2, 4, 9, 3, 5, 1, 7, 2, 4, 3, 6, 1, 2, 5, 0, 3, 1];
  var MAN = { top: '#9A6B5C', topD: '#7E5548', hair: '#2F2A2A', skin: '#A97C5F', skinD: '#946A50', pants: '#4A4F5E', pantsD: '#3B404E' };
  var who = function (i) { return i === 5 ? { top: MAN.top, hair: MAN.hair, skin: MAN.skin } : { top: LOOK[i % 5][0], hair: LOOK[(i * 3 + 1) % 5][1] }; };
  var slot = function (i) { return 122 + i * 54.6; }, N = function (n) { for (var i = 0, a = []; i < n; i++) a.push(i); return a; };
  var e0 = at(-44, -40), t0 = [e0[0] + 33 * F, e0[1] + 1.5 * F], m0 = [t0[0] + 33 * F, t0[1] + 1.5 * F];
  // the place of the right text for the 20 questions, before and after the second step (real run). FELL: the question that got worse
  var BEFORE = [5, 2, 1, 1, 2, 5, 1, 1, 1, 1, 6, 3, 2, 1, 5, 8, 11, 1, 5, 1], AFTER = [1, 2, 1, 1, 1, 1, 1, 1, 5, 1, 1, 1, 3, 1, 1, 2, 4, 1, 2, 1];
  var t = {
    BEFORE: BEFORE, AFTER: AFTER, FELL: 8,
    // one question as a field with the place of its right text; on: the text is in the first four
    cell: function (i, y, v, on) { return '<rect x="' + (slot(i) - 23) + '" y="' + (y - 23) + '" width="46" height="46" rx="7" fill="' + (on ? '#DCE5F4' : '#fff') + '" stroke="' + (on ? '#8DA3C4' : '#C3CAD8') + '" stroke-width="1.5"/>' + (v ? '<text x="' + slot(i).toFixed(1) + '" y="' + (y + 8.2) + '" text-anchor="middle"' + (on ? '' : ' style="fill:' + k.BAD + '"') + '>' + v + '</text>' : ''); },
    B: B, bold: bold, at: at, F: F, KP: KP, N: N, ORDER: ORDER, POINTS: POINTS, CODES: CODES, sorted: sorted, TALK: TALK, MAN: MAN, who: who, slot: slot, e0: e0, t0: t0, m0: m0, W: '#8DA3C4', M: '#A394B8', G: '#93AB90',
    room: function (o) { return part(draw('Cafe', CX, CY, F, { th: 'blue' }), KP(o)); },
    // Emma on her chair at the table; pile: how many sheets lie on it; man: he sits on the other side
    emma: function (o, pose) { return part(halo(e0[0] + 14 * F, e0[1] + 2, 60, 27) + draw('Seated', e0[0], e0[1], F, { who: Object.assign({ pose: pose || 'type' }, k.CAST.Emma) }) + draw('CafeTable', t0[0], t0[1], F), o); },
    stand: function (u, v, o, f) { var p = at(u, v); return part(halo(p[0], p[1], 36, 17) + draw('Figure', p[0], p[1], F, Object.assign({}, k.CAST.Emma, f)), o); },
    table: function (o) { return part(draw('CafeTable', t0[0], t0[1], F), KP(o)); },
    pile: function (m, h, o, dx) { return part(draw('CvPile', t0[0] + (dx || 0), t0[1] - 27 * F, F, { n: m, h: h }), KP(o)); },
    man: function (o) { return part(halo(m0[0] - 4, m0[1] + 2, 46, 22) + draw('Seated', m0[0], m0[1], F, { flip: 1, who: Object.assign({ pose: 'type' }, MAN) }), o); },
    tag: function (s, p, x, o, y) { return part(label(0, y || 612, s, p, { left: x, from: [x + 30, (y || 612) - 20] }), o); },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    bar: function (x, y, w, c, h) { h = h || 30; return '<rect x="' + x + '" y="' + (y - h / 2) + '" width="' + Math.max(3, w).toFixed(1) + '" height="' + h + '" rx="' + Math.min(5, w / 2) + '" fill="' + c + '"/>'; },
    lines: function (x, y, w, m, st, c) { for (var i = 0, s = ''; i < m; i++) s += '<rect x="' + x + '" y="' + (y + i * (st || 22)) + '" width="' + (w - (i * 47 + 13) % Math.round(w * .3)) + '" height="' + (st && st < 14 ? 5 : 9) + '" rx="' + (st && st < 14 ? 2.5 : 4.5) + '" fill="' + (c || '#DDE2EB') + '"/>'; return s; },
    model: function (x, y, z, id, o, n) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (n === 0 ? '' : label(x, y + 92 * z + 16, n || 'Model')), o); },
    chip: function (x, y, code, hot) { return '<g transform="translate(' + x + ' ' + y + ')"><rect x="-25" y="-35" width="50" height="70" rx="6" fill="' + (hot ? '#EAF1E8' : '#fff') + '" stroke="' + (hot ? k.GREEN : '#8793AC') + '" stroke-width="' + (hot ? 2 : 1.4) + '"/>' + t.lines(-17, 8, 34, 2, 11) + '<text x="0" y="-8" text-anchor="middle" style="font-size:20px;' + (hot ? bold : '') + '">' + code + '</text></g>'; },
    // a CV as a small card with a frame that can light up
    cv: function (x, y, i, s, hot) { s = s || .8; return (hot ? '<rect x="' + (x - 34 * s) + '" y="' + (y - 43 * s) + '" width="' + 68 * s + '" height="' + 86 * s + '" rx="7" fill="#EAF1E8" stroke="' + k.GREEN + '" stroke-width="2"/>' : '') + draw('Cv', x, y, 1, { s: s, who: who(i) }); },
    places: function (y, o, m) { return part(N(m || 20).map(function (i) { return '<text x="' + slot(i).toFixed(1) + '" y="' + y + '" text-anchor="middle" class="k" style="font-size:20px">' + (i + 1) + '</text>'; }).join(''), KP(o)); },
    cut: function (y0, y1, o, i) { var x = slot(i === undefined ? 3 : i) + 27.3; return part('<path d="M' + x + ',' + y0 + ' V' + y1 + '" stroke="' + k.NAVY + '" stroke-width="2.4" stroke-dasharray="8 6"/>', KP(o)); },
    job: function (x, y, w, o) { return part(k.paper(x, y, w, 194, 'Wanted: 4 waiters', '#6B87B5'), KP(o)); },
    nums: function (x, y, L, c) { return L.map(function (q, i) { return '<rect x="' + (x + i * 84) + '" y="' + (y - 17) + '" width="80" height="34" rx="5" fill="' + (c || '#E9E3EF') + '"/>' + text(x + 40 + i * 84, y + 8.2, q, { a: 'middle' }); }).join('') + text(x + L.length * 84 + 4, y + 8.2, '…'); }
  };
  k.r2 = t;
})();
