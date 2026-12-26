/* The places of this video: two bedrooms with painters, a bathroom wall with a pipe, tiles and a cabinet, a site manager with a helmet, the crews.
   First the 3D objects (only PRO), then the helpers of the scenes (k.h9). u: right and down, v: right and up, z: up. One centimeter is half a unit. */
(function () {
  'use strict';
  var P = PRO, K = P.K, Q = P.Q, OAK = P.OAK, box = P.box, face = P.face, onU = P.onU, onV = P.onV, r = P.r, n = P.n, HL = P.HL, lw = P.lw, shadow = P.shadow;
  var line = function (d, c, w, a) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + n(w) + '" stroke-linecap="round" stroke-linejoin="round"' + (a || '') + '/>'; };
  var EDGE = { t: '#CDB79C', l: '#BBA386', r: '#A88F72' }, COPPER = '#C58E72', COPPERD = '#9C6A52';
  // a bedroom. o.c: the colour of the new paint, o.ready: the left wall has it too
  var BU = 62, BV = 56, BH = 98;

  // ---- the people of the house: work clothes, a thing in the hand. o.job: paint | pipe | tile | fit | lead
  var JOB = {
    paint: { top: '#EFECE4', topD: '#D3CEC2', pants: '#E6E2D8', pantsD: '#CBC5B8', hair: '#7A5236' },
    pipe: { top: '#647382', topD: '#505E6C', pants: '#647382', pantsD: '#505E6C', hair: '#2F2A2A', skin: '#B98A6B', skinD: '#A1745A' },
    tile: { top: '#B29A7C', topD: '#968064', pants: '#6E675C', pantsD: '#5A544A', hair: '#A8794F' },
    fit: { top: '#C9BBA4', topD: '#AE9F87', pants: '#4B5A70', pantsD: '#3C495C', hair: '#8C9099' },
    lead: { top: '#E9E4DA', topD: '#CEC7B9', pants: '#4B4F5C', pantsD: '#3C404B', hair: '#6B3F2C', skin: '#D3A688', skinD: '#BD9073', long: 1 }
  };
  var ARM = { carry: [6.6, -56.5, 10, -48, 17.4, -48.6], walk: [6.6, -56.5, 10, -48, 17.4, -48.6], hold: [6.4, -56.5, 11, -52, 14.6, -60], raise: [6, -57, 14.6, -65, 14.6, -79], phone: [6.4, -56.5, 9.4, -47.6, 14.6, -52.6], stand: [6.6, -56.5, 9, -47, 9.4, -38], type: [6.2, -56, 9, -46, 13.6, -42] };

  // ---- the bathroom. The back wall is 168 units long; a pipe at 80 centimeters is 40 units from the left corner
  var U = 84, V = 38, H = 94, PZ = 32; P.BATH = { U: U, V: V, H: H, z: PZ, u: function (cm) { return -U + cm / 2; } };
})();

