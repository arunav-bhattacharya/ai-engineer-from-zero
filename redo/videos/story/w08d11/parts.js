/* The helpers of this video: flat cards, rows, and a place in 3D. New objects: GuardHall (the entrance of an office building, with doors), KeyBoard {gone: some keys are not there, safe: the red key of the safe} (a cabinet with keys on the back wall). CloseDesk is from another video of this course. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, box = P.box, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, RED = '#C07F6E';

  var onU = P.onU, r = P.r, pn = P.n, OAK = P.OAK, FL = ['#8DA3C4', '#C48C7D', '#93AB90'], RW = { U: 104, V: 62, H: 100 };
  // a desk with the person behind it. o.who
  K.CloseDesk = function (x, y, o) {
    o = o || {}; var p = Q(x, y, -2, 18), s = P.shadow(x, y, -52, 52, -15, 15);
    if (o.who) s += '<g transform="translate(' + pn(p[0]) + ' ' + pn(p[1] + 9) + ')">' + K.Figure(0, 0, Object.assign({ pose: 'type' }, o.who)) + '</g>';
    return s + box(x, y, -48, 48, -11, 12, 0, 25, { t: OAK.t, l: '#E4D9CA', r: '#CDBFAC' }) + box(x, y, -52, 52, -14, 14, 25, 28, OAK);
  };
  // the entrance: two doors with numbers in the left wall; KeyBoard hangs on the back wall
  K.GuardHall = function (x, y) {
    var p = Q(x, y, 92, 50), d = function (u, c, n2) { return r(u - 2, 28, 34, 72, '#D9D0C2', { s: 1 }) + r(u, 30, 30, 70, c, { s: 1, w: .8 }) + r(u + 5, 34, 20, 14, '#fff', { rx: 1 }) + '<text x="' + (u + 15) + '" y="45.4" text-anchor="middle" style="font-size:12px;font-weight:650;fill:#2C4273">' + n2 + '</text><circle cx="' + (u + 25) + '" cy="66" r="2" fill="#F1E8DC"/>'; };
    return P.room(x, y, RW.U, RW.V, RW.H, P.T.brick, '', d(-44, '#8DA3C4', '1') + d(4, '#93AB90', '2'), [-62, 72, -44, 24]) + P.plant(p[0], p[1]);
  };
  K.KeyBoard = function (x, y, o) {
    o = o || {}; var s = P.hang(-70, 14, 124, 58, 3) + r(-70, 14, 124, 58, '#C9B08F', { s: 1, rx: 2.5 }) + r(-66, 18, 116, 50, '#F6F1E8', { s: 1, w: .6, rx: 1.5 }), i, j, n = 0, GONE = { 2: 1, 9: 1, 12: 1 };
    for (j = 0; j < 2; j++) for (i = 0; i < 8; i++, n++) { var u = -58.5 + i * 14.4, v = 24 + j * 24, c = n === 7 ? '#B4604F' : '#6E7F9E'; s += '<circle cx="' + u + '" cy="' + v + '" r="1.5" fill="#8D7455"/>'; if (!(o.gone && GONE[n])) s += '<circle cx="' + u + '" cy="' + (v + 4) + '" r="3.4" fill="none" stroke="' + c + '" stroke-width="2.2"/><path d="M' + u + ',' + (v + 7.4) + ' v10 m0,-4 h3.4 m-3.4,3.8 h3" stroke="' + c + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>'; }
    if (o.hot) s += '<circle cx="' + (-58.5 + 7 * 14.4) + '" cy="33" r="12" fill="none" stroke="#B4604F" stroke-width="2.4"/>';
    return '<g transform="' + onU(x, y, RW.V, RW.H) + '">' + s + '</g>';
  };

  var at = function (h, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [h.x + h.f * q[0], h.y + h.f * q[1]]; }, GRAD = { s: bold + ';fill:#4C7A57' }, BADT = { s: bold + ';fill:#8E4636' };
  k.h = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, GOODT: GRAD, BADT: BADT,
    // 3D: a room R = {x, y, f, n: name of the drawing, U, V, o}, a person and a thing in it (u, v on its floor, z above it)
    room: function (R, o) { return part(k.under(R.x, R.y, R.U, R.V, R.f) + draw(R.n, R.x, R.y, R.f, R.o || {}), KP(o)); },
    who: function (R, u, v, who, o, f) { var p = at(R, u, v); return k.solid(draw('Figure', p[0], p[1], R.f, Object.assign({}, who, f)), o, halo(p[0], p[1], 30 * R.f, 14 * R.f)); },
    thing: function (R, n, u, v, z, o, f, hw) { var p = at(R, u, v, z); return k.solid(draw(n, p[0], p[1], R.f * ((f || {}).z || 1), f || {}), o, hw ? halo(p[0], p[1], hw * R.f, hw * .5 * R.f) : ''); },
    obj: function (n, x, y, z, o, f, hw) { return part((hw === 0 ? '' : halo(x, y, (hw || 30) * z, (hw || 30) * .46 * z)) + draw(n, x, y, z, f || {}), o); },
    person: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (tag ? label(x, y + 40, tag) : ''), o); },
    // flat
    net: function (x, y, z, id, o, tag) { return k.brain(x, y, z, id, o, tag || 0); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part('<rect class="hl" x="' + (m.x - 6) + '" y="' + (y - 6) + '" width="' + (m.w + 12) + '" height="' + (m.h + 12) + '" rx="16"/>' + m.s, KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    tag: function (s, x, y, o) { return part(label(x, y, s), o); },
    ltag: function (s, x, y, o) { return part(label(0, y, s, null, { left: x }), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    sheet: function (x, y, w, h, o, st) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="15"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"' + (st ? ' style="' + st + '"' : '') + '/>', KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    win: function (x, y, w, h, title, icon, o, fill) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title, icon, fill), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    // a number in a circle, for an order
    num: function (x, y, s, o, c) { return part('<circle cx="' + x + '" cy="' + y + '" r="19" fill="' + (c || NAVY) + '"/><text x="' + x + '" y="' + (y + 8.2) + '" text-anchor="middle" style="' + bold + ';fill:#fff">' + s + '</text>', KP(o)); },
    dev: function (kind, x, y, z, o) { return part(halo(x, y + 4 * z, 74 * z, 56 * z) + k.dev(kind, x, y, z), o); },
    rect: function (x, y, w, h, fill, o, st) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + fill + '"' + (st || '') + '/>', KP(o)); },
    line: function (d, o, c, w) { return part('<path d="' + d + '" fill="none" stroke="' + (c || '#C3CAD8') + '" stroke-width="' + (w || 1.6) + '"/>', KP(o)); },
    // a laptop from the front; its screen is x-w/2 .. x+w/2, y .. y+h
    laptop: function (x, y, w, h, o) { return part('<rect class="hl" x="' + (x - w / 2 - 20) + '" y="' + (y - 18) + '" width="' + (w + 40) + '" height="' + (h + 56) + '" rx="20"/><rect x="' + (x - w / 2 - 10) + '" y="' + (y - 10) + '" width="' + (w + 20) + '" height="' + (h + 20) + '" rx="12" fill="#36425C"/><rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="#fff"/><path d="M' + (x - w / 2 - 42) + ',' + (y + h + 12) + ' h' + (w + 84) + ' l-10,16 h' + -(w + 64) + ' Z" fill="#AEB8CB"/>', KP(o)); }
  };
  k.L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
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
// a known sign above the word of a solid block, for a block that is too narrow for sign and word side by side
KIT.over = function (name, text, z) { z = z || 34; return '<span style="display:inline-flex;flex-direction:column;align-items:center;gap:7px"><svg width="' + z + '" height="' + z + '" viewBox="-12 -12 24 24" style="overflow:visible;flex:none">' + KIT.known(name, 0, 0, 24) + '</svg>' + text + '</span>'; };
