/* The places of this video: a stop in front of an airport and a shuttle van with eight seats. The suitcase is Trolley of objects-hotel.js.
   New objects, PRO.K:
   VanBack {off}             the far half of the van: shadow, floor, far wall, eight empty seats, the driver (off: 1 no driver)
   VanFront {door}           the near half: the side with its windows, the front, the rim of the open roof; door: 1 the door is open
   VanGuest {…look}          a person who sits in the van. The eight seats are PRO.VAN.seat[i], from the back to the front
   VanMini {n, at}           the full van with n guests, or guests in the seats of the list at, in one drawing (for small pictures)
   StopGround {wall, U0, U1} pavement, kerb and road; wall: 1 the front of the airport stands behind the road
   StopSign                  a pole with a sign of a van
   The projection is the same: u right and down, v right and up, z up. The front of the van looks to the right. People are 0.8 of the van scale. */
(function () {
  'use strict';
  var P = PRO, K = P.K, Q = P.Q, T = P.T, box = P.box, face = P.face, onU = P.onU, onV = P.onV, r = P.r, n = P.n, HL = P.HL, shadow = P.shadow, lw = P.lw;
  var ln = function (d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
  var A = -68, B = 66, C = 55, V = 25, Z0 = 8, SILL = 32, TOP = 72, SEAT = { t: '#A9BDDA', l: '#8DA3C4', r: '#6E86AB' }, WALL = { t: '#FFFFFF', l: '#F7F5F1', r: '#E6E3DD' };
  var G = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; }, qd = function (x, y, a, f, o) { return face(a.map(function (p) { return Q(x, y, p[0], p[1], p[2] || 0); }), f, o); };
  var LOOK = [{ top: '#B79A72', topD: '#977C58', hair: '#7A4A2E' }, { top: '#5E9698', topD: '#47787B', hair: '#2F2A2A', long: 1 }, { top: '#8A8F9C', topD: '#6F7482', hair: '#B9B4AB' }, { top: '#93AB90', topD: '#748D72', hair: '#241D1B', skin: '#8A5F47', skinD: '#744D38' }, { top: '#C48C7D', topD: '#A06353', hair: '#2B2523', long: 1 }, { top: '#A394B8', topD: '#84749B', hair: '#B08A5A', long: 1 }, { top: '#46536E', topD: '#36425C', hair: '#8A6A4A' }, { top: '#D3BFA6', topD: '#BCA688', hair: '#3A2F2B', skin: '#8A5F47', skinD: '#744D38', long: 1 }, { top: '#7F9158', topD: '#677843', hair: '#4A3325' }];
  P.VAN = { seat: [[-52, 11], [-52, -11], [-28, 11], [-28, -11], [-4, 11], [-4, -11], [20, 11], [20, -11]], door: [36, -42], look: LOOK, A: A, B: B, V: V };
})();
/*KIT*/
/* The run of facts/slots.py (the rule of labs/w11/batching_sim.py): place, start, length of each reply */
window.SLOTS8 = {"static":[[0,0,40],[1,0,20],[2,0,300],[3,0,10],[4,0,10],[5,0,10],[6,0,40],[7,0,10],[0,300,20],[1,300,10],[2,300,10],[3,300,300],[4,300,300],[5,300,10],[6,300,20],[7,300,10],[0,600,300],[1,600,10],[2,600,10],[3,600,20],[4,600,10],[5,600,300],[6,600,10],[7,600,20],[0,900,10],[1,900,20],[2,900,40],[3,900,300],[4,900,20],[5,900,10],[6,900,40],[7,900,20],[0,1200,10],[1,1200,20],[2,1200,40],[3,1200,10],[4,1200,10],[5,1200,10],[6,1200,20],[7,1200,300]],"cont":[[0,0,40],[1,0,20],[2,0,300],[3,0,10],[4,0,10],[5,0,10],[6,0,40],[7,0,10],[3,10,20],[4,10,10],[5,10,10],[7,10,300],[1,20,300],[4,20,10],[5,20,20],[3,30,10],[4,30,300],[0,40,10],[3,40,10],[5,40,20],[6,40,10],[0,50,300],[3,50,10],[6,50,20],[3,60,10],[5,60,20],[3,70,40],[6,70,300],[5,80,20],[5,100,10],[3,110,40],[5,110,20],[5,130,10],[5,140,20],[3,150,40],[5,160,10],[5,170,10],[5,180,10],[3,190,20],[5,190,300]]};
/* The scenes: the stop in some sizes, the chip as squares of one gigabyte, flat cards and bars */
(function () {
  var k = KIT, P = PRO, Q = P.Q, V = P.VAN, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; }, L = V.look;
  var t = {
    B: B, bold: bold, KP: KP, at: at, L: L, MAX: k.CAST.Max, RED: '#C07F6E', MUTE: '#8793AC', WEIGHT: '#8DA3C4', MATH: '#5E9698', NOTE: '#8E9F66', PALE: '#EEF0F4',
    // the stop: ground, sign, van in layers, people. A person has 0.8 of the scale of the van
    ground: function (g, o, f) { return part(draw('StopGround', g.x, g.y, g.f, f || {}), KP(o)); },
    sign: function (g, o, u) { var q = at(g, u === undefined ? -118 : u, -48); return part(draw('StopSign', q[0], q[1], g.f), KP(o)); },
    vanB: function (g, o, f) { var c = at(g, 0, 0); return part(halo(c[0], c[1] + 6 * g.f, 104 * g.f, 50 * g.f) + draw('VanBack', g.x, g.y, g.f, f || {}), KP(o)); },
    vanF: function (g, o, f) { return part(draw('VanFront', g.x, g.y, g.f, f || {}), KP(o)); },
    guest: function (g, i, who, o) { var q = at(g, V.seat[i][0], V.seat[i][1]); return part('<circle class="halo" cx="' + q[0] + '" cy="' + (q[1] - 36 * g.f) + '" r="' + 24 * g.f + '"/>' + draw('VanGuest', q[0], q[1], g.f, who), KP(o)); },
    // eight circles that show the free seats
    free: function (g, L, o) { return part(L.map(function (i) { var q = at(g, V.seat[i][0] - 2, V.seat[i][1], 30); return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + 11.5 * g.f + '" fill="none" stroke="' + NAVY + '" stroke-width="2.2" stroke-dasharray="5 4"/>'; }).join(''), KP(o)); },
    man: function (g, u, v, who, o, f, id) { var q = at(g, u, v); return part((id ? '<g id="' + id + '">' : '') + halo(q[0], q[1], 24 * g.f, 11 * g.f) + draw('Figure', q[0], q[1], g.f * .8, Object.assign({}, who, f)) + (id ? '</g>' : ''), KP(o)); },
    bag: function (g, u, v, o, c, id) { var q = at(g, u, v); return part((id ? '<g id="' + id + '">' : '') + halo(q[0], q[1], 16 * g.f, 8 * g.f) + draw('Trolley', q[0], q[1], g.f * .8, c ? { f: c } : {}) + (id ? '</g>' : ''), KP(o)); },
    mini: function (x, y, z, n, o, f) { return part(halo(x, y + 5 * z, 104 * z, 50 * z) + draw('VanMini', x, y, z, Object.assign({ n: n }, f)), KP(o)); },
    // the van as a small flat sign
    icon: function (x, y, z, c) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M-10,-7 h13 l6,6 v7 h-19 Z" fill="' + (c || NAVY) + '"/><path d="M-7.4,-4.6 h4.4 v4 h-4.4 Z M-1,-4.6 h3 l3.4,4 h-6.4 Z" fill="#fff"/><circle cx="-5" cy="6.4" r="2.7" fill="#fff" stroke="' + (c || NAVY) + '" stroke-width="1.6"/><circle cx="4.6" cy="6.4" r="2.7" fill="#fff" stroke="' + (c || NAVY) + '" stroke-width="1.6"/></g>'; },
    // squares in a grid: L = the numbers of the squares, w = squares in one row
    cells: function (x, y, L, w, c, gap, fill, edge) { return L.map(function (i) { return '<rect x="' + (x + (i % w) * (c + gap)).toFixed(1) + '" y="' + (y + Math.floor(i / w) * (c + gap)).toFixed(1) + '" width="' + c + '" height="' + c + '" rx="' + Math.min(4, c / 6) + '" fill="' + fill + '" stroke="' + (edge || '#C3CAD8') + '" stroke-width="1"/>'; }).join(''); },
    seq: function (n, a) { for (var o = [], i = 0; i < n; i++) o.push((a || 0) + i); return o; },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    line: function (x, y, s, o, st, a) { return part(text(x, y, s, { s: st || '', a: a || '' }), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    win: function (x, y, w, h, title, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title), KP(o)); },
    // a bar with its value at the right; the pale band behind it shows with the highlight
    bar: function (x, y, w, h, c, v, o) { return part('<rect class="hl" x="' + (x - 8) + '" y="' + (y - h / 2 - 7) + '" width="' + (w + (v ? k.tw(v) + 34 : 16)) + '" height="' + (h + 14) + '" rx="8"/><rect x="' + x + '" y="' + (y - h / 2) + '" width="' + w.toFixed(2) + '" height="' + h + '" rx="' + Math.min(6, w / 3).toFixed(1) + '" fill="' + c + '"/>' + (v ? text(x + w + 14, y + 8.2, v, B) : ''), KP(o)); },
    badge: function (x, y, c, r) { r = r || 14; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + ({ bad: '#F6E9E4', ok: '#EAF1E8' }[c]) + '" stroke="' + ({ bad: '#C07F6E', ok: GREEN }[c]) + '" stroke-width="1.8"/>' + (c === 'ok' ? k.tick(x, y) : '<path d="M' + (x - 5) + ',' + (y - 5) + ' l10,10 m0,-10 l-10,10" stroke="#C07F6E" stroke-width="2.6" stroke-linecap="round"/>'); },
    mark: function (x, y, c, o) { return part(t.badge(x, y, c), KP(o)); },
    // a small person for a list of users
    head: function (x, y, c) { return '<circle cx="' + x + '" cy="' + (y - 5) + '" r="4.6" fill="' + c + '"/><path d="M' + (x - 8) + ',' + (y + 9) + ' a8,8.6 0 0 1 16,0 Z" fill="' + c + '"/>'; }
  };
  // the times of one trip on the data center chip, in ms: 16 GB at 3.35 TB/s; 8 billion weights x 2 operations at 1,000 trillion a second
  t.TRIP = 16 / 3.35; t.ONE = .016; t.EIGHT = .128;
  k.v8 = t;
})();