// ---- the helpers of the scenes: k.h9
(function () {
  if (!window.KIT) return;
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var G = { x: 352, y: 448, f: 2.1 }, RED = '#C07F6E', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; }, U = P.BATH.u, V = P.BATH.V, Z = P.BATH.z;
  var P1 = { c: '#A9BFA2' }, P2 = { c: '#A8BCD0' };
  var t = {
    B: B, bold: bold, KP: KP, at: at, G: G, RED: RED, CLAY: '#C68F72', TEAL: '#8FB9B6', BLUE: '#8DA3C4', P1: P1, P2: P2, U: U, V: V, Z: Z,
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    model: function (x, y, z, id, o, n) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (n === 0 ? '' : label(x, y + 92 * z + 18, n || 'Model')), o); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || k.NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (r, i) { return text(x + 22, y + 38 + i * 34, r, i ? {} : B); }).join(''), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    line: function (x, y, w, s, o, b) { return part('<rect class="hl" x="' + (x + 14) + '" y="' + (y - 32) + '" width="' + (w - 28) + '" height="46" rx="8"/>' + text(x + 26, y, s, b ? B : {}), KP(o)); },
    cell: function (x, y, w, s, o, c) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 28) + '" width="' + (w + 10) + '" height="56" rx="11"/><rect x="' + x + '" y="' + (y - 23) + '" width="' + w + '" height="46" rx="8" fill="' + ({ x: '#F6E9E4', v: '#EAF1E8', b: '#E6ECF6', s: '#DDE8D9', t: '#D3E6E4', o: '#EFE3D0' }[c] || '#fff') + '" stroke="' + ({ x: RED, v: k.GREEN, b: '#8DA3C4', s: '#93AB90', t: '#8FB9B6', o: '#C6AE8A' }[c] || '#B9C1D0') + '" stroke-width="1.6"/>' + text(x + w / 2, y + 8.4, s, { a: 'middle' }), KP(o)); },
    code: function (x, y, w, title, lines, o, H) { H = H || 40; var a = t.paper(x, y, w, 76 + lines.length * H, title, '#8793AC', o); return a + lines.map(function (l, i) { var ly = y + 86 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1], now: l[2] || [], wait: l[3] || 0 }); }).join(''); },
    page: function (x, y, z, c) { return k.page(x, y, z, c); },
    sq: function (x, y, c) { var m = [x + 19, y]; return '<rect x="' + x + '" y="' + (y - 19) + '" width="38" height="38" rx="7" fill="' + ({ x: '#F6E9E4', v: '#EAF1E8' }[c] || '#fff') + '" stroke="' + ({ x: RED, v: k.GREEN }[c] || '#B9C1D0') + '" stroke-width="1.6"/>' + (c === 'x' ? '<path d="M' + (m[0] - 7) + ',' + (y - 7) + ' l14,14 m0,-14 l-14,14" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>' : c === 'v' ? k.tick(m[0], y) : ''); },
    // a person of a crew in a place g at (u, v), in front of the room
    crew: function (g, u, v, f, o, z) { var q = at(g, u, v); z = z || g.f; return k.solid(draw('Crew', q[0], q[1], z, f), o, halo(q[0], q[1], 24 * z, 11 * z)); },
    // the bathroom, one drawing for each layer
    bath: function (o, g) { g = g || G; return part(draw('BathRoom', g.x, g.y, g.f), KP(o)); },
    tub: function (o, g) { g = g || G; return part(draw('Tub', g.x, g.y, g.f), KP(o)); },
    ring: function (cm, z, g) { g = g || G; var q = at(g, U(cm), V, z === undefined ? Z : z); return '<ellipse class="halo" cx="' + q[0] + '" cy="' + q[1] + '" rx="' + 22 * g.f + '" ry="' + 22 * g.f + '"/>'; },
    pipe: function (cm, o, g, id) { g = g || G; return part(t.ring(cm, Z, g) + (id ? '<g id="' + id + '">' : '') + draw('WallPipe', g.x, g.y, g.f, { cm: cm }) + (id ? '</g>' : ''), KP(o)); },
    tiles: function (cm, o, g) { g = g || G; var q = at(g, 0, V, 38); return part(draw('WallTiles', g.x, g.y, g.f, { cm: cm }) + draw('WallPipe', g.x, g.y, g.f, { cm: cm, end: 1 }) + '<g transform="' + P.onU(g.x, g.y - 0, V * g.f, 0) + '"><rect class="ring" x="' + -84 * g.f + '" y="' + -78 * g.f + '" width="' + 168 * g.f + '" height="' + 78 * g.f + '"/></g>', KP(o)); },
    cabinet: function (f, o, g) { g = g || G; var q = at(g, U(80), V - (f.away || 0) - 6, 14); return part(halo(q[0], q[1] - 20 * g.f, 44 * g.f, 42 * g.f) + draw('Cabinet', g.x, g.y, g.f, f), KP(o)); },
    // a bedroom g with the paint p of the colour w, and what stands in it
    room: function (g, o) { return part(k.under(g.x, g.y, 62, 56, g.f) + draw('WorkRoom', g.x, g.y, g.f), KP(o)); },
    paint: function (g, w, p, o) { return part(draw('Paint', g.x, g.y, g.f, { p: p, c: w.c }), KP(o)); },
    bed: function (g, f, o) { var q = at(g, 6, -14); return k.solid(draw('WorkBed', q[0], q[1], g.f, f || {}), KP(o)); },
    can: function (g, w, o) { var q = at(g, 30, 24); return part(draw('PaintCan', q[0], q[1], g.f, { c: w.c }), KP(o)); },
    // the painter at the edge of the new paint
    // the roller is drawn here, from the hand up to the wall: the drawn people have nothing in the hand
    painter: function (g, w, p, o, who) { var u = -62 + 124 * p - 7, q = at(g, u, 43), f = g.f, hx = q[0] + 15 * f, hy = q[1] - 50 * f, pt = function (a, b) { return (hx + a * f).toFixed(1) + ',' + (hy + b * f).toFixed(1); };
      var roller = '<path d="M' + pt(-1, 6) + ' L' + pt(2, -13) + ' h' + 9 * f + ' v' + -6 * f + '" fill="none" stroke="#46536E" stroke-width="' + 1.9 * f + '" stroke-linecap="round" stroke-linejoin="round"/><rect x="' + (hx + 2 * f) + '" y="' + (hy - 25 * f) + '" width="' + 17 * f + '" height="' + 8 * f + '" rx="' + 3 * f + '" fill="' + w.c + '" stroke="#46536E" stroke-width="1.3"/>';
      return k.solid(draw('Crew', q[0], q[1], f, { job: 'paint', pose: 'type', c: w.c, who: who }) + roller, o, halo(q[0], q[1], 24 * f, 11 * f)); },
    len: function (x, y, w, s, c, h) { h = h || 40; return '<rect x="' + x + '" y="' + (y - h / 2) + '" width="' + w.toFixed(1) + '" height="' + h + '" rx="6" fill="' + c + '"/>' + (s ? text(x + 14, y + 8.4, s) : ''); },
    PAINT2: { hair: '#2F2A2A', skin: '#8A5F47', skinD: '#744D38' }
  };
  var arrow = k.arrow, NAVY = k.NAVY, GREEN = k.GREEN;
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
  k.h9 = t;
})();
