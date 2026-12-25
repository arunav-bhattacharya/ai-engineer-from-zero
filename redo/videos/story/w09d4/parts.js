/* The helpers of this video: three places (classroom, kitchen, school yard), the slip, the saved request and flat cards. Objects: objects-trip.js, objects-school.js, objects-hardware.js, objects-kitchen.js */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var SON = { top: '#93AB90', topD: '#748D72', hair: '#6B4A35', pants: '#3F4B66', pantsD: '#323D56', bag: '#8DA3C4' }, KID = { top: '#D9A598', topD: '#B98474', hair: '#2B2E3B', skin: '#B9835B', skinD: '#9A6A47', pants: '#6B7690', pantsD: '#566180', bag: '#84749B' };
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, SON: SON, KID: KID,
    ROOM: { x: 352, y: 396, f: 1.48 }, HOME: { x: 345, y: 396, f: 1.5 }, YARD: { x: 398, y: 396, f: 1.28 },
    // the class teacher and the teacher at the bus door: two people with two looks
    CLASS: { top: '#C07F6E', topD: '#A06353', hair: '#4A3A33', long: 1, pants: '#3F4B66', pantsD: '#323D56' },
    fig: function (name, g, u, v, o, f, id) { var q = at(g, u, v), z = name === 'Pupil' ? .74 : 1; return part((id ? '<g id="' + id + '">' : '') + halo(q[0], q[1], 24 * g.f * z, 11 * g.f * z) + (name === 'Tom' ? draw('Figure', q[0], q[1], g.f, Object.assign({}, k.CAST.Tom, f)) : draw(name, q[0], q[1], g.f, f || {})) + (id ? '</g>' : ''), KP(o)); },
    thing: function (name, g, u, v, o, f, id) { var q = at(g, u, v); return part((id ? '<g id="' + id + '">' : '') + draw(name, q[0], q[1], g.f, f || {}) + (id ? '</g>' : ''), KP(o)); },
    pic: function (name, x, y, z, o, f, hw) { return part(halo(x, y, hw || 24 * z, 11 * z) + (name === 'Tom' ? draw('Figure', x, y, z, Object.assign({}, k.CAST.Tom, f)) : draw(name, x, y, z, f || {})), KP(o)); },
    model: function (x, y, z, id, o, n) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>', KP(o)) + (n ? part(text(x, y + 74 * z + 24, n, { a: 'middle', s: bold }), KP({ on: o.on, off: o.off, wait: o.wait })) : ''); },
    // a phone from the front with some lines and, if yes is 1, two buttons
    phone: function (x, y, w, h, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="26"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="20" style="stroke:#3A4F7E;stroke-width:2.4"/><path d="M' + (x + w / 2 - 26) + ',' + (y + 15) + ' h52" stroke="#B9C1D0" stroke-width="5" stroke-linecap="round"/>', KP(o)); },
    btn: function (x, y, w, s, o, full) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="44" rx="9" fill="' + (full ? NAVY : '#fff') + '" stroke="' + NAVY + '" stroke-width="1.8"/><text x="' + (x + w / 2) + '" y="' + (y + 30) + '" text-anchor="middle" style="' + bold + ';fill:' + (full ? '#fff' : NAVY) + '">' + s + '</text>', KP(o)); },
    // the signature of Tom: his name as a line of ink
    sign: function (x, y, o) { return part('<path class="wire" d="M' + x + ',' + y + ' c8,-22 20,-26 26,-24 c-14,4 -20,24 -16,28 c6,4 12,-12 18,-12 c4,0 0,12 6,12 c6,0 8,-14 14,-14 c5,0 0,14 6,14 c7,0 8,-14 14,-14 c5,0 0,14 8,13 c10,-2 20,-8 34,-10" fill="none" stroke="#2C4273" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>', Object.assign({ cls: 'draw keep' }, o)); },
    okrow: function (x, y, c, o) { return part(t.badge(x, y, c), KP(o)); },
    // the slip from the school: x, y, w; o: the time of the sheet; r: the times of its rows
    slip: function (x, y, w, o, r, s) { r = r || []; s = s || {}; return t.paper(x, y, w, 300, 'Slip for the trip', '#5E9698', o) + [['Child', 'Leo'], ['Trip', 'Zoo'], ['Day', s.day || 'Friday'], ['Price', '12 dollars'], ['Signature', '']].map(function (q, i) { return s.skip === i ? '' : t.row(x, y + 90 + i * 46, w, q[0], q[1], r[i] || { on: o.on, wait: o.wait, off: o.off }); }).join(''); },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    row: function (x, y, w, a, b, o) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, { a: 'end', s: bold }) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (r, i) { return text(x + 22, y + 38 + i * 34, r, i ? {} : B); }).join(''), KP(o)); },
    code: function (x, y, w, title, lines, o) { var H = 40, a = t.paper(x, y, w, 76 + lines.length * H, title, '#8793AC', o); return a + lines.map(function (l, i) { var ly = y + 86 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1], now: l[2] || [], wait: l[3] || 0 }); }).join(''); },
    badge: function (x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="14" fill="' + ({ bad: '#F6E9E4', ok: '#EAF1E8', run: '#E6ECF6' }[c]) + '" stroke="' + ({ bad: RED, ok: GREEN, run: NAVY }[c]) + '" stroke-width="1.8"/>' + (c === 'ok' ? k.tick(x, y) : c === 'bad' ? '<path d="M' + (x - 5) + ',' + (y - 5) + ' l10,10 m0,-10 l-10,10" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>' : '<path d="M' + (x + 5.4) + ',' + (y - 3.4) + ' a6.4,6.4 0 1 0 1,4.6 M' + (x + 6.4) + ',' + (y - 8) + ' v5.4 h-5.4" fill="none" stroke="' + NAVY + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'); }
  };
  t.FATHER = { top: '#8DA3C4', topD: '#6E86AB', hair: '#2B2E3B', pants: '#3F4B66', pantsD: '#323D56' };
  // a line in the window of Claude Code
  t.cc = function (x, y, s, o, c, wt) { return part('<text class="mono cc" xml:space="preserve" x="' + x + '" y="' + (y + 7) + '" style="fill:' + (c || '#E9E9E7') + (wt ? ';font-weight:' + wt : '') + '">' + s + '</text>', Object.assign({ cls: 'code dark' }, o)); };
  k.a4 = t;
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


