/* The helpers of this video: the kitchen of Victor at the left, the page of a recipe and the fish at the right, flat cards for the plan.
   New objects: VictorKitchen, FishTableTop (a table with a board and a fish, whole or cut), IceTub. Also used: objects-clinic.js (P.room), objects-kitchen.js (Cook) */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, box = P.box, face = P.face, r = P.r, n = P.n, onU = P.onU, onV = P.onV, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var ln = function (d, c, w, o) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (o ? ' stroke-opacity="' + o + '"' : '') + '/>'; };
  var STEEL = { t: '#E6EAF1', l: '#C9D1DF', r: '#A9B2C4' }, CUP = { t: '#F4F1EB', l: '#EDE6DA', r: '#DDD5C8' }, CLIP = 0;

  // ---- a fish from above, 60 long, its middle at (0, 0). cut: four pieces with a gap between them
  var BODY = 'M-29,0 Q-20,-11 -2,-10.4 Q12,-9.6 19.4,-2.6 L29,-9.6 Q26.6,0 29,9.6 L19.4,2.6 Q12,9.6 -2,10.4 Q-20,11 -29,0 Z';
  var whole = function () {
    return '<path d="M-6,-10 Q2,-17 9,-8.6 Z M-2,10 Q3,14.6 8,9 Z" fill="#7F97AE" stroke="#566D85" stroke-width=".8" stroke-linejoin="round"/><path d="' + BODY + '" fill="#A9BFD1" stroke="#566D85" stroke-width="1" stroke-linejoin="round"/><path d="M-27,1.6 Q-18,8.6 -2,8.8 Q11,8 18,2.4 Q4,4.6 -10,3.8 Q-20,3.4 -27,1.6 Z" fill="#E4EBF1"/>' + ln('M-17.4,-8 Q-13.4,0 -17.4,8', '#566D85', 1) + ln('M-9,-5 q2,2 0,4 M-3,-6 q2,2 0,4 M3,-5.6 q2,2 0,4 M9,-4.6 q2,2 0,4 M-6,-1 q2,2 0,4 M0,-1.4 q2,2 0,4 M6,-1.2 q2,2 0,4', '#7F97AE', .9) + ln('M22,-2 L27,-5.6 M22,2 L27,5.6 M22.6,0 H26.6', '#7F97AE', .9) + '<circle cx="-22.4" cy="-1.6" r="1.9" fill="#fff" stroke="#566D85" stroke-width=".7"/><circle cx="-22.4" cy="-1.6" r=".9" fill="#1F2A44"/>';
  };
  var fish = function (cut) {
    if (!cut) return whole();
    var X = [[-34, -14, -7], [-14, -2, -2.2], [-2, 10, 2.6], [10, 34, 7.4]], H = { '-14': 10, '-2': 10.4, '10': 9 }, s = '';
    X.forEach(function (c) { var id = 'fc' + (++CLIP); s += '<clipPath id="' + id + '"><rect x="' + c[0] + '" y="-20" width="' + (c[1] - c[0]) + '" height="40"/></clipPath><g transform="translate(' + c[2] + ' 0)"><g clip-path="url(#' + id + ')">' + whole() + '</g>' + [c[0], c[1]].map(function (e) { return H[e] ? '<ellipse cx="' + e + '" cy="0" rx="1.5" ry="' + (H[e] - .6) + '" fill="#E9BDB0" stroke="#A06353" stroke-width=".7"/>' : ''; }).join('') + '</g>'; });
    return s;
  };
  var plane = function (x, y, z) { return 'matrix(1 .5 1 -.5 ' + n(x) + ' ' + n(y - z) + ')'; };
  // ---- a kitchen table with a board; o.fish: 'whole' | 'cut' | 0; o.ice: a tub of ice cream
  K.FishTableTop = function (x, y, o) {
    o = o || {}; var s = P.shadow(x, y, -46, 46, -22, 22), w = { t: OAK.t, l: '#E4D9CA', r: '#CDBFAC' };
    [[-42, 17], [39, 17], [-42, -20], [39, -20]].forEach(function (p) { s += box(x, y, p[0], p[0] + 3, p[1], p[1] + 3, 0, 28, w); });
    s += box(x, y, -46, 46, -23, 23, 28, 31.4, OAK) + box(x, y, -38, 34, -16, 16, 31.4, 34, { t: '#F7F5F1', l: '#DAD6CE', r: '#C6C1B6' });
    if (o.fish) s += '<g transform="' + plane(x - 2, y + 1.4, 34.4) + '"><g fill="#17233F" fill-opacity=".16"><path d="' + BODY + '"/></g></g><g transform="' + plane(x - 2, y - .8, 34.4) + '">' + fish(o.fish === 'cut') + '</g>';
    return s;
  };
  // ---- a round tub of ice cream; (x, y) the middle of its foot
  K.IceTub = function (x, y, o) { var z = (o && o.s) || 1; return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + z + ')"><ellipse cx="2" cy="1" rx="17" ry="7" fill="#17233F" fill-opacity=".14"/><path d="M-13,-19 L-11,-1 Q0,5 11,-1 L13,-19 Z" fill="#E3C6BD" stroke="#A06353" stroke-width=".9" stroke-linejoin="round"/><path d="M-12.4,-13.4 Q0,-7.6 12.4,-13.4 L11.6,-6.4 Q0,-.6 -11.6,-6.4 Z" fill="#fff"/><path d="M-10,-21 q-1,-8 5,-7.6 q4,-5.6 9,-1.4 q7,-.6 6.4,9 Z" fill="#F6EBD3" stroke="#C4A877" stroke-width=".9" stroke-linejoin="round"/><ellipse cx="0" cy="-20" rx="14" ry="5" fill="none" stroke="#A06353" stroke-width="1.4"/>' + ln('M-14,-20 A14,5 0 0 0 14,-20', '#A06353', 1.8) + '</g>'; };
  // ---- the kitchen of Victor: a counter with a sink and a stove along the back wall, a window, a shelf, a wall clock. o.t: the hour on the clock
  K.VictorKitchen = function (x, y, o) {
    o = o || {}; var U = 118, V = 74, H = 106, g, w, s, h = ((o.t || 4) % 12) * 30 * Math.PI / 180, i, q;
    g = r(-98, 14, 58, 36, '#D6E2F0', { s: 1, rx: 1 }) + ln('M-69,14 V50', '#F7F5F1', 2) + r(-101, 50, 64, 2.6, '#fff', { s: 1 });
    g += r(-26, 34, 44, 2.8, '#C0AD95', { s: 1 }) + [[-23, RED, 12], [-13, '#8E9F66', 9], [-4, '#C9A45E', 13], [6, '#8DA3C4', 10]].map(function (b) { return r(b[0], 34 - b[2], 8, b[2], b[1], { s: 1, w: .6, rx: 1.6 }); }).join('');
    g += '<path d="M42,6 h18 v18 l14,15 h-46 l14,-15 Z" fill="#C3CBD9" stroke="#3A4866" stroke-opacity=".5" stroke-width=".9" stroke-linejoin="round"/>';
    w = '<circle cx="10" cy="38" r="15" fill="#fff" stroke="#6B7690" stroke-width="2.4"/>' + [0, 3, 6, 9].map(function (a) { var e = a * 30 * Math.PI / 180; return ln('M' + n(10 + 11 * Math.sin(e)) + ',' + n(38 - 11 * Math.cos(e)) + ' L' + n(10 + 13 * Math.sin(e)) + ',' + n(38 - 13 * Math.cos(e)), '#6B7690', 1.4); }).join('') + ln('M10,38 L' + n(10 + 6.6 * Math.sin(h)) + ',' + n(38 - 6.6 * Math.cos(h)), NAVY, 2.4) + ln('M10,38 V27.6', NAVY, 1.7) + '<circle cx="10" cy="38" r="1.6" fill="' + NAVY + '"/>';
    w += r(-54, 26, 34, H - 26, '#C9B08F', { s: 1 }) + r(-51, 29, 28, H - 29, '#D9C3A6') + '<circle cx="-27" cy="66" r="1.8" fill="#6B7690"/>';
    s = P.room(x, y, U, V, H, T.olive, g, w, null);
    s += box(x, y, -110, 26, 48, 72, 0, 32, CUP) + box(x, y, -111, 27, 46, 72, 32, 34.6, { t: '#F1EEE8', l: '#D9D3C8', r: '#BDB5A6' }) + face([Q(x, y, -92, 52, 34.7), Q(x, y, -92, 66, 34.7), Q(x, y, -58, 66, 34.7), Q(x, y, -58, 52, 34.7)], '#A3AEC2');
    q = Q(x, y, -75, 67, 34.6); s += ln('M' + n(q[0]) + ',' + n(q[1]) + ' v-13 q0,-6 -5,-3.4 l-4,2.4', '#6B7690', 4) + ln('M' + n(q[0]) + ',' + n(q[1]) + ' v-13 q0,-6 -5,-3.4 l-4,2.4', '#D5DAE4', 2.4);
    s += '<g transform="' + onU(x, y, 48, 32) + '">' + [-76, -42, -8].map(function (u) { return ln('M' + u + ',1 V30', '#C9C0B2', .9); }).join('') + [-98, -64, -30, 5].map(function (u) { return ln('M' + u + ',7 h8', '#8792A8', 1.4); }).join('') + '</g>';
    s += box(x, y, 28, 76, 46, 72, 0, 34.6, STEEL) + '<g transform="' + onU(x, y, 46, 34.6) + '">' + r(33, 10, 38, 18, '#5A6884', { s: 1, rx: 1.4 }) + ln('M36,6 h32', '#5A6884', 1.3) + '</g>';
    [[40, 53], [63, 53], [40, 65], [63, 65]].forEach(function (p) { var c = Q(x, y, p[0], p[1], 34.8); s += '<ellipse cx="' + n(c[0]) + '" cy="' + n(c[1]) + '" rx="7" ry="3.4" fill="#46536E"/>'; });
    q = Q(x, y, 63, 58, 34.8); s += '<path d="M' + n(q[0] - 10) + ',' + n(q[1] - 12) + ' v10 q10,6.4 20,0 v-10 Z" fill="#C48C7D" stroke="#3A4866" stroke-opacity=".5" stroke-width=".8"/><ellipse cx="' + n(q[0]) + '" cy="' + n(q[1] - 12) + '" rx="10" ry="4" fill="#E3C6BD" stroke="#3A4866" stroke-opacity=".5" stroke-width=".8"/>';
    s += box(x, y, 82, 112, 44, 72, 0, 80, { t: '#FFFFFF', l: '#F2F2EF', r: '#D5D8DF' }) + '<g transform="' + onU(x, y, 44, 80) + '">' + ln('M82,28 H112', '#B9C1D0', 1.1) + ln('M86,13 v9 M86,34 v15', '#8792A8', 1.7) + '</g>';
    return s;
  };

  var A = { x: 338, y: 428, f: 1.3 }, NAMES = ['Find the bill', 'Find the old payment', 'Cancel the old payment', 'Look at the balance', 'Pay the bill', 'Send the receipt'], SHORT = [['Find', 'the bill'], ['Find the', 'old payment'], ['Cancel the', 'old payment'], ['Look at', 'the balance'], ['Pay', 'the bill'], ['Send the', 'receipt']];
  var t = {
    B: B, bold: bold, KP: KP, at: at, ln: ln, RED: RED, A: A, NAMES: NAMES, X: 704, W: 480, small: k.small, fish: fish,
    FRIEND: { top: '#6F8F7A', topD: '#587463', hair: '#A0673F', cut: 'bob', wears: 'cardigan', pants: '#4A5568', pantsD: '#3A4456' },
    // the kitchen; h: the hour on the clock
    room: function (o, h) { return part(draw('VictorKitchen', A.x, A.y, A.f, { t: h || 4 }), KP(o)); },
    clock: function () { var q = at(A, -118, 10, 68); return [q[0], q[1]]; },
    clockHalo: function (o) { var q = t.clock(); return part('<ellipse class="halo" cx="' + (q[0] + 2) + '" cy="' + q[1] + '" rx="30" ry="34"/>', KP(o)); },
    victor: function (o, f) { var p = at(A, -14, 14); return k.solid(draw('Cook', p[0], p[1], A.f, Object.assign({ pose: 'carry' }, k.CAST.Victor, f)), o, halo(p[0], p[1], 40, 19)); },
    table: function (kind, o, now) { var p = at(A, 2, -30); return k.solid(draw('FishTableTop', p[0], p[1], A.f, { fish: kind }), Object.assign({}, o, { now: now || [] }), halo(p[0], p[1] + 2, 84, 42)); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    // ---- the page of the recipe. t.page: the sheet; t.bars: a line that is not read yet; t.rline: the text of a line; t.sign: a tick or a cross at its right
    page: function (title, o, c) { return t.paper(t.X, 112, t.W, 324, title, c || RED, o); },
    ry: function (i) { return 206 + i * 48; },
    bars: function (i, o) { var y = t.ry(i); return part(ln('M' + (t.X + 64) + ',' + y + ' h' + [200, 240, 190, 290, 320][i], '#E1E5EE', 12), KP(o)); },
    rline: function (i, s, o) { var y = t.ry(i); return part('<rect class="hl" x="' + (t.X + 12) + '" y="' + (y - 22) + '" width="' + (t.W - 24) + '" height="44" rx="8"/>' + text(t.X + 26, y + 8.4, i + 1, { c: 'k' }) + text(t.X + 60, y + 8.4, s), KP(o)); },
    sign: function (i, ok, o) { var y = t.ry(i), x = t.X + t.W - 40; return part(ok ? k.tick(x, y) : k.cross(x, y), KP(o)); },
    // the fish, large, on a board below the page
    // a kitchen knife from the side, its blade to the left, 56 long, the middle at (0, 0)
    knife: function () { return '<path d="M8,-4.4 H-18 Q-26,-3.6 -29,4.4 H8 Z" fill="#DDE4EE" stroke="#566D85" stroke-width="1" stroke-linejoin="round"/>' + ln('M6,2 H-24', '#A9B2C4', .9) + '<rect x="8" y="-4.8" width="20" height="8.4" rx="3" fill="#6B4F3A" stroke="#3F2E22" stroke-width="1"/><circle cx="14" cy="-.6" r="1.1" fill="#D9C3A6"/><circle cx="22" cy="-.6" r="1.1" fill="#D9C3A6"/>'; },
    // the same knife on the table in front of the fish, and in the hand of the cook (blade up)
    tknife: function (o) { var p = at(A, 2, -30); return part('<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + A.f + ')"><g transform="' + plane(0, 0, 31.6) + '"><g transform="translate(-2 19.4) scale(.76)">' + t.knife() + '</g></g></g>', KP(o)); },
    hknife: function (o) { var p = at(A, -14, 14); return part('<g transform="translate(' + (p[0] + 20) + ' ' + (p[1] - 60) + ') rotate(140) scale(.95) translate(-18 .6)">' + t.knife() + '</g>', KP(o)); },
    // the fish of step 3 a little smaller, so the knife has a place below it
    big3: function (o, o2) { return t.big(0, o).replace('527) scale(3.5)', '510) scale(3)') + part('<g transform="translate(' + (t.X + 127) + ' 573) scale(2.6)">' + t.knife() + '</g>', KP(o2)); },
    big: function (cut, o, now) { return part('<rect class="hl" x="' + (t.X - 7) + '" y="453" width="' + 268 + '" height="' + 148 + '" rx="20"/><rect x="' + t.X + '" y="460" width="254" height="134" rx="16" fill="#F1ECE3" stroke="#C0AD95" stroke-width="1.6"/><g transform="translate(' + (t.X + 127) + ' 527) scale(' + (cut ? 3.1 : 3.5) + ')">' + fish(cut) + '</g>', KP(Object.assign({ now: now }, o))); },
    // ---- one step of a plan: a card with its number and its name
    step: function (i, x, y, o, w) { return part(label(0, y, '', null, { left: x }).replace(/<text.*<\/text>/, '').replace(/width="[\d.]+"/, 'width="' + (w || 330) + '"') + text(x + 20, y + 8.2, i) + text(x + 50, y + 8.2, NAMES[i - 1]), o); },
    mark: function (kind, x, y, o) { return part(kind === 'ok' ? k.tick(x, y) : kind === 'wait' ? '<circle cx="' + x + '" cy="' + y + '" r="14" fill="#fff" stroke="#A06353" stroke-width="2"/>' + ln('M' + x + ',' + (y - 8) + ' V' + y + ' L' + (x + 6) + ',' + (y + 4), '#A06353', 2.4) : k.cross(x, y), KP(o)); },
    // the same step as a small upright card, 164 wide and 104 high. kind: 'read' or 'change' gives the colour of the edge
    tile: function (i, x, y, o, kind) { return part('<rect class="card" x="' + x + '" y="' + y + '" width="168" height="108" rx="10"/>' + text(x + 14, y + 33, i, B) + text(x + 14, y + 64, SHORT[i - 1][0]) + text(x + 14, y + 93, SHORT[i - 1][1]), o) + (kind ? part('<rect x="' + (x + 60) + '" y="' + (y + 16) + '" width="88" height="7" rx="3.5" fill="' + (kind === 'read' ? '#8DA3C4' : RED) + '"/>', KP({ on: o.on, off: o.off, wait: o.wait })) : ''); },
    // one try as a square, z wide, in rows
    grid: function (x, y, list, per, on, from, dt, z, off) { z = z || 32; return list.map(function (c, i) { return part(k.cell(x + z / 2 + (i % per) * (z + 7), y + z / 2 + Math.floor(i / per) * (z + 7), c, z), KP({ on: on, off: off || 99, wait: from + i * (dt || 50) })); }).join(''); },
    rep: function (n1, c1, n2, c2) { var a = [], f = function (m, c) { while (m-- > 0) a.push(c); }; f(n1, c1); f(n2 || 0, c2); return a; },
    codebox: function (x, y, w, s, o, bad) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="56" rx="11"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="46" rx="8" fill="' + (bad ? '#F9ECE8' : '#F3F5F9') + '" stroke="' + (bad ? '#D3A99C' : '#C3CAD8') + '" stroke-width="1.3"/>' + k.mono(x + 16, y + 31, s), KP(o)); },
    // a request of the app with one dashed field
    ref: function (s) { return '<tspan fill="#9E5A12">' + s + '</tspan>'; }
  };
  k.v9 = t;
})();
