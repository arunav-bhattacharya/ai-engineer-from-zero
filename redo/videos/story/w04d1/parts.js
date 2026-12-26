/* The apartment of Helen and the things in it, then the cards of this video. PRO.K:
   PlantFlat {}            the living room of Helen: a window, a front door with a slot for letters and a mat, a low bench for plants
   PotCactus {bad}         a cactus in a clay pot; bad: 1 = brown and soft, it leans
   PotThick {}             a small plant with thick leaves full of water
   PotLarge {}             a large plant with long leaves
   LetterBasket {n}        a basket with n letters
   FloorLetter {}          one closed letter that lies flat
   Loaded after the objects of the engine. u: right and down, v: right and up, z: up. */
(function () {
  'use strict';
  var P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, box = P.box, face = P.face, onU = P.onU, r = P.r, n = P.n, mix = P.mix, line = P.stroke;
  var CLAY = { t: '#DDB8A4', l: '#C89A80', r: '#A87A62' }, g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; }, mv = function (x, y, s) { return g('translate(' + n(x) + ' ' + n(y) + ')', s); };
  var ink = function (c) { return mix(c, '#2B3A5C', .42); };
  var pot = function (R, h) { return P.cyl(0, 0, 0, 0, R, 0, h, CLAY, { r0: R * .78, in: '#7D6B58' }); };

  // the front of the rim of a pot, over the foot of the plant
  var RIM = function (R, h) { return '<path d="M' + -R + ',' + -h + ' a' + R + ',' + R / 2 + ' 0 0 0 ' + 2 * R + ',0 l-.3,3 a' + (R - .3) + ',' + (R / 2 - .1) + ' 0 0 1 ' + -(2 * R - .6) + ',0 Z" fill="#D6A88F" stroke="#8E6450" stroke-width=".6" stroke-linejoin="round"/>'; };

  K.PlantFlat = function (x, y) {
    var U = 118, V = 74, H = 100, b, w, s;
    b = r(26, 24, 46, H - 24, '#C9B08F', { s: 1 }) + r(30, 28, 38, H - 28, '#7FA0A3', { s: 1, w: .8 }) + r(35, 34, 28, 20, '#93B1B3', { rx: 1 }) + r(35, 70, 28, 22, '#93B1B3', { rx: 1 }) + r(38, 59, 22, 5.6, '#F4F1EB', { s: 1, rx: 1 }) + line('M41,61.8 h16', '#5A6884', 1.4) + '<circle cx="64" cy="67" r="1.9" fill="#F1E8DC"/>';
    b += P.hang(-66, 26, 30, 24, 2) + r(-66, 26, 30, 24, '#fff', { s: 1 }) + '<path d="M-63,46 l8,-10 l5,5 l4,-4 l7,9 Z" fill="#A9BAD4"/>' + P.hang(-26, 26, 20, 26, 2) + r(-26, 26, 20, 26, '#fff', { s: 1 }) + '<circle cx="-16" cy="38" r="5.6" fill="#C07F6E" fill-opacity=".7"/>';
    w = P.view(-38, 18, 76, 42, 2, { green: 1 });
    s = P.room(x, y, U, V, H, T.sage || T.olive, b, w, [-34, 66, -52, 22]);
    s += face([Q(x, y, 30, 50, .4), Q(x, y, 68, 50, .4), Q(x, y, 68, 70, .4), Q(x, y, 30, 70, .4)], '#C9CFDB', { w: .9 });
    return s + P.shade(x, y, -112, -88, -34, 50, 0, .2) + box(x, y, -110, -90, -32, 48, 0, 15, OAK, { R: 3 });
  };
  P.PLANTFLAT = { large: [-92, -54, 0], cactus: [-100, -14, 15], thick: [-100, 22, 15], mat: [48, 58, 0], basket: [94, 58, 0], table: [28, -18, 0] };

  // the cactus has flat round pads. Each pad: the point where it grows, its angle, its half width, its length, its colour
  K.PotCactus = function (x, y, o) {
    o = o || {}; var D = o.bad ? ['#B49C76', '#A58B64', '#C0AA85', '#93794F'] : ['#8FB08C', '#7BA07A', '#A2BF9C', '#6D946E'], s = '';
    var pad = function (px, py, a, w, l, c) {
      var sp = '', d = P.lin(-w, w, [[0, mix(c, '#FFFFFF', .26)], [.5, c], [1, mix(c, '#2B3A5C', .16)]]);
      [[0, .2], [-.45, .38], [.45, .38], [0, .52], [-.5, .66], [.5, .66], [0, .84]].forEach(function (q) { var X = q[0] * w, Y = -q[1] * l; sp += 'M' + n(X - .9) + ',' + n(Y - 1.3) + ' L' + n(X) + ',' + n(Y) + ' L' + n(X + .9) + ',' + n(Y - 1.3) + ' '; });
      return g('translate(' + px + ' ' + py + ') rotate(' + a + ')', '<defs>' + d.d + '</defs><path d="M-2,.6 C' + n(-w * .9) + ',' + n(-l * .18) + ' ' + n(-w * 1.16) + ',' + n(-l * .52) + ' ' + n(-w * .9) + ',' + n(-l * .78) + ' C' + n(-w * .6) + ',' + n(-l * 1.07) + ' ' + n(w * .6) + ',' + n(-l * 1.07) + ' ' + n(w * .9) + ',' + n(-l * .78) + ' C' + n(w * 1.16) + ',' + n(-l * .52) + ' ' + n(w * .9) + ',' + n(-l * .18) + ' 2,.6 Z" fill="url(#' + d.id + ')" stroke="' + ink(c) + '" stroke-width=".6" stroke-linejoin="round"/>' + line(sp, '#FFFFFF', .7, .9) + (o.bad ? line('M' + n(-w * .7) + ',' + n(-l * .3) + ' q' + n(w * .5) + ',2 ' + n(w * .9) + ',.4 M' + n(w * .8) + ',' + n(-l * .6) + ' q' + n(-w * .5) + ',1.8 ' + n(-w * .8) + ',.4', ink(c), .6, .55) : ''));
    };
    if (o.bad) s = pad(-5, -24, -128, 5.2, 14, D[3]) + pad(6.4, -27, 118, 5.6, 16, D[1]) + pad(0, -9.6, 9, 7.6, 25, D[0]) + pad(3.4, -31.6, 74, 5, 13, D[2]);
    else s = pad(6, -27, 48, 5.6, 16, D[1]) + pad(-5.6, -26, -46, 5.4, 15, D[3]) + pad(0, -9.6, 0, 8.2, 26, D[0]) + pad(.4, -34, 4, 6, 16, D[2]) + '<circle cx="1.6" cy="-50.4" r="2.6" fill="#D9A598" stroke="#9A5F52" stroke-width=".5"/><circle cx="1.6" cy="-50.6" r="1" fill="#F6E9E4"/>';
    return P.shade(x, y, -7, 7, -7, 7, 0, .2) + mv(x, y, pot(6.6, 12)) + mv(x, y, s + RIM(9.33, 12));
  };
  K.PotThick = function (x, y) {
    var s = '', leaf = function (a, l, w, c) { return g('translate(0 -13) rotate(' + a + ')', '<path d="M0,2 C' + -w + ',-2 ' + -w * 1.15 + ',' + -l * .62 + ' 0,' + -l + ' C' + w * 1.15 + ',' + -l * .62 + ' ' + w + ',-2 0,2 Z" fill="' + c + '" stroke="' + ink(c) + '" stroke-width=".55" stroke-linejoin="round"/>' + '<path d="M' + -w * .34 + ',' + -l * .24 + ' q-.8,' + -l * .2 + ' .6,' + -l * .4 + '" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.1" stroke-linecap="round"/>'); };
    [[-74, 17, '#86AAA0'], [74, 17, '#6F958B'], [-44, 21, '#93B6AC'], [46, 21, '#7BA197'], [-17, 24, '#A2C2B8'], [20, 24, '#8BB0A6']].forEach(function (q) { s += leaf(q[0], q[1], 4.8, q[2]); });
    s += leaf(-56, 12, 4.4, '#A9C8BF') + leaf(56, 12, 4.4, '#93B6AC') + leaf(0, 15, 4.8, '#B4D0C7');
    return P.shade(x, y, -6, 6, -6, 6, 0, .2) + mv(x, y, pot(6, 11)) + mv(x, y, s + RIM(8.48, 11));
  };
  K.PotLarge = function (x, y) { return P.shade(x, y, -11, 11, -11, 11, 0, .2) + g('translate(' + n(x) + ' ' + n(y) + ') scale(1.55)', P.plant(0, 0)); };

  var env = function (z) { return r(-9, -6, 18, 12, '#fff', { s: 1, w: .8 }) + line('M-8.4,-5.4 L0,1.2 L8.4,-5.4', '#8793AC', .9) + (z ? r(2.6, 1.8, 4.4, 2.4, '#C07F6E') : ''); };
  K.FloorLetter = function (x, y, o) { return g('matrix(1 .5 ' + (o && o.t ? '.9 -.6' : '1 -.5') + ' ' + n(x) + ' ' + n(y - .6) + ')', r(-8, -5, 18, 12, '#1B2B4D', { rx: 2 }).replace('/>', ' fill-opacity=".16"/>') + env(1)); };
  K.LetterBasket = function (x, y, o) {
    o = o || {}; var C = { t: '#D9BE94', l: '#CBAA7C', r: '#AD8C60' }, a = 13, b = 10, h = 15, i, s = P.shadow(x, y, -a, a, -b, b), d = '';
    s += box(x, y, -a, a, -b, b, 0, h, C, { R: 3, f: 0 }) + P.well(x, y, -a + 1.6, a - 1.6, -b + 1.6, b - 1.6, h, 11, 2.4, '#A98659', '#8D6E45');
    for (i = 0; i < (o.n || 0); i++) { var p = Q(x, y, -5 + i * 5, 3 - i * 2.6, h - 4); s += mv(p[0], p[1], '<g transform="rotate(' + (-8 + i * 7) + ')">' + r(-8, -13, 16, 14, '#fff', { s: 1, w: .8 }) + line('M-7.4,-12.4 L0,-6 L7.4,-12.4', '#8793AC', .9) + '</g>'); }
    var fr = P.side(x, y, P.arc(-a + 3, -b + 3, 3, 225, 270).concat(P.arc(a - 3, -b + 3, 3, 270, 360), P.arc(a - 3, b - 3, 3, 0, 45)), 0, h - .4, [[x - a - b, C.l], [x + a - b - 2, C.l], [x + a - b + 2, C.r], [x + a + b, C.r]]) + '/>';
    s += fr; [4, 7.6, 11.2].forEach(function (z) { d += P.seg(x, y, [[-a + 3, -b, z, a - 3, -b, z], [a, -b + 3, z, a, b - 3, z]]) + ' '; });
    s += line(d, '#8E6F45', .9, .7) + line(P.seg(x, y, [[-9, -b, 1, -9, -b, h - 1], [-3, -b, 1, -3, -b, h - 1], [3, -b, 1, 3, -b, h - 1], [9, -b, 1, 9, -b, h - 1], [a, -4, 1, a, -4, h - 1], [a, 3, 1, a, 3, h - 1]]), '#8E6F45', .9, .5);
    return s;
  };
  // the watering can in the hand of a person: an option for Figure
  P.CAN = '<g transform="translate(20.4 -42)"><path d="M-5,.4 C-5,-7.6 5,-7.6 5,.4" fill="none" stroke="#46667E" stroke-width="1.7"/><path d="M6.4,9.6 L15.4,-.4 L17.4,1 L7.4,14 Z" fill="#7C9DB6" stroke="#46667E" stroke-width=".8" stroke-linejoin="round"/><path d="M13.6,-2.4 L19.4,1.8 L18.2,3.2 L12.8,-1 Z" fill="#A9C3D6" stroke="#46667E" stroke-width=".8" stroke-linejoin="round"/><path d="M-7.2,.6 H7.2 L8.2,15 Q0,18 -8.2,15 Z" fill="#8FB0C8" stroke="#46667E" stroke-width=".9" stroke-linejoin="round"/><ellipse cx="0" cy=".8" rx="7.2" ry="2" fill="#C3D6E4" stroke="#46667E" stroke-width=".8"/><path d="M-4.6,4 L-5,13" stroke="#fff" stroke-opacity=".6" stroke-width="1.3" stroke-linecap="round"/></g>';
})();