/* The object of this video: a gate for payments. A yes lies on a stand in front of it. The door goes up only for the payment that the yes names. */
(function () {
  var k = KIT, v = k.studio;
  k.gate = {
    html: function (id) {
      return v.shade(id + 'f', 760, 130, .16) + '<div class="a d3" id="' + id + 'g" style="left:0;top:0;width:0;height:0">' + v.solid(id + 'base', '', 700, 24, 'slate', { d: 350, r: 11 })
        + v.solid(id + 'pb', '', 34, 236, 'violet', { d: 30, r: 9 }) + v.solid(id + 'door', '', 14, 226, 'slate', { d: 196, r: 6 }) + v.solid(id + 'big', '$842', 190, 150, 'clay', { d: 110, fs: 46, r: 18 }) + v.solid(id + 'ok', '$84.20', 150, 86, 'blue', { d: 90, fs: 34, r: 15 })
        + v.solid(id + 'pf', '', 34, 236, 'violet', { d: 30, r: 9 }) + v.solid(id + 'beam', '', 34, 38, 'violet', { d: 268, r: 9 }) + v.solid(id + 'st', '', 150, 60, 'slate', { d: 56, r: 10 }) + v.solid(id + 'yes', 'Yes', 104, 52, 'mint', { d: 44, fs: 30, r: 12 }) + v.solid(id + 'yn', 'Yes, $84.20', 176, 52, 'mint', { d: 44, fs: 27, r: 12 }) + '</div>'; },
    gone: { x: 0, y: 0, o: 0, s: .001 }, F: 100,
    base: { x: 0, y: 113, z: 204 }, pb: { x: 0, y: -18, z: -134 }, pf: { x: 0, y: -18, z: 104 }, beam: { x: 0, y: -156, z: 104 }, st: { x: 104, y: 70, z: 170 },
    door: function (up) { return { x: 26, y: up ? -210 : -13, z: 74 }; },
    big: function (x, dy) { return { x: x, y: 24 - (dy || 0), z: 40 }; }, ok: function (x, dy) { return { x: x, y: 56 - (dy || 0), z: 30 }; },
    yes: function (dy) { return { x: 104, y: 13 - (dy || 0), z: 164 }; },
    // q: up, big: x or null, ok: x or null, yes: 1 or 2 (with the amount)
    set: function (id, q) { var g = k.gate; ['base', 'pb', 'pf', 'beam', 'st'].forEach(function (p) { v.move(id + p, false, [[0, g[p]]]); }); v.move(id + 'door', false, [[0, g.door(q.up)]]); v.move(id + 'big', false, [[0, q.big == null ? g.gone : g.big(q.big)]]); v.move(id + 'ok', false, [[0, q.ok == null ? g.gone : g.ok(q.ok)]]); v.move(id + 'yes', false, [[0, q.yes === 1 ? g.yes() : g.gone]]); v.move(id + 'yn', false, [[0, q.yes === 2 ? g.yes() : g.gone]]); }
  };
})();
