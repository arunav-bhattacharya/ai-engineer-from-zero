/* The parts that several steps share: the bedroom (steps 2 and 3), numbers, cards with two lines, the list of questions of the full job, the dos and don'ts, the model. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, t = k.work, part = k.part, draw = k.draw, halo = k.halo, label = k.label, text = k.text, KP = t.KP, B = t.B, NAVY = k.NAVY, F = 1.65, RX = 410, RY = 482;
  var at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [RX + F * q[0], RY + F * q[1]]; };
  var GRAN = { top: '#7F8D66', topD: '#69764F', hair: '#C6C9D0', glasses: 1, pants: '#4A5570', pantsD: '#3B4560' };
  var bed = at(-28, 41), chair = at(62, 10), kid = [394, 315];
  k.home = {
    at: at, GRAN: GRAN, SY: 140, SX: 96,
    room: function (o) { return part(draw('Bedroom', RX, RY, F), KP(o)); },
    // the child lies in the bed and looks to the wall: only the hair is visible on the pillow. No face, so no old figure is needed
    child: function (o) {
      var q = Q(0, 0, -27, 2, 25), hair = '<g transform="translate(' + (bed[0] + F * q[0]) + ' ' + (bed[1] + F * q[1]) + ') scale(' + F * .8 + ')"><path d="M-9.4,1.5 C-10.5,-7 -5,-12 1,-11.6 C7.4,-11.2 10.4,-6 9.6,0 C9,4.600 12.500,6.500 11,9.500 C8,11.500 -5,10 -8,7.500 C-9.200,6 -9.200,3.600 -9.4,1.5 Z" fill="#6B4A35" stroke="#4A3224" stroke-width="1" stroke-linejoin="round"/><path d="M1,-11 C-1.600,-5 -1,3 1.600,8.800 M-4.600,-8 C-6.400,-3 -5.800,3 -3.400,7.600 M5.800,-8 C5.600,-2 6,4 8,8.600" fill="none" stroke="#8C6750" stroke-width=".9" stroke-linecap="round"/></g>';
      return k.solid(draw('KidBed', bed[0], bed[1], F, { child: 0 }) + hair, o, halo(bed[0] - 8, bed[1] + 4, 98, 52));
    },
    seat: function (o) { return part(draw('Armchair', chair[0], chair[1], F, { empty: 1 }), KP(o)); },
    // the grandfather sits in the armchair at the bed (owner, 26 December: the voice says "he opens it on his knees", and he stood there with no book). f.book: the open book lies on his knees
    man: function (o, f) { return k.solid(draw('Armchair', chair[0], chair[1], F, { who: { who: 'sit2', nr: 2 } }) + (f && f.book ? '<g transform="translate(' + (chair[0] - 24) + ' ' + (chair[1] - 36) + ') scale(' + F * 1.25 + ')"><path d="M-11,-1 L-1,3 L11,-2 L1,-6 Z" fill="#2C4273"/><path d="M-10.500,-2.600 L-1,1.400 L0,-7 Q-6,-8 -10.500,-2.600 Z M-1,1.400 L10.500,-3.200 Q6,-8 0,-7 Z" fill="#fff" stroke="#24304A" stroke-opacity=".6" stroke-width=".8" stroke-linejoin="round"/></g>' : ''), o, halo(chair[0] - 6, chair[1] + 6, 60, 31)); },
    // the closed book that the child gives him: id for its way from the bed to his knees
    knees: [chair[0] - 26, chair[1] - 31], hand: [kid[0] + 40, kid[1] + 30], head: [chair[0] + 2, chair[1] - 104],
    book: function (id, o) { return part('<g id="' + id + '">' + draw('Book', chair[0] - 26, chair[1] - 31, F) + '</g>', KP(o)); },
    nChild: function (s, o) { return part(label(kid[0] - 60, 208, s, [kid[0], kid[1] - 14], { from: [kid[0] - 60, 228] }), o); },
    nMan: function (s, o) { return part(label(0, 566, s, [chair[0] + 28, chair[1] - 4], { left: 716, from: [716, 566] }), o); }
  };
  // the network of the model, with its name
  k.model = function (x, y, z, id, o, s) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (s === 0 ? '' : label(x, y + 92 * z + 14, s || 'Model')), o); };
  k.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); };
  // a sheet with a name and one line under it
  k.duo = function (x, y, w, a, b, o, c, f, o2) {
    [a, b].forEach(function (q, i) { if ((i ? k.tw(q) : k.tw2(q, 24, 650)) + 42 > w) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
  };
  // the list of questions at the left. rows: { num, q, who, ans: [beat, word], now }; QS: [question, answer, sign]
  k.qlist = function (x, y, w, H, QS, rows) {
    var s = part('<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + (QS.length * H + 16) + '" rx="12"/>', KP({ on: 0 }));
    rows.forEach(function (r, i) { var v = y + 8 + i * H, m = v + (H - 92) / 2, z = r.num || [0, 0]; if (k.tw2(QS[i][0], 24, 650) + 112 > w || k.tw(QS[i][1]) + 112 > w) throw new Error('list too narrow: ' + QS[i][0]);
      if (i) s += part('<path d="M' + (x + 22) + ',' + v + ' H' + (x + w - 22) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
      s += part('<rect class="hl" x="' + (x + 9) + '" y="' + (m + 3) + '" width="' + (w - 18) + '" height="86" rx="9"/><circle cx="' + (x + 34) + '" cy="' + (m + 34) + '" r="17" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.6"/>' + text(x + 34, m + 42.4, i + 1, { a: 'middle', s: t.bold }), KP({ on: z[0], wait: z[1], now: r.now || [] }));
      if (r.q) s += t.txt(x + 62, m + 42, QS[i][0], { on: r.q[0], wait: r.q[1] }, B) + part(k.icon(QS[i][2], x + w - 28, m + 33), KP({ on: r.q[0], wait: r.q[1] }));
      if (r.ans) s += t.txt(x + 62, m + 74, QS[i][1], { on: r.ans[0], wait: r.ans[1] }, { c: 'k' }) + t.ok(x + w - 29, m + 66, { on: r.ans[0], wait: r.ans[1] }); });
    return s;
  };
  // two columns of rules: [head line, reason, beat, word of the head, word of the reason]
  k.dos = function (yes, no) {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', yes], ['Do not', '#F6E9E3', no]].forEach(function (c, j) { var x = X[j], n = c[2].length;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + n * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[0] + ' / ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + t.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); }); });
    return s;
  };
  // one bar of a chance: its name in the code font, a track of w units for 100 percent
  k.odd = function (x, y, w, name, pct, val, o, c) { return part('<rect class="hl" x="' + (x - 8) + '" y="' + (y - 24) + '" width="' + (w + 268) + '" height="48" rx="8"/>' + k.mono(x, y + 8, name) + '<rect x="' + (x + 150) + '" y="' + (y - 15) + '" width="' + w + '" height="30" rx="6" fill="#EEF0F4"/><rect x="' + (x + 150) + '" y="' + (y - 15) + '" width="' + Math.max(5, w * pct / 100) + '" height="30" rx="6" fill="' + (c || '#8DA3C4') + '"/>' + text(x + 162 + w, y + 8, val), KP(o)); };
})();
