/* The helpers of this video: a station hall with two ticket machines at the left, the front of a machine large at the right, flat cards for the software.
   New objects: StationHall, TicketMachine, TrainTicket. Also used: objects-clinic.js (P.room) */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, T = P.T, box = P.box, r = P.r, n = P.n, onU = P.onU, onV = P.onV, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var ln = function (d, c, w, o) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (o ? ' stroke-opacity="' + o + '"' : '') + '/>'; };
  var pr = function (x, y, w, h, f, R) { return r(x, y, w, h, f, { s: 1, w: .7, rx: R }); };
  var PLANE = 'M9.6,0 Q9.6,-1.5 7.4,-1.5 H3 L-1,-7.6 H-3.2 L-1.4,-1.5 H-5.6 L-7.4,-4 H-9 L-8,0 L-9,4 H-7.4 L-5.6,1.5 H-1.4 L-3.2,7.6 H-1 L3,1.5 H7.4 Q9.6,1.5 9.6,0 Z';

  // ---- a ticket machine; its front looks to the left and down. o.kind: 'old' (small display, keys, slots) or 'new' (a large screen, a card reader)
  K.TicketMachine = function (x, y, o) {
    o = o || {}; var old = o.kind === 'old', H = old ? 78 : 86, V = 11, U = 18, C = old ? { t: '#E4DFCF', l: '#CFC8B2', r: '#A69E85' } : { t: '#5F79AD', l: '#3F5788', r: '#2C4273' }, i, j, f = '';
    var s = P.shadow(x, y, -U, U, -V, V) + box(x, y, -U - 1, U + 1, -V - 1, V + 1, 0, 5, { t: '#8793AC', l: '#6B7690', r: '#525D77' }, { f: 0 }) + box(x, y, -U, U, -V, V, 5, H, C, { R: 4 });
    if (old) {
      f = pr(-13, 7, 26, 12, '#C9D8BC', 1.4) + ln('M-10,11.4 h13 M-10,15 h8', '#5E7352', 1.3);
      for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) f += pr(-13 + j * 5.6, 24 + i * 5.4, 4.4, 4, '#F4F1E8', .9);
      f += pr(6.4, 24, 6.6, 9, '#8A8470', 1) + ln('M9.7,26 v5', '#3E3A2E', 1.1) + r(6.4, 37, 6.6, 3, '#8A8470', { rx: .8 }) + pr(-11, 52, 22, 9, '#6F6957', 1.6) + r(-9, 57, 18, 3, '#EDE8DA', { rx: .8 });
    } else {
      f = pr(-14, 7, 28, 34, '#EAF1FA', 2) + r(-11, 10, 22, 7.4, '#8DA3C4', { rx: 1.4 }) + r(-11, 20, 22, 7.4, '#C6D4E8', { rx: 1.4 }) + r(-11, 30, 22, 7.4, '#C6D4E8', { rx: 1.4 }) + '<g transform="translate(-6.6 13.7) scale(.27)"><path d="' + PLANE + '" fill="#fff"/></g>';
      f += pr(3, 46, 10, 7, '#1F2A44', 1.2) + ln('M5.4,49.6 h5', '#8FB0DA', 1.1) + r(-12, 46, 10, 3, '#22335C', { rx: .8 }) + pr(-11, 60, 22, 9, '#22335C', 1.6) + r(-9, 65, 18, 3, '#DCE5F4', { rx: .8 });
    }
    return s + '<g transform="' + onU(x, y, -V, H) + '">' + f + '</g>';
  };
  // ---- the hall of a railway station: doors to the street at the left, a board with the departures, a sign with a train
  K.StationHall = function (x, y) {
    var U = 118, V = 66, H = 118, g, w, i;
    g = pr(-40, 12, 80, 30, '#2C4273', 2) + [0, 1, 2].map(function (i) { return ln('M-34,' + (19.5 + i * 8) + ' h8 M-20,' + (19.5 + i * 8) + ' h' + [28, 22, 32][i] + ' M26,' + (19.5 + i * 8) + ' h7', '#C6D4E8', 1.9); }).join('');
    g += P.view(62, 16, 44, 40, 2);
    w = P.glassDoor(-42, 34, 56, H, '#F7F5F1', '#A9C1DE') + pr(-28, 12, 28, 15, '#5E9698', 2) + '<g transform="translate(-14 19.6)"><rect x="-6" y="-5" width="12" height="8.4" rx="2" fill="#fff"/><rect x="-4.2" y="-3.4" width="3.6" height="3" fill="#5E9698"/><rect x=".6" y="-3.4" width="3.6" height="3" fill="#5E9698"/>' + ln('M-5,5.4 h10', '#fff', 1.2) + '</g>';
    return P.room(x, y, U, V, H, T.teal, g, w, null);
  };
  // ---- a train ticket, flat; (x, y) its middle
  var ticket = function (x, y, to, z, city) { z = z || 1; return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M-118,-42 H118 a8,8 0 0 1 8,8 V-10 a10,10 0 0 0 0,20 V34 a8,8 0 0 1 -8,8 H-118 a8,8 0 0 1 -8,-8 V10 a10,10 0 0 0 0,-20 V-34 a8,8 0 0 1 8,-8 Z" fill="#fff" stroke="' + GREEN + '" stroke-width="1.6"/><path d="M62,-34 V34" stroke="#B9C1D0" stroke-width="1.6" stroke-dasharray="4 5"/>' + text(-104, -8, 'Ticket', B) + text(-104, 24, to) + '<g transform="translate(' + (city ? 88 : 91) + ' 0) scale(' + (city ? 1.7 : 1.8) + ')">' + (city ? '<path d="M-9,8 V-1 h6 V8 Z M-1.4,8 V-9 h5 V8 Z M5.2,8 V-4 h4.4 V8 Z" fill="' + GREEN + '" stroke="' + GREEN + '" stroke-width=".6" stroke-linejoin="round"/>' : '<path d="' + PLANE + '" fill="' + GREEN + '"/>') + '</g></g>'; };

  var A = { x: 338, y: 440, f: 1.3 }, OLD = [-58, 44], NEW = [50, 44];
  var t = {
    B: B, bold: bold, KP: KP, at: at, ln: ln, RED: RED, A: A, OLD: OLD, NEW: NEW, PLANE: PLANE, ticket: ticket,
    hall: function (o) { return part(draw('StationHall', A.x, A.y, A.f), KP(o)); },
    machine: function (kind, o) { var q = at(A, (kind === 'old' ? OLD : NEW)[0], 44); return part(halo(q[0], q[1], 44, 22) + draw('TicketMachine', q[0], q[1], A.f, { kind: kind }), o); },
    man: function (u, v, c, o, f, id) { var p = at(A, u, v); return k.solid(draw('Figure', p[0], p[1], A.f, Object.assign({}, c, f)), o, halo(p[0], p[1], 30 * A.f, 14 * A.f)); },
    // Victor in front of the old or of the new machine
    victor: function (kind, o, f) { return t.man((kind === 'old' ? OLD : NEW)[0] - 22, 2, k.CAST.Victor, o, Object.assign({ pose: 'carry' }, f)); },
    small: k.small,
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    row: function (x, y, w, a, b, o) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, { a: 'end', s: bold }) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    // ---- the front of a machine, large and flat
    PX: 704, PY: 118, PW: 480,
    front: function (kind, h, o) { var x = t.PX, y = t.PY, w = t.PW, old = kind === 'old'; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="24"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" fill="' + (old ? '#DAD4C2' : '#3F5788') + '" stroke="' + (old ? '#A69E85' : '#2C4273') + '" stroke-width="1.6"/><rect x="' + (x + 18) + '" y="' + (y + 18) + '" width="' + (w - 36) + '" height="' + (h - 36) + '" rx="10" fill="' + (old ? '#EDF2E6' : '#F7FAFE') + '" stroke="' + (old ? '#8F9A80' : '#22335C') + '" stroke-width="1.4"/>', KP(o)); },
    ftitle: function (s, o) { return part(text(t.PX + 42, t.PY + 58, s, B), KP(o)); },
    // a field of the old machine; val is typed later, so it is an own part
    field: function (i, name, o) { var x = t.PX + 42, y = t.PY + 114 + i * 62, w = t.PW - 84; return part('<rect class="hl" x="' + (x - 10) + '" y="' + (y - 34) + '" width="' + (w + 20) + '" height="52" rx="8"/>' + text(x, y, name) + '<rect x="' + (x + w - 130) + '" y="' + (y - 29) + '" width="130" height="42" rx="6" fill="#fff" stroke="#8F9A80" stroke-width="1.4"/>', KP(o)); },
    val: function (i, v, o) { return part(text(t.PX + t.PW - 107, t.PY + 115 + i * 62, v, { a: 'middle', s: bold }), KP(o)); },
    // a button of the new machine: its number and its text are parts, because the text can change its place
    btn: function (i, o) { var x = t.PX + 42, y = t.PY + 84 + i * 78, w = t.PW - 84; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="76" rx="14"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="62" rx="10" fill="#E4ECF7" stroke="#8DA3C4" stroke-width="1.6"/>', KP(o)); },
    num: function (i, o) { var x = t.PX + 76, y = t.PY + 115 + i * 78; return part('<rect class="hl" x="' + (x - 24) + '" y="' + (y - 23) + '" width="48" height="46" rx="10"/><circle cx="' + x + '" cy="' + y + '" r="18" fill="#fff" stroke="#6E86AB" stroke-width="1.6"/>' + text(x, y + 8.4, i + 1, { a: 'middle', s: bold }), KP(o)); },
    btext: function (i, s, o) { return part(text(t.PX + 116, t.PY + 123.4 + i * 78, s, B), KP(o)); },
    // one try as a square, 32 wide, in rows
    grid: function (x, y, list, per, on, from, dt, z, off) { z = z || 32; return list.map(function (c, i) { return part(k.cell(x + z / 2 + (i % per) * (z + 7), y + z / 2 + Math.floor(i / per) * (z + 7), c, z), KP({ on: on, off: off || 99, wait: from + i * (dt || 50) })); }).join(''); },
    rep: function (n1, c1, n2, c2, n3, c3) { var a = [], f = function (m, c) { while (m-- > 0) a.push(c); }; f(n1, c1); f(n2, c2); f(n3 || 0, c3); return a; },
    // a line of code in a grey field
    codebox: function (x, y, w, s, o) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="56" rx="11"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="46" rx="8" fill="#F3F5F9" stroke="#C3CAD8" stroke-width="1.3"/>' + k.mono(x + 18, y + 31, s), KP(o)); }
  };
  k.m2 = t;
})();
