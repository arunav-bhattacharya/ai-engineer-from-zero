/* The places of this video: a large hair salon with its front desk, the box of client cards, the chairs with mirrors, two stylists, and flat cards.
   New 3D objects (u right and down, v right and up, z up), in the style of pro.js. PRO.K:
   Salon                       the room: two mirrors with shelves on the back wall, a glass door on the left wall, a plant
   SalonSeat {who, cape, long} a salon chair, with a person under a cape who looks to the right (to the mirror); without who: empty. long: 1 = hair below the shoulder
   Stylist {who, pose, slip}   a person with an apron, scissors at the belt
   CardBox {n, up}             a wooden box with cards that stand in it; up: 1 = one card is pulled up
   SalonDesk {who, up}         the front desk with a person behind it who looks to the left, the box of cards and a pen */
(function () {
  'use strict';
  var P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, box = P.box, face = P.face, r = P.r, n = P.n, HL = P.HL, lw = P.lw, shadow = P.shadow, onU = P.onU;
  var line = function (d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }, edge = function (w) { return ' stroke="' + HL + '" stroke-opacity=".55" stroke-width="' + lw(w || 1) + '" stroke-linejoin="round"'; };
  var CH = { t: '#6D7A95', l: '#56637F', r: '#46536E' };
})();
/*KIT*/
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, RED = '#C07F6E', KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  // g = the place of the salon on the screen; a point of its floor in units of the screen
  var A = { x: 346, y: 400, f: 1.3 }, BIG = { x: 412, y: 436, f: 1.56 }, at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  // the two stylists and the receptionist have no name. SC: the colours of the three parts, on the card and in the prompt
  var ONE = { top: '#CDBBA3', topD: '#B5A38B', hair: '#241D1B', bun: 1, apron: '#46536E' }, TWO = { top: '#F1EEE8', topD: '#C9CEDA', skin: '#7A5240', skinD: '#65412F', hair: '#1F1A18', apron: '#A06353', edge: 1 }, REC = { top: '#7A8A92', topD: '#64747C', hair: '#A39C94', long: 1 }, FR = { top: '#4F6B7D', topD: '#3F5868', hair: '#C2452D', long: 1, pants: '#5B5148', pantsD: '#4A413A' }, SC = ['#A394B8', '#8E9F66', '#5E9698'], PLUM = '#84749B';
  var t = {
    B: B, bold: bold, KP: KP, at: at, A: A, BIG: BIG, RED: RED, ONE: ONE, TWO: TWO, REC: REC, FR: FR, SC: SC, PLUM: PLUM, MUTE: '#8793AC',
    P: { c1: [2, 34], c2: [84, 34], s1: [-16, 12], s2: [68, 14], desk: [-44, -34], al: [-101, -48], me: [-42, -12] },
    room: function (o, g) { g = g || A; return part(draw('Salon', g.x, g.y, g.f), KP(o)); },
    seat: function (p, w, o, g, f) { g = g || A; var q = at(g, p[0], p[1]); return k.solid(draw('SalonSeat', q[0], q[1], g.f, Object.assign({ who: w }, f)), o, halo(q[0], q[1], 27 * g.f, 13 * g.f)); },
    sty: function (p, w, o, g, f, id) { g = g || A; var q = at(g, p[0], p[1]), d = draw('Stylist', id ? 0 : q[0], id ? 0 : q[1], g.f, Object.assign({ who: w, pose: 'hold', paper: PLUM }, f)); return id ? part('<g id="' + id + '">' + halo(0, 0, 25 * g.f, 12 * g.f) + '<g filter="url(#blank)">' + d + '</g>' + d + '</g>', KP(o)) : k.solid(d, o, halo(q[0], q[1], 25 * g.f, 12 * g.f)); },
    desk: function (o, g, f) { g = g || A; var q = at(g, t.P.desk[0], t.P.desk[1]); return k.solid(draw('SalonDesk', q[0], q[1], g.f, Object.assign({ who: REC }, f)), o, halo(q[0], q[1] + 8, 52 * g.f, 25 * g.f)); },
    man: function (p, w, o, g, f, hair) { g = g || A; var q = at(g, p[0], p[1]); return k.solid(draw('Figure', q[0], q[1], g.f, Object.assign({}, w, f)) + (hair ? '<path transform="translate(' + q + ') scale(' + g.f + ')" d="M-4.6,-74 Q-9.6,-60 -8.6,-41 Q-4.6,-38.4 -.6,-41.6 Q.2,-58 -1,-70 Z" fill="' + w.hair + '"/>' : ''), o, halo(q[0], q[1], 25 * g.f, 12 * g.f)); },
    // the small card that moves through the salon
    chip: function (id, z) { z = z || 1; return '<g id="' + id + '"><g transform="scale(' + z + ')"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#FFFDF8" stroke="' + NAVY + '" stroke-width="1.6"/><rect x="-13" y="-17" width="26" height="7" fill="' + PLUM + '"/><path d="M-7,-3 h14 M-7,4 h10 M-7,11 h14" stroke="#8793AC" stroke-width="2"/></g></g>'; },
    // the client card, large: its sheet with a hole, and one section with a colour, a heading and rows
    base: function (x, y, w, h, o, sub) { return part('<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" style="fill:#FFFDF8"/><path d="M' + x + ',' + (y + 10) + ' a10,10 0 0 1 10,-10 H' + (x + w - 10) + ' a10,10 0 0 1 10,10 V' + (y + 48) + ' H' + x + ' Z" fill="#E6DFEC"/>' + text(x + 22, y + 32.4, 'Client card', B) + text(x + w - 22, y + 32.4, sub || 'Alice', { a: 'end' }), KP(o)); },
    sec: function (x, y, w, h, i, head, rows, o) { return part('<rect class="hl" x="' + (x + 8) + '" y="' + y + '" width="' + (w - 16) + '" height="' + h + '" rx="9"/><path d="M' + (x + 18) + ',' + (y + 8) + ' v' + (h - 16) + '" stroke="' + SC[i] + '" stroke-width="6" stroke-linecap="round"/>' + (head ? text(x + 38, y + 33, head, B) : '') + rows.map(function (r, j) { return text(x + 38, y + (head ? 67 : 33) + j * 36, r); }).join(''), KP(o)); },
    model: function (x, y, z, id, o, n) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (n === 0 ? '' : label(x, y + 92 * z + 18, n || 'Model')), o); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (r, i) { return text(x + 22, y + 38 + i * 34, r, i ? {} : B); }).join(''), KP(o)); },
    msg: function (x, y, w, s, c, o) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="60" rx="11"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="50" rx="8"/><path d="M' + x + ',' + (y + 9) + ' v32" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 20, y + 33, s), KP(o)); },
    sq: function (x, y, c) { var m = [x + 21, y]; return '<rect x="' + x + '" y="' + (y - 21) + '" width="42" height="42" rx="7" fill="' + ({ x: '#F6E9E4', v: '#EAF1E8' }[c] || '#fff') + '" stroke="' + ({ x: RED, v: GREEN }[c] || '#B9C1D0') + '" stroke-width="1.6"/>' + (c === 'x' ? '<path d="M' + (m[0] - 8) + ',' + (y - 8) + ' l16,16 m0,-16 l-16,16" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>' : c === 'v' ? k.tick(m[0], y) : c === '-' ? '<path d="M' + (m[0] - 8) + ',' + y + ' h16" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>' : ''); },
    tries: function (x, y, L, per, o, from, step) { return L.map(function (c, i) { return part(t.sq(x + (i % per) * 49, y + Math.floor(i / per) * 49, c), KP(Object.assign({}, o, { wait: from + i * (step || 70) }))); }).join(''); },
    rep: function (c, n) { for (var a = []; n--;) a.push(c); return a; },
    small: function (x, y, s, a) { return k.note(x, y, s, a); }
  };
  k.sl = t;
})();

