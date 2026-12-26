/* The helpers of this video: flat sheets, cells and arrows, and the home of Grace.
   New objects (PRO.K): GraceKitchen (a kitchen with a stove and a shelf), MealBox (the box of a meal kit, open or closed), KitBag (a bag: veg, rice or sauce; back: 1 turns it around), Curry (a plate with curry; empty: 1), Greens (vegetables that nobody cut yet) */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, n = P.n, onU = P.onU, ln = P.stroke, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold };
  var KP = function (o) { return Object.assign({}, o, { cls: 'keep ' + ((o && o.cls) || '') }); };
  var ring = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r || 14) + '"/>'; };
  var h = {
    B: B, KP: KP, RED: '#C07F6E', TEAL: '#5E9698', OLIVE: '#8E9F66', PLUM: '#84749B', GREY: '#8793AC', ring: ring,
    at: function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; },
    raw: function (s, o) { return part(s, KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    note: function (x, y, s, o, a) { return part(k.note(x, y, s, a), KP(o)); },
    tag: function (s, x, y, o, f) { return part(label(x, y, s, null, f), o); },
    ltag: function (s, x, y, o, f) { return part(label(0, y, s, null, Object.assign({ left: x }, f)), o); },
    // a sheet with a title; the lines of its text come with it
    paper: function (x, y, w, hh, title, c, o, lines) { return part(ring(x, y, w, hh) + k.paper(x, y, w, hh, title, c) + (lines || []).map(function (t, i) { return text(x + 26, y + 96 + i * 34, t); }).join(''), KP(o)); },
    win: function (x, y, w, hh, title, icon, o, fill) { return part(ring(x, y, w, hh, 18) + k.win(x, y, w, hh, title, icon, fill), KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 26, y, a) + (b ? text(x + w - 26, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var hh = 26 + rows.length * 34; return part(ring(x, y, w, hh, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (hh - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    // an arrow through its points; the last point is the tip
    ar: function (p, o, c, f) { var a = p[p.length - 2], z = p[p.length - 1], dx = z[0] - a[0], dy = z[1] - a[1], l = Math.hypot(dx, dy), q = p.slice(0, -1).concat([[z[0] - dx / l * 12, z[1] - dy / l * 12]]); return part(k.arrow('M' + q.map(function (e) { return n(e[0]) + ',' + n(e[1]); }).join(' L'), z, c || NAVY, Object.assign({ a: Math.atan2(dy, dx) * 57.2958 }, f)), KP(Object.assign({ cls: 'draw' }, o))); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    // a code panel; lines: [html, on, now, wait]
    code: function (x, y, w, title, lines, o, H, c) { H = H || 40; return h.paper(x, y, w, 76 + lines.length * H, title, c || '#8793AC', o) + lines.map(function (l, i) { var ly = y + 86 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1] || o.on, now: l[2] || [], wait: l[3] || 0, off: o.off }); }).join(''); },
    fig: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)) + (tag === 0 ? '' : label(x, y + 40, tag || who)), o); },
    inr: function (who, g, u, v, o, f) { var p = h.at(g, u, v); return k.solid(draw('Figure', p[0], p[1], g.f, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)), o, halo(p[0], p[1], 30 * g.f, 14 * g.f)); },
    put: function (name, g, u, v, z, o, f, r) { var p = h.at(g, u, v, z), e = g.f * ((f && f.k) || 1); return part((r ? halo(p[0], p[1], r * e, r * .5 * e) : '') + draw(name, p[0], p[1], e, f || {}), KP(o)); },
    pic: function (name, x, y, z, o, f, r) { return part(halo(x, y, (r || 22) * z, (r || 22) * .5 * z) + draw(name, x, y, z, f || {}), KP(o)); },
    net: function (x, y, z, id, o, t) { return k.brain(x, y, z, id, o, t); },
    bar: function (x, y, w, c) { return '<rect x="' + x + '" y="' + (y - 5) + '" width="' + w + '" height="10" rx="5" fill="' + (c || '#D3D8E3') + '"/>'; }
  };
  // runs as squares; four lines; a leading line to a thing
  h.lead = function (s, x, y, to, o) { return part(label(x, y, s, to), o); };
  // a sheet of a sitting place: a full rectangle with a highlight
  h.box = function (x, y, w, hh, o, fill, st) { return part(ring(x, y, w, hh, 14) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="10" fill="' + (fill || '#fff') + '" stroke="' + (st || '#C3CAD8') + '" stroke-width="1.6"/>', KP(o)); };
  // text in a box, centred: a cell
  h.cell = function (x, y, w, hh, s, o, fill, st, f) { return part(ring(x, y, w, hh, 14) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="10" fill="' + (fill || '#fff') + '" stroke="' + (st || '#C3CAD8') + '" stroke-width="1.6"/>' + [].concat(s).map(function (t, i, l) { return text(x + w / 2, y + hh / 2 + 8 + (i - (l.length - 1) / 2) * 32, t, Object.assign({ a: 'middle' }, i ? {} : f || {})); }).join(''), KP(o)); };
  h.GOOD = { s: 'font-weight:650;fill:#4C7A57' }; h.BAD = { s: 'font-weight:650;fill:#8E4636' }; h.END = { a: 'end', s: bold }; h.MID = { a: 'middle' };
  h.L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  k.h = h;
})();
(function () {
  var k = KIT, h = k.h, P = PRO, K = P.K, Q = P.Q, n = P.n, r = P.r, box = P.box, onU = P.onU, onV = P.onV, ln = P.stroke, part = k.part, draw = k.draw, text = k.text;
  var OAK = P.OAK, ST = { t: '#DDE2EB', l: '#C3CBD9', r: '#A3AEC2' }, CB = { t: '#EADBC6', l: '#DCC7A9', r: '#C3AA86' }, U = 96, V = 60, H = 92;
  K.GraceKitchen = function (x, y) {
    var g = P.view(-20, 12, 60, 34, 2) + r(-84, 38, 54, 2.8, '#C0A47F', { rx: .8 }) + P.bottles(-80, 38, [[14, '#C48C7D'], [11, '#7FB3AC'], [15, '#D9C7AC'], [12, '#8DA3C4']]), w = r(-44, 22, 36, H - 22, '#C9B08F', { s: 1 }) + r(-41, 25, 30, H - 25, '#D9C3A6') + '<circle cx="-15" cy="58" r="1.8" fill="#6B7690"/>', s = P.room(x, y, U, V, H, P.T.plum, g, w, 0, { ground: 'tile' }), p;
    s += box(x, y, -20, 92, 38, 58, 0, 30, { t: '#EDE6DA', l: '#F4F1EB', r: '#DDD5C8' }) + '<g transform="' + onU(x, y, 38, 30) + '">' + ln('M8,1 V29 M36,1 V29 M64,1 V29', '#C9C0B2', .9) + ln('M-10,6 h9 M18,6 h9 M74,6 h9', '#8792A8', 1.4) + r(39, 6, 22, 18, '#5F7396', { rx: 1.6 }) + '</g>' + box(x, y, -22, 94, 36, 58, 30, 32.6, OAK);
    p = Q(x, y, 50, 47, 32.8); s += '<ellipse cx="' + n(p[0]) + '" cy="' + n(p[1]) + '" rx="15" ry="7" fill="#46536E"/>'; return s + K.Pan(p[0], p[1] - 1);
  };
  K.Greens = function (x, y) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ')"><ellipse cx="0" cy="2" rx="24" ry="6.6" fill="#1B2B4D" fill-opacity=".12"/>' + '<path d="M-20,-2 C-24,-11 -14,-15 -9,-12 C-4,-16 3,-9 -1,-2 C-6,3 -16,3 -20,-2 Z" fill="#93AB90" stroke="#5E7A5C" stroke-width=".9"/>' + ln('M-10,-1 v-8 M-15,-3 q1,-5 4,-7', '#5E7A5C', .9) + '<circle cx="6" cy="-4" r="6.4" fill="#C07F6E" stroke="#8E4F41" stroke-width=".9"/>' + ln('M6,-10 q1,-3 3,-3', '#5E7A5C', 1.4) + '</g>' + K.Veg(x + 14, y + 3); };
  // a cutting board with the pieces of a tomato, a carrot and a pepper. The knife is alone, so that it can move. Its tip is at (x, y)
  K.CutBoard = function (x, y, o) {
    var s = (o && o.flat ? '' : P.shadow(x, y, -26, 26, -16, 16)) + box(x, y, -26, 26, -16, 16, 0, 2.6, OAK, { R: 3 }), at = function (u, v) { return Q(x, y, u, v, 2.8); };
    [[-19, 5], [-14, 9], [-19, -4], [-13, 1], [-8, 6]].forEach(function (q) { var p = at(q[0], q[1]); s += '<path d="M' + n(p[0] - 3) + ',' + n(p[1]) + ' v-2.4 h6 v2.4 a3,1.6 0 0 1 -6,0 Z" fill="#6F8C6C"/><ellipse cx="' + n(p[0]) + '" cy="' + n(p[1] - 2.4) + '" rx="3" ry="1.6" fill="#A9C2A5" stroke="#5E7A5C" stroke-width=".5"/>'; });
    [[-3, -9], [-1, -2], [2, 5], [5, 11]].forEach(function (q) { var p = at(q[0], q[1]); s += '<ellipse cx="' + n(p[0]) + '" cy="' + n(p[1] - .4) + '" rx="3.9" ry="2.2" fill="#A86A42"/><ellipse cx="' + n(p[0]) + '" cy="' + n(p[1] - 1.6) + '" rx="3.9" ry="2.2" fill="#DDA070" stroke="#A86A42" stroke-width=".6"/><ellipse cx="' + n(p[0]) + '" cy="' + n(p[1] - 1.6) + '" rx="1.4" ry=".8" fill="#C98A5E"/>'; });
    var c = at(18, 1); s += '<g transform="translate(' + n(c[0]) + ' ' + n(c[1]) + ')"><path d="M-7,-2 a7,6.4 0 0 0 14,0 Z" fill="#C07F6E" stroke="#8E4F41" stroke-width=".8"/><ellipse cx="0" cy="-2" rx="7" ry="3.4" fill="#E3AEA0" stroke="#8E4F41" stroke-width=".8"/><path d="M-3.600,-2 h7.200 M0,-4 v4" stroke="#C07F6E" stroke-width="1" stroke-linecap="round"/></g>'; return s;
  };
  K.CookKnife = function (x, y) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ') rotate(-24)"><path d="M0,0 Q5,-7 13,-7.400 H29 V0 Z" fill="#E6EAF1" stroke="#5F7396" stroke-width=".9" stroke-linejoin="round"/><path d="M1.500,-1.200 H28" stroke="#fff" stroke-width="1.2"/><rect x="29" y="-7.600" width="17" height="5.200" rx="2.200" fill="#46536E" stroke="#33405C" stroke-width=".7"/></g>'; };
  // the box of the kit, 40 wide, 24 high. o.open: the lid is up; o.no: the number of persons on its front
  K.MealBox = function (x, y, o) {
    o = o || {}; var a = 22, b = 15, z = 24, s = P.shadow(x, y, -a, a, -b, b), F = function (l, c) { return P.face(l.map(function (q) { return Q(x, y, q[0], q[1], q[2]); }), c); };
    if (o.open) s += F([[-a, b, z], [a, b, z], [a, b + 8, z + 17], [-a, b + 8, z + 17]], '#EADBC6');
    s += box(x, y, -a, a, -b, b, 0, z, CB, { R: 2 }) + (o.open ? P.well(x, y, -a + 1.6, a - 1.6, -b + 1.6, b - 1.6, z, 12, 1.6, '#8D7455', '#A98F6D') : '');
    s += '<g transform="' + onU(x, y, -b, z) + '">' + r(-17, 5, 34, 14.6, '#fff', { s: 1, rx: 1.8 }) + (o.no ? [0, 1, 2, 3].slice(0, o.no).map(function (i) { var c = (i - (o.no - 1) / 2) * 7.6; return '<circle cx="' + c + '" cy="9.2" r="1.9" fill="#2C4273"/><path d="M' + (c - 2.9) + ',17 q0,-5 2.9,-5 q2.9,0 2.9,5 Z" fill="#2C4273"/>'; }).join('') : ln('M-12,10 h24 M-12,14.6 h16', '#B9C1D0', 1.8)) + '</g>'; return s;
  };
  // one bag of the kit. o.kind: veg, rice, sauce
  K.KitBag = function (x, y, o) { var c = { veg: ['#DDE6D6', '#93AB90'], rice: ['#F4EFE4', '#D9C7AC'], sauce: ['#EBD3CB', '#C07F6E'] }[o.kind]; return '<g transform="translate(' + n(x) + ' ' + n(y) + ')"><ellipse cx="0" cy="0" rx="13" ry="4" fill="#1B2B4D" fill-opacity=".15"/><path d="M-11,0 L-10,-24 h20 L11,0 Q0,4 -11,0 Z" fill="' + c[0] + '" stroke="#5F7396" stroke-width=".9" stroke-linejoin="round"/><path d="M-10,-24 v-4 h20 v4 Z" fill="' + c[1] + '" stroke="#5F7396" stroke-width=".9"/>' + (o.kind === 'veg' ? [[-5, -6, '#C98A5E'], [2, -9, '#93AB90'], [6, -4, '#C07F6E'], [-3, -13, '#93AB90'], [4, -15, '#C98A5E'], [-6, -17, '#C07F6E']].map(function (q) { return '<rect x="' + (q[0] - 2.4) + '" y="' + (q[1] - 2.4) + '" width="4.8" height="4.8" rx="1.2" fill="' + q[2] + '"/>'; }).join('') : o.kind === 'rice' ? ln('M-6,-6 l2,-1.4 M0,-5 l2.4,.6 M5,-8 l2,-1.4 M-4,-11 l2.4,.4 M2,-12 l2,-1.4 M-6,-16 l2,-1.2 M4,-17 l2.4,.4', '#B79A68', 1.6) : '<path d="M0,-19 C5,-12 5.6,-10 5.6,-7.6 A5.6,5.6 0 0 1 -5.6,-7.6 C-5.6,-10 -5,-12 0,-19 Z" fill="#C07F6E"/>') + '</g>'; };
  K.Curry = function (x, y, o) { var e = function (a, b, p, q, f, s) { return '<ellipse cx="' + n(x + a) + '" cy="' + n(y + b) + '" rx="' + p + '" ry="' + q + '" fill="' + f + '"' + (s ? ' stroke="#8792A8" stroke-width=".9"' : '') + '/>'; }; return e(0, 1.4, 15, 6.8, '#CBD2DF', 1) + e(0, 0, 15, 6.8, '#fff', 1) + e(0, 0, 10.6, 4.6, '#EEF1F6') + (o && o.empty ? '' : e(-3.6, -1.4, 5.4, 3, '#F6F0E2', 0) + '<path d="M' + n(x - 1) + ',' + n(y - 2.6) + ' q6,-3.6 10,1 q.6,4 -5,4.4 q-6,-.4 -5,-5.4 Z" fill="#C98A4E" stroke="#9A6A38" stroke-width=".7"/>' + e(3, -.8, 1.4, .9, '#93AB90') + e(6, .6, 1.4, .9, '#C07F6E')); };
  var R = { x: 372, y: 392, f: 1.62 }; h.R = R;
  h.counter = function (o) { return h.put('CookCounter', R, 0, -30, 0, o); };
  // a place on the counter in front of Grace; its top is at 30
  h.on = function (name, u, o, f) { return h.put(name, R, u, -32, 30.4, o, f, 20); };
})();
/* The helpers of this video: parts of a place, flat cards, a terminal, message chips. No new object. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold };
  var KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, RED = '#C07F6E', FILL = { q: ['#DCE5F4', '#8DA3C4'], a: ['#E1ECE2', '#8FB296'], bad: ['#F4E2DD', RED], off: ['#F3F2EE', '#C3CAD8'], sum: ['#E2DAEA', '#84749B'], w: ['#fff', '#C3CAD8'] };
  var glow = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r || 14) + '"/>'; };
  var at = function (R, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [R.x + R.f * q[0], R.y + R.f * q[1]]; };
  var t = {
    B: B, bold: bold, KP: KP, RED: RED, NAVY: NAVY, GREEN: GREEN, at: at, FILL: FILL,
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    // options in a short form: sentence, word, the sentences of the highlight, the end
    o: function (on, wait, now, off) { return { on: on, wait: wait || 0, now: now || [], off: off }; },
    // ---- places. R: { x, y, f, U, V }
    room: function (name, R, o, f) { return part(k.under(R.x, R.y, R.U, R.V, R.f) + draw(name, R.x, R.y, R.f, f), KP(o)); },
    thing: function (name, R, u, v, o, f, z, hw) { var p = at(R, u, v, z); return k.solid(draw(name, p[0], p[1], R.f, f || {}), o, halo(p[0], p[1], (hw || 40) * R.f, (hw || 40) * .46 * R.f)); },
    who: function (R, u, v, who, o, f) { var p = at(R, u, v); return k.solid(draw('Figure', p[0], p[1], R.f, Object.assign({}, who, f)), o, halo(p[0], p[1], 28 * R.f, 13 * R.f)); },
    person: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (tag ? label(x, y + 38, tag) : ''), o); },
    pic: function (name, x, y, z, o, f, hw) { return part(halo(x, y, (hw || 30) * z, (hw || 30) * .46 * z) + draw(name, x, y, z, f || {}), o); },
    // ---- flat
    net: function (x, y, z, id, o, tag) { return k.brain(x, y, z, id, o, tag); },
    tag: function (s, x, y, o) { return part(label(x, y, s), o); },
    ltag: function (s, x, y, o) { return part(label(0, y, s, null, { left: x }), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part(glow(m.x, y, m.w, m.h, 16) + m.s, KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part(glow(x, y, w, h) + k.paper(x, y, w, h, title, c || NAVY), KP(o)); },
    win: function (x, y, w, h, title, icon, o, fill) { return part(glow(x, y, w, h, 18) + k.win(x, y, w, h, title, icon, fill), KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part(glow(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    sheet: function (x, y, w, h, o) { return part(glow(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    // a message chip: kind q, a, bad, off, sum, w; dash: it is gone
    chip: function (x, y, w, s, kind, o, f) { f = f || {}; var c = FILL[kind], h = f.h || 42; return part(glow(x, y, w, h, 13) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + (f.dash ? 'none' : c[0]) + '" stroke="' + c[1] + '" stroke-width="1.5"' + (f.dash ? ' stroke-dasharray="6 6"' : '') + '/>' + text(f.mid ? x + w / 2 : x + 16, y + h / 2 + 8.2, s, f.mid ? { a: 'middle', s: f.s } : { s: f.s }), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); }, cut: function (x, y, o) { return part(k.cross(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); }
  };
  // a number in a circle, a sheet with two lines, the dos and don'ts, a row of small squares: one square is one request
  k.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', k.work.KP(o)); };
  // a sheet with a name and one line under it
  k.duo = function (x, y, w, a, b, o, c, f, o2) {
    [a, b].forEach(function (q, i) { if ((i ? k.tw(q) : k.tw2(q, 24, 650)) + 42 > w) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), k.work.KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), k.work.KP(o2 || Object.assign({}, o, { now: [] })));
  };
  // two columns of rules: [head line, reason, beat, word of the head, word of the reason]
  k.dos = function (yes, no) {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', yes], ['Do not', '#F6E9E3', no]].forEach(function (c, j) { var x = X[j], n = c[2].length;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + n * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), k.work.KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[0] + ' / ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', k.work.KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), k.work.KP({ on: r[2], now: [r[2]], wait: r[3] })) + k.work.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); }); });
    return s;
  };
  k.squares = function (x, y, n, col, z, c, o, dt, w0) { var s = '', i; for (i = 0; i < n; i++) s += part('<rect x="' + (x + i % col * (z + 6)) + '" y="' + (y + Math.floor(i / col) * (z + 6)) + '" width="' + z + '" height="' + z + '" rx="' + z / 4 + '" fill="' + c + '"/>', k.work.KP(Object.assign({}, o, { wait: (w0 || 0) + i * (dt || 40) }))); return s; };
  k.w = t;
})();
