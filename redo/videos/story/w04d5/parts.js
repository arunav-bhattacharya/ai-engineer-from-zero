/* The helpers of this video: flat papers, windows, rows, arrows, and the kitchen of Sam with its recipe card.
   New objects (PRO.K): Loaf (a loaf of bread), Rolls (three bread rolls), DoughPizza (a flat pizza; bad: it sticks), RecipeCard (a card on the door of a fridge), DoughBowl */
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
  k.h = h;

  // ---- food from one dough
  var E = ' stroke="#9A7342" stroke-width=".9" stroke-linejoin="round"';
  K.Loaf = function (x, y) { var g = P.lin(-18, 18, [[0, '#C99A5E'], [.5, '#DDB077'], [1, '#C99A5E']]); return '<ellipse cx="' + n(x) + '" cy="' + n(y + 1) + '" rx="21" ry="6" fill="#1B2B4D" fill-opacity=".16"/><g transform="translate(' + n(x) + ' ' + n(y) + ')"><defs>' + g.d + '</defs><path d="M-19,-4 C-21,-15 -12,-18 0,-18 C12,-18 21,-15 19,-4 C18,2 10,3.4 0,3.4 C-10,3.4 -18,2 -19,-4 Z" fill="url(#' + g.id + ')"' + E + '/>' + ln('M-10,-14.6 q3.6,2.6 3,7.4 M-1.6,-16 q3.6,2.8 3,7.8 M7,-15 q3.4,2.6 2.8,7.2', '#F3DDB4', 2.2) + '</g>'; };
  K.Rolls = function (x, y) { return [[-10, -2], [9, -3], [0, 3]].map(function (q) { return '<g transform="translate(' + n(x + q[0]) + ' ' + n(y + q[1]) + ')"><ellipse cx="0" cy="1" rx="10" ry="3.4" fill="#1B2B4D" fill-opacity=".14"/><path d="M-9,-2 C-9,-9.6 9,-9.6 9,-2 C9,2.4 -9,2.4 -9,-2 Z" fill="#DDB077"' + E + '/>' + ln('M-4,-5.6 q4,-2 8,0', '#F3DDB4', 1.8) + '</g>'; }).join(''); };
  K.DoughPizza = function (x, y, o) { o = o || {}; var e = function (a, b, p, q, f, s) { return '<ellipse cx="' + n(x + a) + '" cy="' + n(y + b) + '" rx="' + p + '" ry="' + q + '" fill="' + f + '"' + (s ? E : '') + '/>'; }; if (o.bad) return '<path d="M' + n(x - 20) + ',' + n(y) + ' c-3,-7 8,-6 10,-9 c4,-4 9,1 14,0 c8,-2 9,4 14,6 c5,3 0,7 -5,8 c-2,5 -8,1 -13,3 c-6,2 -8,-2 -13,-1 c-5,0 -9,-3 -7,-7 Z" fill="#EBD5AC"' + E + '/>' + ln('M' + n(x - 9) + ',' + n(y - 2) + ' q5,-3 9,0 M' + n(x + 3) + ',' + n(y + 2) + ' q5,-2 8,0', '#C9A873', 1.2); return e(0, 1.6, 20, 9.6, '#C99A5E', 1) + e(0, 0, 20, 9.6, '#E3B679', 1) + e(0, -.2, 16.4, 7.6, '#EFD9A4') + [[-7, -2.4], [4, -4], [8, 1.4], [-2, 3.4], [-11, 1.6]].map(function (q) { return e(q[0], q[1], 3, 1.6, '#C07F6E'); }).join('') + [[-1.4, -1], [3.4, 1.4], [-6, 1.4]].map(function (q) { return e(q[0], q[1], 1.6, .9, '#748D72'); }).join(''); };
  K.DoughBowl = function (x, y) { return '<ellipse cx="' + n(x) + '" cy="' + n(y + 1) + '" rx="13" ry="4.4" fill="#1B2B4D" fill-opacity=".16"/><g transform="translate(' + n(x) + ' ' + n(y) + ')"><path d="M-15,-11 C-14,-1 -8,2 0,2 C8,2 14,-1 15,-11 Z" fill="#A9BEDC" stroke="#5F7396" stroke-width=".9"/><ellipse cx="0" cy="-11" rx="15" ry="5" fill="#DCE5F4" stroke="#5F7396" stroke-width=".9"/><path d="M-11.6,-11 C-11,-18 11,-18 11.6,-11 C8,-7.6 -8,-7.6 -11.6,-11 Z" fill="#EFDDB8" stroke="#B79A68" stroke-width=".8"/></g>'; };
  // the card on the door of the fridge of HomeKitchen: (x, y) = the middle of the floor of the room; o.no: its number
  K.RecipeCard = function (x, y, o) { o = o || {}; return '<g transform="' + onU(x, y, 38, 76) + '"><rect x="75" y="32" width="18" height="24" rx="1.4" fill="#fff" stroke="#5F7396" stroke-width=".9"/><rect x="75" y="32" width="18" height="5" rx="1.4" fill="' + (o.no === 4 ? '#5E9698' : '#C07F6E') + '"/><path d="M78,42 h12 M78,46.4 h12 M78,50.8 h8" stroke="#8793AC" stroke-width="1.3"/><circle cx="84" cy="32.6" r="1.7" fill="#2C4273"/></g>'; };

  var R = { x: 372, y: 392, f: 1.55 };
  h.R = R;
  // the kitchen: the room, the table at the front, Sam behind the table
  h.kitchen = function (sam, f, go) { var t = h.at(R, 20, -26); return h.put('HomeKitchen', R, 0, 0, 0, { on: 0 }) + h.inr('Sam', R, 0, 14, { on: 0, off: go && go.on, now: sam }, f) + (go ? h.inr('Sam', R, 66, 30, { on: +go.on.split('@')[0], off: go.off, wait: '@' + go.on.split('@')[1], now: sam }, { pose: 'type' }) + (go.off ? h.inr('Sam', R, 0, 14, { on: +go.off, now: sam }, f) : '') : '') + h.raw(draw('KitchenTable', t[0], t[1], R.f), { on: 0 }); };
  // a place on the table; its top is at 30
  h.onT = function (name, u, v, o, f) { return h.put(name, R, 20 + u, -26 + v, 30.6, o, f, 22); };
  h.fr = function (no, o) { return h.raw(ring(R.x + 116 * 1.55 - 8, R.y - 0, 1, 1).slice(0, 0) + draw('RecipeCard', R.x, R.y, R.f, { no: no }), o); };
  // the recipe as a large sheet; the water row is separate. o: its times
  h.recipe = function (x, y, w, no, c, o, water) { return h.paper(x, y, w, 236, 'Dough' + (no ? ', card ' + no : ''), c, o) + h.row(x, y + 100, w, 'Flour', '500 g', { on: o.on, off: o.off, wait: o.wait }) + h.row(x, y + 204, w, 'Salt', '10 g', { on: o.on, off: o.off, wait: o.wait }) + (water ? h.row(x, y + 152, w, 'Water', water, { on: o.on, off: o.off, wait: o.wait }) : ''); };
  // one result of the dough: the food, its name
  h.food = function (kind, x, y, z, o, name, f) { return h.pic(kind, x, y, z, o, f, 24) + (name ? h.txt(x, y + 58, name, { on: o.on, wait: o.wait }, { a: 'middle' }) : ''); };
  // the four labelled lines of a reply: names, and bars in place of the words
  h.four = function (x, y, w, o, g) { return ['Issue', 'Amount', 'Account', 'Next step'].map(function (q, i) { return h.raw(text(x, y + i * (g || 38), q, B) + h.bar(x + 124, y - 8 + i * (g || 38), [w - 124, w - 170, w - 150, w - 134][i]), Object.assign({}, o, { wait: (typeof o.wait === 'string' ? k.when(o.on, o.wait) : o.wait || 0) + i * 160 })); }).join(''); };
})();
