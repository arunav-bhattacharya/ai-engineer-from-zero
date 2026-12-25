/* The helpers of this video: the security check and the gate of an airport at the left, the pass, the scanner picture and the messages flat at the right.
   New objects: CheckHall, PassReader {ok}, BagScanner {bag, half}, SearchTable {open}, SmallBag, GateHall, GateDesk. Also used: objects-clinic.js (P.room), objects-hotel.js (Trolley) */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, box = P.box, face = P.face, r = P.r, n = P.n, onU = P.onU, onV = P.onV, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var ln = function (d, c, w, o) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (o ? ' stroke-opacity="' + o + '"' : '') + '/>'; };
  var pr = function (x, y, w, h, f, R) { return r(x, y, w, h, f, { s: 1, w: .7, rx: R }); }, G = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; };
  var STEEL = { t: '#DDE4EE', l: '#BAC5D6', r: '#98A4B9' }, DARK = { t: '#7485A8', l: '#50628A', r: '#3A4A6E' }, RUB = '#46536E', BAG = { t: '#C9977F', l: '#B5806A', r: '#9C6A56' };
  var PLANE = 'M9.6,0 Q9.6,-1.5 7.4,-1.5 H3 L-1,-7.6 H-3.2 L-1.4,-1.5 H-5.6 L-7.4,-4 H-9 L-8,0 L-9,4 H-7.4 L-5.6,1.5 H-1.4 L-3.2,7.6 H-1 L3,1.5 H7.4 Q9.6,1.5 9.6,0 Z';
  // an airplane from the side, 100 long, behind a window; (x, y) its middle
  var liner = function (x, y, z) { return G('translate(' + x + ' ' + y + ') scale(' + z + ')', '<path d="M-46,-3 L-52,-24 H-43 L-31,-6 Z" fill="#8DA3C4" stroke="#6E86AB" stroke-width="1"/><path d="M-50,-4 Q-44,-9 -30,-9 H36 Q50,-8 52,1 Q50,8 36,8 H-22 Q-42,6 -50,-4 Z" fill="#fff" stroke="#8793AC" stroke-width="1.2"/><path d="M38,-7.4 Q46,-6 48.6,-2 H39 Z" fill="#5E7BA6"/>' + ln('M-26,-2 H30', '#8DA3C4', 3).replace('/>', ' stroke-dasharray=".1 6"/>') + '<path d="M-6,3 H12 L-8,17 H-17 Z" fill="#B9C6DA" stroke="#8793AC" stroke-width="1"/><rect x="-4" y="8" width="14" height="7" rx="3" fill="#8DA3C4" stroke="#6E86AB" stroke-width=".8"/>'); };
  var view = function (x, y, w, h, z) { var id = 'av' + Math.round(x * 7 + w); return '<clipPath id="' + id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2"/></clipPath><g clip-path="url(#' + id + ')"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#D9E6F3"/><rect x="' + x + '" y="' + (y + h * .74) + '" width="' + w + '" height="' + h * .26 + '" fill="#CBD0D6"/>' + liner(x + w * .52, y + h * .6, z) + '</g>' + ln('M' + (x + w / 3) + ',' + y + ' v' + h + ' M' + (x + 2 * w / 3) + ',' + y + ' v' + h, '#F7F5F1', 1.8) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="none" stroke="#fff" stroke-width="2.6"/><rect x="' + (x - 1.4) + '" y="' + (y - 1.4) + '" width="' + (w + 2.8) + '" height="' + (h + 2.8) + '" rx="3" fill="none" stroke="#8F9CB4" stroke-width=".8"/>'; };

  K.CheckHall = function (x, y) {
    var g = view(-34, 14, 128, 40, .8), w = P.glassDoor(-26, 36, 46, 106, '#F7F5F1', '#A9C1DE') + pr(-20, 15, 34, 14, '#2C4273', 2) + G('translate(-3 22) scale(1)', '<path d="' + PLANE + '" fill="#fff"/>');
    return P.room(x, y, 118, 74, 106, T.blue, g, w, null);
  };
  // ---- a gate that reads a boarding pass: two low posts, a glass between them. o.ok: 1 green light, 2 red light
  // o.half: 'back' or 'front', so that a person can go through; o.open: 1 the glass is away
  K.PassReader = function (x, y, o) {
    o = o || {}; var c = o.ok === 1 ? '#7FB489' : o.ok === 2 ? '#C07F6E' : '#8DA3C4', s = '';
    if (o.half !== 'front') s += P.shadow(x, y, -9, 9, -19, 19) + box(x, y, -8, 8, 13, 19, 0, 38, DARK) + (o.open ? '' : face([Q(x, y, 0, -12, 6), Q(x, y, 0, 12, 6), Q(x, y, 0, 12, 34), Q(x, y, 0, -12, 34)], '#CFE0EF', { s: 1 }).replace('/>', ' fill-opacity=".8"/>'));
    if (o.half !== 'back') s += box(x, y, -8, 8, -19, -13, 0, 38, DARK) + G(onU(x, y, -19, 38), pr(-5.4, 5, 10.8, 9, '#1F2A44', 1.6) + '<circle cx="0" cy="9.4" r="2.6" fill="' + c + '"/>' + r(-5.4, 18, 10.8, 3, '#C9D3E6', { rx: 1 })) + face([Q(x, y, -5.4, -17.6, 38.4), Q(x, y, 5.4, -17.6, 38.4), Q(x, y, 5.4, -14.4, 38.4), Q(x, y, -5.4, -14.4, 38.4)], c);
    return s;
  };
  // ---- a small bag that lies on its side; (x, y): the middle of its foot
  var bag = function (x, y, z) { return box(x, y, -13, 13, -8, 8, z, z + 11, BAG, { R: 3 }) + G(onU(x, y, -8, z + 11), ln('M-8,3 V8.6 M0,3 V8.6 M8,3 V8.6', '#fff', 1.1, .6)) + ln('M' + Q(x, y, 13.4, -3, z + 6).map(n) + ' L' + Q(x, y, 16.4, -3, z + 6).map(n) + ' L' + Q(x, y, 16.4, 3, z + 6).map(n) + ' L' + Q(x, y, 13.4, 3, z + 6).map(n), '#5A6884', 1.8); };
  K.SmallBag = function (x, y) { return bag(x, y, 0); };
  // ---- the scanner: a belt along u with a tunnel in the middle, and a screen on an arm for the officer behind it
  // o.half: 'back' or 'front', so that a bag can go through between the two halves
  K.BagScanner = function (x, y, o) {
    o = o || {}; var s = '', L = 62, W = 14;
    if (o.half !== 'front') {
      s += P.shadow(x, y, -L, L, -W - 2, W + 2);
      [-54, 50].forEach(function (u) { s += box(x, y, u, u + 4, -10, 10, 0, 18, STEEL); });
      s += box(x, y, -L, L, -W, W, 18, 24, STEEL) + face([Q(x, y, -L + 3, -10, 24.3), Q(x, y, L - 3, -10, 24.3), Q(x, y, L - 3, 10, 24.3), Q(x, y, -L + 3, 10, 24.3)], RUB);
      s += face([Q(x, y, -21, -11, 24.4), Q(x, y, -21, 11, 24.4), Q(x, y, -21, 11, 43), Q(x, y, -21, -11, 43)], '#2A3550');
    }
    if (o.half !== 'back') {
      s += box(x, y, -20, 22, -W - 3, W + 3, 0, 56, { t: '#EEF1F6', l: '#D3DBE7', r: '#A9B5C9' }, { R: 5 });
      s += G(onU(x, y, -W - 3, 56), pr(-14, 8, 30, 12, '#5A6E9A', 2) + ln('M-9,14 h20', '#DCE5F4', 1.8) + '<circle cx="-11" cy="29" r="2" fill="#7FB489"/>') + G(onV(x, y, 22, 56), r(-11, 13, 22, 19.4, '#2A3550', { rx: 1 }) + [-7, -2.4, 2.4, 7].map(function (a) { return ln('M' + a + ',13.6 v17', '#5A6884', 2.6); }).join(''));
    }
    return s;
  };
  // the screen of the officer, on a post
  K.ScanScreen = function (x, y) { return box(x, y, -2, 2, -2, 2, 0, 50, STEEL) + box(x, y, -15, 15, -2, 2, 46, 68, DARK, { R: 1.6 }) + G(onU(x, y, -2, 68), r(-12.6, 2.6, 25.2, 16.6, '#DCE9F4', { rx: 1.4 }) + '<rect x="-7" y="6" width="14" height="9" rx="2" fill="#E3B48F"/><rect x="-3" y="8.6" width="8" height="2.6" rx="1" fill="#2F5F9B"/>'); };
  // ---- a table where an officer opens a bag. o.open: 1 the bag is open and the pen case lies beside it; 0: no bag
  K.SearchTable = function (x, y, o) {
    o = o || {}; var s = P.shadow(x, y, -26, 26, -15, 15), w = { t: OAK.t, l: '#E4D9CA', r: '#CDBFAC' }, z = 29.4;
    [[-23, 10], [20, 10], [-23, -13], [20, -13]].forEach(function (p) { s += box(x, y, p[0], p[0] + 3, p[1], p[1] + 3, 0, 26, STEEL); });
    s += box(x, y, -26, 26, -16, 16, 26, z, w);
    if (o.open) { s += box(x, y, -16, 6, 8, 11, z, z + 17, BAG, { R: 1.4 }) + box(x, y, -16, 6, -9, 8, z, z + 8, BAG, { R: 2 }) + P.well(x, y, -13.6, 3.6, -6.6, 6, z + 8, 5, 1.6, '#8E5F4C', '#7A5140') + box(x, y, -12, -3, -5, 4, z + 5, z + 9.4, { t: '#C9D8EA', l: '#A9BDDA', r: '#8DA3C4' }, { R: 1 }) + box(x, y, -2, 3, -5, 4, z + 5, z + 8.4, { t: '#F6F1E8', l: '#E3DCCF', r: '#CDC4B4' }, { R: 1 }); s += box(x, y, 12, 17, -10, 8, z, z + 4, DARK, { R: 1.6 }); }
    return s;
  };
  // ---- the gate: a large window with the airplane, a door to it, a sign
  K.GateHall = function (x, y) {
    var g = view(-108, 16, 112, 56, 1.05) + P.door(38, 26, 46, 106, '#F7F5F1') + P.glassDoor(41, 29, 40, 106, '#EEF1F6', '#A9C1DE') + pr(46, 3, 30, 19, '#2C4273', 3) + '<text x="61" y="17.8" text-anchor="middle" style="font-size:15px;font-weight:700;fill:#fff">7</text>';
    var w = pr(-44, 24, 58, 38, '#2C4273', 2) + [0, 1, 2].map(function (i) { return ln('M-38,' + (33.5 + i * 10) + ' h9 M-22,' + (33.5 + i * 10) + ' h' + [18, 14, 20][i] + ' M4,' + (33.5 + i * 10) + ' h5', '#C6D4E8', 2.2); }).join('');
    return P.room(x, y, 118, 74, 106, T.sage, g, w, null);
  };
  K.GateDesk = function (x, y) {
    var s = P.shadow(x, y, -24, 24, -10, 10) + box(x, y, -24, 24, -9, 9, 0, 36, { t: '#EAD9C0', l: '#5E9698', r: '#47787B' }, { R: 4 }) + box(x, y, -26, 26, -11, 11, 36, 39.4, OAK);
    s += G(onU(x, y, -9, 36), ln('M-19,6 H19 M-19,30 H19', '#A9CFCB', 1.3) + G('translate(0 18) scale(1.5)', '<path d="' + PLANE + '" fill="#fff"/>'));
    return s + box(x, y, 6, 22, 3, 6, 40, 54, DARK, { R: 1.4 });
  };

  var A = { x: 338, y: 428, f: 1.3 };
  // where the things stand on the floor
  var SP = { reader: [-84, -20], scan: [2, 8], screen: [-22, 41], off1: [2, 48], table: [94, -20], off2: [94, 14] };
  var OFF = { top: '#F1F3F7', topD: '#CBD3E0', pants: '#36425C', pantsD: '#2A3550', wears: 'shirt', tie: 1 };
  var t = {
    B: B, bold: bold, KP: KP, at: at, ln: ln, RED: RED, A: A, SP: SP, X: 704, W: 480, small: k.small, PLANE: PLANE,
    O1: Object.assign({}, OFF, { hair: '#5B3A28', cut: 'bun' }), O2: Object.assign({}, OFF, { hair: '#8A8F98', cut: 'short' }), CLERK: Object.assign({}, OFF, { hair: '#C09A62', cut: 'pony', top: '#5E9698', topD: '#47787B', tie: 0, wears: 'blazer' }),
    pos: function (p) { return at(A, p[0], p[1]); },
    hall: function (o) { return part(draw('CheckHall', A.x, A.y, A.f), KP(o)); },
    gate: function (o) { return part(draw('GateHall', A.x, A.y, A.f), KP(o)); },
    man: function (p, c, o, f, id) { var q = at(A, p[0], p[1]), s = k.solid(draw('Figure', q[0], q[1], A.f, Object.assign({ pose: 'stand' }, c, f)), Object.assign({}, o), halo(q[0], q[1], 30 * A.f, 14 * A.f)); return id ? '<g id="' + id + '">' + s + '</g>' : s; },
    liner: function (x, y, z) { return liner(x, y, z); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    row: function (x, y, w, a, b, o, s) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 26, y, a) + (b ? text(x + w - 26, y, b, { a: 'end', s: s || bold }) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    // a window of the software with a title; its content is an own part
    node: function (x, y, w, h, icon, title, o, f) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="20"/>' + k.win(x, y, w, h, title, icon, f), KP(o)); },
    txt: function (x, y, s, o, q) { return part(text(x, y, s, q), KP(o)); },
    ar: function (x1, y, x2, o, c, dash) { return part(arrow('M' + x1 + ',' + y + ' H' + (x2 - 12), [x2, y], c || NAVY, dash ? { dash: 1 } : {}), Object.assign({ cls: 'draw keep' }, o)); },
    sign: function (ok, x, y, o) { return part(ok ? k.tick(x, y) : k.cross(x, y), KP(o)); },
    grid: function (x, y, list, per, on, from, dt, z, off, g) { z = z || 32; g = g === undefined ? 7 : g; return list.map(function (c, i) { return part(k.cell(x + z / 2 + (i % per) * (z + g), y + z / 2 + Math.floor(i / per) * (z + g), c, z), KP({ on: on, off: 99, wait: from + i * (dt || 40) })); }).join(''); },
    rep: function () { var a = [], q = arguments; for (var i = 0; i < q.length; i += 2) for (var j = 0; j < q[i]; j++) a.push(q[i + 1]); return a; },
    // a boarding pass, 480 wide and 126 high
    pass: function (x, y, day, o, bad) { var c = bad ? '#A06353' : NAVY; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="494" height="140" rx="18"/><path d="M' + (x + 12) + ',' + y + ' H' + (x + 468) + ' a12,12 0 0 1 12,12 V' + (y + 114) + ' a12,12 0 0 1 -12,12 H' + (x + 12) + ' a12,12 0 0 1 -12,-12 V' + (y + 12) + ' a12,12 0 0 1 12,-12 Z" fill="#fff" stroke="' + c + '" stroke-width="1.5"/><path d="M' + x + ',' + (y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + 468) + ' a12,12 0 0 1 12,12 V' + (y + 38) + ' H' + x + ' Z" fill="' + c + '"/>' + text(x + 24, y + 28, 'Boarding pass', { s: 'fill:#fff;font-weight:650' }) + G('translate(' + (x + 446) + ' ' + (y + 19) + ') scale(1.4)', '<path d="' + PLANE + '" fill="#fff"/>') + text(x + 24, y + 72, 'Name', { c: 'k' }) + text(x + 106, y + 72, bad ? 'Another person' : 'Lena', B) + text(x + 24, y + 106, 'Day', { c: 'k' }) + text(x + 106, y + 106, day, B) + bars(x + 330, y + 54, 116, 58), KP(o)); },
    // a passport: a photo, a name
    passport: function (x, y, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="494" height="152" rx="18"/><rect x="' + x + '" y="' + y + '" width="480" height="138" rx="12" fill="#F6EFEC" stroke="#A06353" stroke-width="1.5"/><path d="M' + x + ',' + (y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + 468) + ' a12,12 0 0 1 12,12 V' + (y + 38) + ' H' + x + ' Z" fill="#8E4F41"/>' + text(x + 24, y + 28, 'Passport', { s: 'fill:#fff;font-weight:650' }) + text(x + 126, y + 84, 'Name', { c: 'k' }) + ln('M' + (x + 126) + ',' + (y + 110) + ' h150 M' + (x + 292) + ',' + (y + 110) + ' h90', '#D9C4BC', 7), KP(o)); },
    photo: function (x, y, name, o, off, who) { return part(face1(x + 24, y + 50, who), KP(o)) + part(text(x + 208, y + 84, name, B), KP(Object.assign({}, o, { off: off || 99 }))); },
    code: function (x, y, w, title, lines, o) { var H = 40; return t.paper(x, y, w, 80 + lines.length * H, title, '#8793AC', o) + lines.map(function (l, i) { var ly = y + 90 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1], now: l[2] || [], wait: l[3] || 0 }); }).join(''); },
    // the picture of the scanner, w wide and h high; the pen case is the dark bar in the middle of the bag
    xray: function (x, y, h, o) { var cx = x + 240, cy = y + h / 2, z = (h - 30) / 190; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="494" height="' + (h + 14) + '" rx="22"/><rect x="' + x + '" y="' + y + '" width="480" height="' + h + '" rx="16" fill="#3A4A6E"/><rect x="' + (x + 12) + '" y="' + (y + 12) + '" width="456" height="' + (h - 24) + '" rx="8" fill="#EDF3F8"/>' + G('translate(' + cx + ' ' + cy + ') scale(' + z + ')', '<path d="M-48,-70 v-14 q0,-8 8,-8 h80 q8,0 8,8 v14" fill="none" stroke="#7F9FC4" stroke-width="7"/><rect x="-170" y="-72" width="340" height="150" rx="22" fill="#F3D9BF" stroke="#C98F5E" stroke-width="4"/><rect x="-150" y="-54" width="120" height="66" rx="10" fill="#EBBF94" fill-opacity=".85"/><rect x="-136" y="-2" width="112" height="62" rx="10" fill="#E3AA76" fill-opacity=".7"/><path d="M52,22 q-2,-26 20,-24 q12,14 34,14 h26 q22,2 20,24 v6 h-100 Z" fill="#DDB083" stroke="#C98F5E" stroke-width="2.4"/><path d="M40,58 h112" stroke="#C98F5E" stroke-width="3" stroke-opacity=".5"/><rect x="-14" y="-52" width="150" height="30" rx="9" fill="#23436F"/><path d="M-2,-42 h112 M-2,-32 h96" stroke="#6E93C4" stroke-width="3" stroke-linecap="round"/>'), KP(o)); },
    ring: function (x, y, h, o) { var z = (h - 30) / 190; return part('<rect x="' + (x + 240 - 26 * z) + '" y="' + (y + h / 2 - 64 * z) + '" width="' + 174 * z + '" height="' + 54 * z + '" rx="' + 16 * z + '" fill="none" stroke="#B4553F" stroke-width="3.4"/>', KP(o)); },
    // the pen case, open: metal, with three pens
    pens: function (x, y, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="284" height="116" rx="18"/><rect x="' + x + '" y="' + y + '" width="270" height="102" rx="13" fill="#fff" stroke="#C3CAD8" stroke-width="1.4"/><rect x="' + (x + 20) + '" y="' + (y + 18) + '" width="230" height="66" rx="14" fill="#50628A" stroke="#2A3550" stroke-width="1.6"/><rect x="' + (x + 28) + '" y="' + (y + 25) + '" width="214" height="52" rx="9" fill="#DDE4EE"/>' + [['#2C4273', 35], ['#A06353', 51], ['#47787B', 67]].map(function (p) { var Y = y + p[1]; return '<rect x="' + (x + 40) + '" y="' + (Y - 5) + '" width="150" height="10" rx="4" fill="' + p[0] + '"/><path d="M' + (x + 190) + ',' + (Y - 4) + ' l22,4 l-22,4 Z" fill="#8793AC"/>'; }).join(''), KP(o)); },
    // a small bag as a flat sign, 40 wide
    bagsign: function (x, y, bad) { return '<path d="M' + (x - 8) + ',' + (y - 11) + ' v-5 q0,-3 3,-3 h10 q3,0 3,3 v5" fill="none" stroke="#6B7690" stroke-width="2"/><rect x="' + (x - 18) + '" y="' + (y - 11) + '" width="36" height="25" rx="5" fill="' + (bad ? '#C07F6E' : '#DCE5F4') + '" stroke="' + (bad ? '#8E4F41' : '#8DA3C4') + '" stroke-width="1.5"/>'; },
    thing: function (name, p, o, f, h) { var q = at(A, p[0], p[1]); h = h || [34, 18]; return k.solid(draw(name, q[0], q[1], A.f, f), Object.assign({}, o), halo(q[0], q[1], h[0] * A.f, h[1] * A.f)); }
  };
  function bars(x, y, w, h) { var s = '', a = [3, 2, 5, 2, 3, 6, 2, 4, 2, 3, 5, 2, 3, 2, 6, 3], X = 0, i; for (i = 0; X < w - 4; i++) { s += '<rect x="' + (x + X) + '" y="' + y + '" width="' + a[i % 16] * .9 + '" height="' + h + '" fill="#1F2A44"/>'; X += a[i % 16] * .9 + a[(i + 5) % 16] * .8 + 1.2; } return s; }
  function face1(x, y, who) { var id = 'ph' + Math.round(x + y * 3); return '<clipPath id="' + id + '"><rect x="' + x + '" y="' + y + '" width="80" height="78" rx="7"/></clipPath><rect x="' + x + '" y="' + y + '" width="80" height="78" rx="7" fill="#DDE6F0" stroke="#C3CAD8"/><g clip-path="url(#' + id + ')">' + draw('Figure', x + 40, y + 186, 2.1, Object.assign({ pose: 'stand' }, who)) + '</g>'; }
  k.g2 = t;
})();

// version 3: the flat parts of the engine (k.work) with the parts of this video: a sheet with two lines, a number, a list of rules
(function () {
  var k = KIT, part = k.part, text = k.text, NAVY = k.NAVY, KP = k.work.KP, B = k.work.B, t = k.z = Object.assign({}, k.work), h = { hl: function (x, y, w, H, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (H + 12) + '" rx="' + (r || 12) + '"/>'; } };
  t.duo = function (x, y, w, a, b, o, c, o2) {
    [a, b].forEach(function (q, i) { if (k.tw(q) + (i ? 42 : 48) > w) throw new Error('card too narrow: ' + q); });
    return part(h.hl(x, y, w, 94, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
  };
  t.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); };
  t.rules = function (Y, H, dos, donts) {
    var s = '', W = 532, X = [96, 652], HD = 56;
    [['Do', '#E3EFE3', dos], ['Do not', '#F6E9E3', donts]].forEach(function (c, j) {
      var x = X[j], o = { on: j ? 5 : 0, wait: 0 };
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP(o));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[0] + ' / ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP(o));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + t.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return s;
  };
})();


/* The object of this video: messages on a track, and filters of glass across it. One filter with bad words, then three filters in a row: thin (code), thicker (small model), thick (large model) */
(function () {
  var k = KIT, v = k.studio, X = [-196, -44, 128], D = [16, 44, 84], H = [150, 190, 226], C = ['mint', 'sky', 'violet'];
  k.lane = { X: X,
    html: function (id) {
      return v.shade(id + 'f', 760, 130, .16) + '<div class="a d3" id="' + id + 'g" style="left:0;top:0;width:0;height:0">' + v.solid(id + 'base', '', 760, 24, 'slate', { d: 300, r: 11 }) +
        v.solid(id + 'fair', 'My payment?', 204, 76, 'blue', { d: 76, fs: 28, r: 15 }) + v.solid(id + 'stop', 'My payment?', 204, 76, 'clay', { d: 76, fs: 28, r: 15 }) + v.solid(id + 'card', '4111 1111', 150, 76, 'clay', { d: 76, fs: 26, r: 15 }) + v.solid(id + 'thief', 'Payment 5521', 204, 76, 'violet', { d: 76, fs: 28, r: 15 }) + v.solid(id + 'got', 'Payment 5521', 204, 76, 'clay', { d: 76, fs: 28, r: 15 }) +
        v.glass(id + 'w', 26, 236, '', { d: 232, r: 10, e: 6 }) + v.solid(id + 'cw', '', 42, 24, 'violet', { d: 244, r: 7 }) + D.map(function (d, i) { return v.glass(id + 'p' + i, d, H[i], '', { d: 232, r: 10, e: 6 }) + v.solid(id + 'c' + i, '', d + 16, 24, C[i], { d: 244, r: 7 }); }).join('') + '</div>'; },
    gone: { x: 0, y: 0, o: 0, s: .001 }, base: { x: 0, y: 113, z: 150 }, w: function (dx) { return { x: 0 + (dx || 0), y: -17, z: 116 }; }, p: function (i) { return { x: X[i], y: 100 - H[i] / 2, z: 116 }; }, c: function (i) { return { x: X[i], y: 100 - H[i] - 12, z: 122 }; }, cw: { x: 0, y: -147, z: 122 },
    b: function (x, dy) { return { x: x, y: 61 - (dy || 0), z: 38 }; },
    // q: w = the word filter, p = the three filters, and the place of each block or null
    set: function (id, q) { var l = k.lane; v.move(id + 'base', false, [[0, l.base]]); v.move(id + 'w', false, [[0, q.w ? l.w() : l.gone]]); v.move(id + 'cw', false, [[0, q.w ? l.cw : l.gone]]); [0, 1, 2].forEach(function (i) { v.move(id + 'p' + i, false, [[0, q.p ? l.p(i) : l.gone]]); v.move(id + 'c' + i, false, [[0, q.p ? l.c(i) : l.gone]]); }); ['fair', 'stop', 'card', 'thief', 'got'].forEach(function (n) { v.move(id + n, false, [[0, q[n] == null ? l.gone : l.b(q[n])]]); }); }
  };
})();