(function () {
  var k = KIT, t = {}, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = k.work.RED, KP = k.work.KP, bold = k.work.bold, B = k.work.B;
  // two columns: a part of the comparison, and the real part. R: [left, right, a small line, sentence, word left, word right, colour]
  t.pairs = function (R, h1, h2) {
    var w = k.work, s = '', X = 96, X2 = 560, H = Math.min(100, 500 / R.length), y = function (i) { return 200 + i * H; };
    s += w.txt(X + 20, 140, h1, { on: 0 }, w.B) + w.txt(X2 + 24, 140, h2, { on: 0 }, w.B);
    R.forEach(function (q, i) { var Y = y(i);
      s += part('<rect class="hl" x="' + (X - 6) + '" y="' + (Y - 40) + '" width="332" height="80" rx="16"/><rect class="sheet" x="' + X + '" y="' + (Y - 34) + '" width="320" height="68" rx="12"/>' + text(X + 24, Y + 8, q[0]), w.KP({ on: i ? q[3] : 0, now: [q[3] + q[4]], wait: i ? q[4] : 0 }));
      s += w.ar('M430,' + Y + ' H532', [544, Y], { on: q[3], wait: q[5] }) + part('<rect class="hl" x="' + (X2 - 6) + '" y="' + (Y - 40) + '" width="636" height="80" rx="16"/><rect x="' + X2 + '" y="' + (Y - 34) + '" width="624" height="68" rx="12" fill="' + q[6] + '"/>' + text(X2 + 24, Y + 8, q[1], w.B) + text(X2 + 240, Y + 8, q[2]), w.KP({ on: q[3], now: [q[3] + q[5]], wait: q[5] })); });
    return s;
  };
  // n answers as squares: bad(i) is clay
  t.grid = function (x, y, m, bad, o, from, z) { var s = '', i; z = z || 34; for (i = 0; i < m; i++) s += part('<rect x="' + (x + i * (z + 7)) + '" y="' + y + '" width="' + z + '" height="' + z + '" rx="8" fill="' + (bad(i) ? '#F3D3C9' : '#DDF1E3') + '" stroke="' + (bad(i) ? '#B0604C' : '#7FB092') + '" stroke-width="1.6"/>', KP(Object.assign({}, o, { wait: from + i * 60 }))); return s; };
  k.m8 = t;
  // two columns of rules: [head line, reason, beat, word of the head, word of the reason]
  k.dos = function (yes, no) {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', yes], ['Do not', '#F6E9E3', no]].forEach(function (c, j) { var x = X[j], n = c[2].length;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + n * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[0] + ' / ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + k.work.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); }); });
    return s;
  };
})();