/* The helpers of the scenes: the flat with its things, the cards of text, the rows of ten runs */
(function () {
  var k = KIT, P = PRO, Q = P.Q, A = P.PLANTFLAT, part = k.part, text = k.text, label = k.label, arrow = k.arrow, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = k.keep, bold = 'font-weight:650';
  var NB = { top: '#5E8A8C', topD: '#47706F', skin: '#9C6B4C', skinD: '#80553B', hair: '#2A211E', cut: 'curly', wears: 'shirt', pants: '#5B5348', pantsD: '#474036', shoeC: '#3B332C' };
  var t = {
    B: { s: bold }, bold: bold, badf: bold + ';fill:#8E4636', okf: bold + ';fill:#47704F', NB: NB, R: { x: 352, y: 386, f: 1.36 },
    at: function (u, v, z) { var q = Q(0, 0, u, v, z || 0), R = t.R; return [R.x + R.f * q[0], R.y + R.f * q[1]]; },
    pos: function (n) { return typeof n === 'string' ? t.at.apply(0, A[n]) : t.at.apply(0, n); },
    // the flat, and a thing in it. n: a name of PLANTFLAT or [u, v, z]; z: its size there
    flat: function (o) { var R = t.R; return part(k.under(R.x, R.y, 118, 74, R.f) + k.draw('PlantFlat', R.x, R.y, R.f), o); },
    put: function (name, n, o, f, z) { var p = t.pos(n), s = t.R.f * (z || 1); return k.solid(k.draw(name, p[0], p[1], s, f), o, k.halo(p[0], p[1], 24 * s, 12 * s)); },
    table: function (o, note) { return t.put('CafeTable', 'table', o, {}, 1.12) + (note ? t.sheet(note) : ''); },
    sheet: function (o) { var p = t.at(28, -18, 30.8); return part(k.halo(p[0], p[1], 34, 17) + k.draw('Sheet', p[0], p[1], .72, {}), KP(o)); },
    // Helen or the neighbour in the flat. id: for k.fly
    who: function (name, u, v, o, f, id) { var p = t.at(u, v), s = '<g' + (id ? ' id="' + id + '"' : '') + '>' + k.halo(p[0], p[1], 36, 16) + k.draw('Figure', p[0], p[1], t.R.f, Object.assign({}, name === 'Helen' ? k.CAST.Helen : NB, f)) + (f && f.behind ? '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + (f.flip ? -1 : 1) * t.R.f + ' ' + t.R.f + ')">' + f.behind + '</g>' : '') + '</g>'; return id ? part(s, KP(o)) : k.solid(s, o); },
    fig: function (x, y, z, o, f) { return part(k.halo(x, y, 28 * z, 13 * z) + k.draw('Figure', x, y, z, Object.assign({}, NB, f)), o); },
    plants: function (o, bad) { return t.put('PotLarge', 'large', o) + t.put('PotCactus', 'cactus', o, { bad: bad }); },
    hl: function (x, y, w, h, bad) { return '<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="11"/>'; },
    // a card with lines of text. o.h: height, o.c: the colour of its left edge, o.head: the first line is bold
    card: function (x, y, w, lines, o, q) { q = q || {}; var g = q.g || 34, h = q.h || lines.length * g + 26; return part(t.hl(x - 7, y - 7, w + 14, h + 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/>' + (q.c ? '<path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + q.c + '" stroke-width="4" stroke-linecap="round"/>' : '') + lines.map(function (l, i) { return text(x + 24, y + 38 + i * g, l, q.head && !i ? t.B : {}); }).join(''), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part(t.hl(x - 7, y - 7, w + 14, h + 14) + k.paper(x, y, w, h, title, c), KP(o)); },
    // one line of text with a soft light behind it
    line: function (x, y, w, s, o, st) { return part(t.hl(x - 12, y - 27, w, 38) + text(x, y, s, st), KP(o)); },
    bad: function (x, y, w, s, o) { return part('<rect class="bad" x="' + (x - 10) + '" y="' + (y - 27) + '" width="' + w + '" height="38" rx="8"/>' + text(x, y, s, { s: t.badf }), KP(o)); },
    wire: function (d, tip, o, c, q) { return part(arrow(d, tip, c || NAVY, q), Object.assign({}, o, { cls: 'draw keep' })); },
    mark: function (x, y, ok, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + (ok ? '#EAF1E8' : '#F6E9E4') + '" stroke="' + (ok ? GREEN : BAD) + '" stroke-width="1.8"/>' + (ok ? k.tick(x, y) : k.xmark(x, y)), KP(o)); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    chip: function (x, y, w, s, o, c) { return part(t.hl(x - 6, y - 27, w + 12, 54) + '<rect x="' + x + '" y="' + (y - 21) + '" width="' + w + '" height="42" rx="8" fill="' + (c || '#fff') + '" stroke="#C3CAD8" stroke-width="1.4"/>' + text(x + w / 2, y + 8.2, s, { a: 'middle' }), KP(o)); },
    REAL: 'Real run on our computer: qwen3.5:4b'
  };
  k.pp = t;
  // ---- the ten tries: five files as rows, ten tries as columns. M[file] = the tries (1 to 10) that changed this file. The marks come at the options of each kind
  var W4 = k.work;
  k.NAMES = ['due.py', 'remind.py', 'show.py', 'fee.py', 'bank.py'];
  k.tries = function (x, y, o) {     // o: the options of the empty table
    var s = part('<rect class="sheet" x="' + x + '" y="' + y + '" width="700" height="330" rx="12"/><path d="M' + x + ',' + (y + 54) + ' h700" stroke="#C9D3E6" stroke-width="2"/>' + text(x + 24, y + 35, 'Try', t.B), KP(o)), i, j;
    for (j = 0; j < 10; j++) s += part(text(x + 200 + j * 51, y + 35, j + 1, { a: 'middle', c: 'k' }), KP(o));
    for (i = 0; i < 5; i++) { s += part((i ? '<path d="M' + (x + 24) + ',' + (y + 58 + i * 54) + ' h652" stroke="#E3E7EF" stroke-width="1.6"/>' : '') + text(x + 24, y + 93 + i * 54, k.NAMES[i]), KP(o)); for (j = 0; j < 10; j++) s += part('<rect x="' + (x + 180 + j * 51) + '" y="' + (y + 65 + i * 54) + '" width="40" height="40" rx="8" fill="#F1F3F7"/>', KP(o)); }
    return s; };
  k.mark4 = function (x, y, i, j, kind, o) { var X = x + 180 + (j - 1) * 51, Y = y + 65 + i * 54, c = { ok: ['#EAF1E8', GREEN], bad: ['#F4E2DD', BAD], on: ['#DCE5F4', '#8DA3C4'] }[kind]; return part('<rect x="' + X + '" y="' + Y + '" width="40" height="40" rx="8" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.8"/>' + (kind === 'ok' ? k.tick(X + 19, Y + 20) : kind === 'bad' ? k.xmark(X + 20, Y + 20) : '<circle cx="' + (X + 20) + '" cy="' + (Y + 20) + '" r="6" fill="#5B77A8"/>'), KP(o)); };
  k.col4 = function (x, y, j, o) { return part('<rect x="' + (x + 175 + (j - 1) * 51) + '" y="' + (y + 6) + '" width="50" height="320" rx="10" fill="none" stroke="' + NAVY + '" stroke-width="2.6"/>', KP(o)); };
  // a sheet with a name and one or two lines under it
  k.duo = function (x, y, w, a, b, o, c, f, o2) {
    [a, b].forEach(function (q, i) { if (k.tw(q) + (i ? 42 : 48) > w) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, t.B), KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
  };
  k.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); };
  // 3D diagrams. things = [[id, [stage, ...]], ...], a stage = [sentence, pose, way, at ms, length ms, from]. A pose of 0: not there. Ways: drop, slide, fall, go, hop, cut (gone at once), in (there at once)
  k.d3 = function (beats, things, more) {
    var v = k.studio, go = {}, NO = { x: 0, y: 0, o: 0 }, n, copy = function (p, m) { return Object.assign({}, p, m); };
    var pose = function (st, n, same) { var p = 0; st.forEach(function (q, i) { if (q[0] < n || q[0] === n && (same === undefined || i < same)) p = q[1]; }); return p; };
    var way = function (q, p) {
      var P = q[1], at = Math.max(0, q[3] || 0), ms = q[4] || 640, a = q[5] || p || P, hid = copy(a, { s: .001 }), up;   // a thing comes by size: opacity makes it flat
      if (q[2] === 'drop') { up = copy(P, { y: P.y - (q[6] || 90) * .35, z: (P.z || 0) + 150 }); return [[0, copy(up, { s: .001 })], [at, copy(up, { s: .001 }), v.OUT], [at + 140, up, v.IN], [at + ms, P]]; }
      if (q[2] === 'slide') return [[0, copy(P, { s: .001 })], [at, copy(P, { s: .001 }), v.OUT], [at + ms, P]];
      if (q[2] === 'hop') return [[0, P], [at, P, v.IO], [at + 260, copy(P, { y: P.y - 12, z: (P.z || 0) + 46 }), v.IO], [at + 800, P]];
      if (q[2] === 'in') return [[0, hid], [at, hid], [at + 60, P]];
      var w = q[2] === 'fall' ? v.fall(a, P, at, ms) : [[0, a], [at, a, v.IO], [at + ms, P]];
      return p ? w : [[0, hid], [Math.max(1, at - 200), hid], [Math.max(2, at - 20), a]].concat(w.slice(1));
    };
    for (n = 0; n <= beats; n++) go[n] = (function (n) { return function (mv) {
      things.forEach(function (q) {
        v.move(q[0], false, [[0, pose(q[1], n) || NO]]);
        if (mv) q[1].forEach(function (z, i) { if (z[0] !== n || !z[2]) return; var p = pose(q[1], n, i);
          if (z[2] === 'cut') { if (!q[1].some(function (y, j) { return j < i && y[0] === n; })) v.move(q[0], false, [[0, p]]); k.el(q[0]).animate([{ visibility: 'hidden' }, { visibility: 'hidden' }], { duration: 1, delay: z[3] * k.RATE, fill: 'forwards' }); }
          else v.move(q[0], true, way(z, p)); });
      });
      if (more && more[n]) more[n](mv);
    }; })(n);
    return go;
  };
  k.cam3 = [2600, '40% 30%'];
})();
