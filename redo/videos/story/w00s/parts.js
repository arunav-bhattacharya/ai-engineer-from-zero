/* The parts that several steps share: the kitchen with the cook and his list (steps 2 and 3), numbers, cards with two lines, the dos and don'ts, the model, the lines of a terminal. */
(function () {
  var k = KIT, P = PRO, t = k.work, part = k.part, draw = k.draw, halo = k.halo, label = k.label, text = k.text, KP = t.KP, B = t.B, NAVY = k.NAVY, R = { x: 372, y: 392, f: 1.42 }, COOK = { cap: 1, top: '#93AB90', topD: '#748D72', hair: '#5B4032', pose: 'hold' };
  k.COL = { BLUE: ['#DCE5F4', '#8DA3C4'], OK: ['#E3EFE3', '#7FA487'], RED: ['#F6E9E3', '#C79C8C'], GREY: ['#F1F3F7', '#AEB8CB'] };
  k.kitchen = {
    R: R, X: 756, W: 428,
    room: function (gas, o) { return part(k.under(R.x, R.y, 118, 76, R.f) + draw('Kitchen', R.x, R.y, R.f) + draw('GasTap', R.x, R.y, R.f, { on: gas }), KP(o)) + part(draw('WallKnives', R.x, R.y, R.f), KP({ on: 0 })); },
    cook: function (o) { var q = t.at(R, 6, -14); return part(halo(q[0], q[1], 31 * R.f, 15 * R.f) + draw('Cook', q[0], q[1], R.f, COOK), o); },
    lead: function (s, x, y, tip, o) { return part(label(x, y, s, tip, { from: [x, y + 20] }), o); },
    // one line of the list: its name, a question, and the sign
    row: function (i, a, b, o) { var y = 206 + i * 82; return (i ? part('<path d="M780,' + (y - 42) + ' H1160" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: o.on, wait: o.wait })) : '') + part('<rect class="hl" x="768" y="' + (y - 36) + '" width="404" height="72" rx="9"/>' + text(788, y - 4, a, B) + text(788, y + 26, b, { c: 'k' }), KP(o)); },
    y: function (i) { return 206 + i * 82; }
  };
  // terminal lines: one mark of the report, its name and the rest of the line
  var MC = { ok: '#5AF78E', FAIL: '#FF6B5E', warn: '#E8B86D', skip: '#9AA3B2' };
  k.mark = function (m, s) { return '<tspan fill="' + MC[m] + '">[' + (m === 'ok' ? 'ok&#160;&#160;' : m) + ']</tspan> ' + s; };
  k.red = function (s) { return '<tspan fill="#FF6B5E">' + s + '</tspan>'; }; k.green = function (s) { return '<tspan fill="#5AF78E">' + s + '</tspan>'; };
  // the network of the model, with its name
  k.model = function (x, y, z, id, o, s) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (s === 0 ? '' : label(x, y + 92 * z + 14, s || 'Model')), o); };
  k.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); };
  // a sheet with a name and one line under it
  k.duo = function (x, y, w, a, b, o, c, f, o2) {
    [a, b].forEach(function (q, i) { if ((i ? k.tw(q) : k.tw2(q, 24, 650)) + 42 > w) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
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
})();
/* New objects (PRO.K): WallKnives (four knives on a rail, for the back wall of Kitchen), GasTap {on} (the gas tap on that wall). */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, T = P.T, r = P.r, n = P.n, ln = P.stroke;
  K.WallKnives = function (x, y) { var s = P.hang(-52, 35, 50, 4, 1) + r(-52, 35, 50, 4, '#8A7A62', { s: 1, rx: 1.4 }), i, H = [16, 13, 18, 11]; for (i = 0; i < 4; i++) { var a = -47 + i * 12; s += r(a, 36, 4, 9, '#36425C', { rx: 1.4 }) + '<path d="M' + a + ',45 h4.4 v' + (H[i] - 4) + ' q-.4,4 -4.4,4.6 Z" fill="#D5DAE4" stroke="#6C7C96" stroke-width=".8"/>'; } return '<g transform="' + P.onU(x, y, 76, 100) + '">' + s + '</g>'; };
  K.GasTap = function (x, y, o) { o = o || {}; var c = o.on ? '#5C8A67' : '#A06353'; return '<g transform="' + P.onU(x, y, 76, 100) + '">' + ln('M4,38 V67', '#8792A8', 3.4) + '<circle cx="4" cy="52" r="6" fill="#fff" stroke="' + c + '" stroke-width="2"/>' + (o.on ? ln('M4,46.5 V57.5', c, 3.2) : ln('M-1.5,52 H9.5', c, 3.2)) + '</g>'; };
})();
