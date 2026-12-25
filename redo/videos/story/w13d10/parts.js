/* The helpers of this video: the barn of Peter at the left, three village shops at the right, flat cards.
   New objects (PRO.K): JuiceBottle, BottleCrate, VillageShop, CapBox, BottleTable. Also used: objects-farm.js, objects-sort.js (SortTable) */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, box = P.box, r = P.r, n = P.n, mix = P.mix, onU = P.onU, onV = P.onV, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; }, ln = P.stroke;
  var CAP = { old: '#748D72', new: '#84749B', best: '#5B7195' }, WOOD = { t: '#DDC3A0', l: '#C7A67F', r: '#A98862' }, PAPER = { t: '#E6D3B6', l: '#CDB38E', r: '#B09470' };
  var g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; };

  // ---- a bottle of apple juice from the front, 56 wide and 176 high; (x, y) its foot. o.s: size, o.cap: 'old' (green) | 'new' (plum) | 'best' (blue) | 0, o.no: the batch number on the label, o.bad: cloudy juice with bubbles, o.empty, o.far: without the fine lines, o.flat: no shadow
  K.JuiceBottle = function (x, y, o) {
    o = o || {}; var bad = o.bad, J = bad ? ['#B9A987', '#A08F6B', '#85754F'] : ['#E2B384', '#CB9460', '#AC7646'], w = o.far ? 2.4 : 1.3, L = '#7B5B3C', s = '', c = CAP[o.cap] || o.cap, i;
    var body = 'M-10,-150 H10 V-134 C10,-120 28,-116 28,-98 V-8 Q28,0 20,0 H-20 Q-28,0 -28,-8 V-98 C-28,-116 -10,-120 -10,-134 Z', j = 'M-9,-131 H9 C10,-119 26,-114 26,-98 V-9 Q26,-2 19,-2 H-19 Q-26,-2 -26,-9 V-98 C-26,-114 -10,-119 -9,-131 Z';
    var gj = P.lin(-26, 26, [[0, J[2]], [.35, J[0]], [.7, J[1]], [1, J[2]]]);
    if (!o.flat) s += '<ellipse cx="3" cy="0" rx="31" ry="6" fill="#1B2B4D" fill-opacity=".2"' + (o.far ? '' : ' filter="url(#soft2)"') + '/>';
    s += '<defs>' + gj.d + '</defs><path d="' + body + '" fill="#EEF3F6" stroke="' + (o.empty ? '#8793AC' : L) + '" stroke-width="' + w + '" stroke-linejoin="round"/>';
    if (!o.empty) s += '<path d="' + j + '" fill="url(#' + gj.id + ')"/>';
    if (!o.far) s += '<path d="M-19,-96 V-14" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/>';
    if (bad) for (i = 0; i < 9; i++) s += '<circle cx="' + [-14, -4, 9, 17, 2, -9, 12, -2, 5][i] + '" cy="' + [-92, -99, -95, -88, -108, -104, -106, -119, -126][i] + '" r="' + (o.far ? 3 : [2.4, 3, 2.6, 2, 2.4, 1.8, 2, 2.2, 1.8][i]) + '" fill="#F6F2E6" stroke="#85754F" stroke-width=".8"/>';
    s += '<rect x="-27" y="-74" width="54" height="48" fill="#FFFDF8" stroke="#B9A98C" stroke-width="' + w * .8 + '"/>';
    s += o.no ? '<text x="0" y="-40" text-anchor="middle" style="font:700 30px Nunito,sans-serif;fill:#2C4273">' + o.no + '</text>' : P.apple(0, -48, 13, 'red');
    if (c) s += '<rect x="-13" y="-166" width="26" height="19" rx="4" fill="' + c + '" stroke="' + mix(c, '#2B3A5C', .45) + '" stroke-width="' + w + '"/>' + (o.far ? '' : ln('M-7,-162 V-151 M-2.4,-162 V-151 M2.4,-162 V-151 M7,-162 V-151', mix(c, '#2B3A5C', .35), 1.2) + ln('M-9,-164 H9', '#fff', 1.4, .45));
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + (o.s || 1) + ')">' + s + '</g>';
  };
  // ---- a wooden crate with bottles of juice. o.n: 0 to 6 bottles, o.cap, o.bad, o.no: the batch number on its front
  K.BottleCrate = function (x, y, o) {
    o = o || {}; var U = 25, V = 15, H = 20, k0 = o.n === undefined ? 6 : o.n, i, q, s = P.shadow(x, y, -U, U, -V, V) + box(x, y, -U, U, -V, V, 0, H, WOOD, { R: 2.6, f: 1 }) + P.well(x, y, -U + 2.6, U - 2.6, -V + 2.6, V - 2.6, H, 10, 1.6, '#97795A', '#7F6247'), id = 'bc' + (K.BottleCrate.i = (K.BottleCrate.i || 0) + 1);
    // the bottles stand in the crate: the part below its front edge is cut off
    var a = Q(x, y, -U + 2, -V + 2, H - 1), b = Q(x, y, U - 2, -V + 2, H - 1), c = Q(x, y, U - 2, V - 2, H - 1);
    s += '<clipPath id="' + id + '"><path d="M' + n(a[0] - 3) + ',' + n(a[1]) + ' L' + n(b[0]) + ',' + n(b[1]) + ' L' + n(c[0] + 3) + ',' + n(c[1]) + ' V' + n(y - 120) + ' H' + n(a[0] - 3) + ' Z"/></clipPath><g clip-path="url(#' + id + ')">';
    for (i = 0; i < k0; i++) { q = Q(x, y, -15 + (i % 3) * 15, i < 3 ? 6.4 : -6, 4); s += K.JuiceBottle(q[0], q[1], { s: .235, cap: o.cap || 'old', bad: o.bad, far: 1, flat: 1 }); }
    return s + '</g>' + g(onU(x, y, -V, H), o.no ? r(-17, 1.4, 34, 18, '#fff', { s: 1, w: .7, rx: 2 }) + '<text x="0" y="17" text-anchor="middle" style="font:700 18.4px Nunito,sans-serif;fill:#2C4273">' + o.no + '</text>' : ln('M' + (-U + 2) + ',7 H' + (U - 2) + ' M' + (-U + 2) + ',13.4 H' + (U - 2), WOOD.r, 1.2)) + g(onV(x, y, U, H), ln('M' + (-V + 2) + ',7 H' + (V - 2) + ' M' + (-V + 2) + ',13.4 H' + (V - 2), '#8F7150', 1.1));
  };
  // ---- a small village shop with a striped awning, a window and a door. o.c: 'sage' | 'blue' | 'brick'
  K.VillageShop = function (x, y, o) {
    var c = T[(o && o.c) || 'blue'], U = 42, V = 28, H = 50, s = P.shadow(x, y, -U - 3, U + 3, -V - 3, V + 3), a, b, i, w = '';
    s += box(x, y, -U - 4, U + 4, -V - 5, V + 4, 0, 2.6, { t: '#EFECE6', l: '#DAD6CE', r: '#C9C4BB' }) + box(x, y, -U, U, -V, V, 2.6, H, { t: '#F6F1E8', l: '#F1E9DC', r: '#D6CAB8' });
    for (i = 0; i < 4; i++) w += '<circle cx="' + (-U + 13 + i * 9.6) + '" cy="35.6" r="2.5" fill="' + ['#C2655A', '#9DB06A', '#CB9460', '#C2655A'][i] + '"/>';
    a = P.glass(-U + 6, 18, 44, 22, c.g) + w + r(-U + 7.5, 38, 41, 1.6, '#C7A67F') + P.door(U - 24, 16, 17, H - 2.6, c.d, { k: 1.6 }) + P.glass(U - 21.4, 19, 11.8, 13, c.g);
    b = P.glass(-14, 17, 28, 18, c.g);
    s += g(onU(x, y, -V, H), a) + g(onV(x, y, U, H), b);
    s += P.hip(x, y, U + 4, V + 4, H, 23, { t: c.t, m: c.m, d: c.d }, 17);
    return s + P.awning(x, y, -U - 1, U + 1, -V - 13, -V, 38, 47, [c.m, '#FBFAF7'], 9);
  };
  // ---- a cardboard box with bottle caps, from near. o.cap: the kind, o.shut: closed with tape
  K.CapBox = function (x, y, o) {
    o = o || {}; var U = 46, V = 32, H = 40, c = CAP[o.cap] || CAP.old, s = P.shadow(x, y, -U, U, -V, V), i, q, cs = [];
    s += box(x, y, -U, U, -V, V, 0, H, PAPER, { R: 3, f: 1.4 });
    if (o.shut) s += P.plate(x, y, -U + 1, U - 1, -4, 4, H + .3, '#D9C29D', { R: 1 }) + ln('M' + Q(x, y, -U + 2, 0, H + .4).map(n).join(',') + ' L' + Q(x, y, U - 2, 0, H + .4).map(n).join(','), '#9C8159', 1);
    else {
      s += P.well(x, y, -U + 4, U - 4, -V + 4, V - 4, H, 12, 2, '#A98862', '#8D7253');
      for (i = 0; i < 20; i++) { q = Q(x, y, -33 + (i % 5) * 15 + (Math.floor(i / 5) % 2 ? 4 : 0), 20 - Math.floor(i / 5) * 11.4, H - 6 + (i * 7 % 3)); cs.push(q); }
      cs.sort(function (a, b) { return a[1] - b[1]; }).forEach(function (a) { var d = mix(c, '#2B3A5C', .42); s += '<path d="M' + n(a[0] - 9) + ',' + n(a[1] - 4) + ' v5.6 a9,4.6 0 0 0 18,0 v-5.6 Z" fill="' + mix(c, '#2B3A5C', .16) + '" stroke="' + d + '" stroke-width=".9"/><ellipse cx="' + n(a[0]) + '" cy="' + n(a[1] - 4) + '" rx="9" ry="4.6" fill="' + mix(c, '#fff', .28) + '" stroke="' + d + '" stroke-width=".9"/>'; });
    }
    return s + g(onU(x, y, -V, H), r(-16, 11, 32, 18, '#FFFDF8', { s: 1, w: .8, rx: 2 }) + '<ellipse cx="0" cy="20" rx="8" ry="6" fill="' + c + '"/>');
  };
  // ---- the work table with bottles in a row. o.n, o.cap: the caps (0: the bottles are open), o.caps: a small heap of caps at the end
  K.BottleTable = function (x, y, o) {
    o = o || {}; var U = 52, V = 16, H = 27, s = P.shadow(x, y, -U, U, -V, V), i, q, k0 = o.n === undefined ? 5 : o.n;
    [[-U + 3, V - 8], [U - 8, V - 8], [-U + 3, -V + 3], [U - 8, -V + 3]].forEach(function (p) { s += box(x, y, p[0], p[0] + 5, p[1], p[1] + 5, 0, H - 3, WOOD, { R: 1.4, f: .6 }); });
    s += box(x, y, -U, U, -V, V, H - 5, H, WOOD, { R: 3, f: 1 });
    for (i = 0; i < k0; i++) { q = Q(x, y, -40 + i * 15, 1, H); s += K.JuiceBottle(q[0], q[1], { s: .235, cap: o.cap, far: 1 }); }
    return s;
  };

  var A = { x: 296, y: 356, f: 1.08 }, SX = [706, 896, 1086], SY = 262, SC = ['sage', 'blue', 'brick'];
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, CAP: CAP, A: A, SX: SX, SY: SY,
    CUSTOMER: { top: '#8DA3C4', topD: '#6E86AB', hair: '#6E5038', cut: 'long', wears: 'cardigan', pants: '#5A5048', pantsD: '#483F38' },
    // ---- the barn at the left. o.table: options of the table, c: what stands on it; o.press 0: no press
    PU: [84, -20], barn: function (o, c) {
      var f = A.f, p = at(A, -62, 26), tb = at(A, 14, 10), h = at(A, t.PU[0], t.PU[1]);
      return part(k.under(A.x, A.y, 112, 72, f) + draw('BarnRoom', A.x, A.y, f, { bare: 1 }), KP({ on: 0 })) + (o.press === 0 ? '' : k.solid(draw('ApplePress', p[0], p[1], f * 1.05, { jug: 1 }), o.press || { on: 0 }, halo(p[0], p[1], 44, 22))) + (o.table === 0 ? '' : k.solid(draw('BottleTable', tb[0], tb[1], f, c || {}), o.table || { on: 0 }, halo(tb[0], tb[1], 62, 28))) + (o.table2 ? k.solid(draw('BottleTable', tb[0], tb[1], f, o.c2), o.table2, halo(tb[0], tb[1], 62, 28)) : '') + k.solid(draw('Figure', h[0], h[1], f * 1.06, Object.assign({ flip: 1 }, k.CAST.Peter, o.f)), o.peter, halo(h[0], h[1], 32, 14)) + part(label(h[0] + 10, 536, 'Peter', [h[0], h[1] + 6]), o.peter);
    },
    // the three shops; o: options of the three, y: their floor, z: their size
    shops: function (o, y, z, step) { return SX.map(function (x, i) { var q = typeof o.wait === 'string' && step ? k.when(o.on, o.wait) + i * step : o.wait; return part(halo(x, (y || SY) + 6, 84 * (z || 1.12) / 1.12, 40) + draw('VillageShop', x, y || SY, z || 1.12, { c: SC[i] }), Object.assign({}, o, { wait: q }, o.first && i ? { now: o.first } : {})); }).join(''); },
    // the two crates in front of shop i; side 0: left, 1: right
    cr: function (i, side) { return [SX[i] - 46 + side * 92, 372]; },
    apples: function (i, o) { var q = t.cr(i, 0); return part(halo(q[0], q[1], 46, 21) + draw('FarmCrate', q[0], q[1], 1, {}), o); },
    juice: function (i, side, o, f, id) { var q = t.cr(i, side); return part((id ? '<g id="' + id + '">' : '') + halo(q[0], q[1], 46, 21) + draw('BottleCrate', q[0], q[1], 1, f) + (id ? '</g>' : ''), o); },
    // the telephone line from the barn to the three shops
    TY: 474, calls: function (o, step, c) { var y = t.TY; return part('<path class="wire" pathLength="1" d="M492,' + y + ' H' + SX[2] + '" stroke="' + (c || NAVY) + '" stroke-width="2.4"/>', Object.assign({}, o, { cls: 'draw keep' })) + SX.map(function (x, i) { return part(arrow('M' + x + ',' + y + ' V424', [x, 412], c || NAVY, { a: -90 }), Object.assign({}, o, { cls: 'draw keep', wait: k.when(o.on, o.wait) + 300 + i * (step || 350) })); }).join(''); },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    sheet: function (x, y, w, h, o) { return part('<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" style="fill:#FEFEFD"/>', KP(o)); },
    bottle: function (x, y, s, f, o) { return part(halo(x, y, 46 * s, 16 * s) + draw('JuiceBottle', x, y, s, f), o); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    row: function (x, y, w, a, b, o, bad) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, { a: 'end', s: bold + (bad ? ';fill:#8E4636' : '') }) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    // a switch, 84 wide: on = navy, off = grey. (x, y) its middle
    toggle: function (x, y, on, o) { return part('<rect x="' + (x - 42) + '" y="' + (y - 23) + '" width="84" height="46" rx="23" fill="' + (on ? NAVY : '#C9D0DD') + '"/><circle cx="' + (x + (on ? 19 : -19)) + '" cy="' + y + '" r="17" fill="#fff"/>', KP(o)); },
    dot: function (x, y, c) { return '<circle cx="' + x + '" cy="' + (y - 9) + '" r="7" fill="' + c + '"/><path d="M' + (x - 12) + ',' + (y + 13) + ' q0,-13 12,-13 q12,0 12,13 Z" fill="' + c + '"/>'; }
  };
  k.v13 = t;
  (function () { var part = k.part, text = k.text, label = k.label, arrow = k.arrow, NAVY = k.NAVY, GREEN = k.GREEN, KP = k.work.KP, bold = 'font-weight:650', B = { s: bold };
  k.duo = function (x, y, w, a, b, o, c, f, o2) {
    [a, b].forEach(function (q, i) { if (k.tw(q) + (i ? 42 : 48) > w) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, { s: 'font-weight:650' }), KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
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
})();
