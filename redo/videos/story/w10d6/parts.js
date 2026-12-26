/* The helpers of this video: flat cards, people, a phone with a chat, and the living room with the radio. Objects: objects-living.js (LivingRoom), objects-home.js (Armchair), objects-kitchen.js, objects-camp.js (CampRadio) */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, box = P.box, cyl = P.cyl, onU = P.onU, onV = P.onV, ln = P.stroke, r = P.r, n = P.n, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E';
  var t = {
    B: B, bold: bold, KP: KP, RED: RED, ln: ln,
    // people of the car story: they have no name
    MAKER: { top: '#7D8BA6', topD: '#647390', hair: '#2F2624', cut: 'short', skin: '#C99B7C', skinD: '#B08566', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' },
    TRIPS: { top: '#B98D5E', topD: '#9A7248', hair: '#5B4032', cut: 'pony', wears: 'cardigan', pants: '#4A5568', pantsD: '#3A4456' },
    BUILD: { top: '#8E9F66', topD: '#72824E', hair: '#3A2C26', cut: 'crop', skin: '#A97C5F', skinD: '#946A50', wears: 'tee', pants: '#5B6478', pantsD: '#4A5265' },
    BOSS: { top: '#84749B', topD: '#6B5C82', hair: '#8C7A6B', cut: 'bob', wears: 'blazer', pants: '#465069', pantsD: '#394259' },
    fig: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (tag ? label(x, y + 38, tag) : ''), o); },
    pic: function (name, x, y, z, o, f, h) { return part((h ? halo(x, y, h[0], h[1]) : '') + draw(name, x, y, z, f || {}), o); },
    net: function (x, y, z, id, o, tag) { return k.brain(x, y, z, id, o, tag); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part('<rect class="hl" x="' + (m.x - 6) + '" y="' + (y - 6) + '" width="' + (m.w + 12) + '" height="' + (m.h + 12) + '" rx="16"/>' + m.s, KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    tag: function (s, x, y, o, f) { return part(label(x, y, s, null, f), o); },
    ltag: function (s, x, y, o) { return part(label(0, y, s, null, { left: x }), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    sheet: function (x, y, w, h, o, c) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"' + (c ? ' style="fill:' + c + '"' : '') + '/>', KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    win: function (x, y, w, h, title, icon, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title, icon), KP(o)); },
    bar: function (x, y, w, h, c, o) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(6, w / 2) + '" fill="' + c + '"/>', KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); }
  };
  // Mia, who uses the bill app, and the reporter of the radio. They are not in cast.js
  t.MIA = { top: '#6F87B0', topD: '#57709A', hair: '#5A3A28', cut: 'bob', wears: 'jumper', pants: '#46506A', pantsD: '#384158' };
  t.REP = { top: '#8E9F66', topD: '#72824E', hair: '#4A3A30', cut: 'crop', skin: '#C99B7C', skinD: '#B08566', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' };
  // a microphone on a stand, on the floor
  K.MicStand = function (x, y) {
    return P.shadow(x, y, -9, 9, -9, 9) + cyl(x, y, 0, 0, 8, 0, 3, { t: '#7C8AA6', l: '#5E6B85', r: '#4A5670' }) + ln('M' + n(x) + ',' + n(y - 3) + ' V' + n(y - 60), '#5E6B85', 2.6) + '<rect x="' + n(x - 5) + '" y="' + n(y - 78) + '" width="10" height="20" rx="5" fill="#3A4F7E" stroke="#2C4273" stroke-width="1"/><path d="M' + n(x - 4) + ',' + n(y - 71) + ' h8 M' + n(x - 4) + ',' + n(y - 66) + ' h8" stroke="#8DA3C4" stroke-width="1.2"/>';
  };
  // a folded newspaper that lies on the floor or on a table
  K.Newspaper = function (x, y) {
    var F = function (a, c, o) { return P.face(a.map(function (p) { return Q(x, y, p[0], p[1], 2.6); }), c, o); }, s = box(x, y, -17, 17, -12, 12, 0, 2.4, { t: '#FBFAF7', l: '#E4DFD5', r: '#D3CDC1' });
    s += F([[-13, -9], [13, -9], [13, -5], [-13, -5]], '#3A4F7E') + F([[-13, -2], [-1, -2], [-1, 8], [-13, 8]], '#C9D3E6');
    [-1.4, 1.6, 4.6, 7.6].forEach(function (v) { var a = Q(x, y, 2, v, 2.7), b = Q(x, y, 13, v, 2.7); s += ln('M' + n(a[0]) + ',' + n(a[1]) + ' L' + n(b[0]) + ',' + n(b[1]), '#B9C1D0', 1.2); });
    return s;
  };
  // the phone of Mia with the chat. rows: ['me' or 'bot', lines, y, options]
  t.phone = function (x, y, w, h, o, rows) {
    var s = part('<rect class="hl" x="' + (x - 8) + '" y="' + (y - 8) + '" width="' + (w + 16) + '" height="' + (h + 16) + '" rx="34"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="28" fill="#3A4660"/><rect x="' + (x + 9) + '" y="' + (y + 9) + '" width="' + (w - 18) + '" height="' + (h - 18) + '" rx="20" fill="#fff"/><path d="M' + (x + 9) + ',' + (y + 62) + ' h' + (w - 18) + '" stroke="#DDE1EA" stroke-width="1.6"/>' + text(x + w / 2, y + 45, 'Help chat', { a: 'middle', s: bold }), KP(o));
    return s + rows.map(function (q) { var f = { fill: q[0] === 'me' ? '#DCE5F4' : '#EEF0F4' }, m = k.msg(0, 0, q[1], f); return part(k.msg(q[0] === 'me' ? x + w - 26 - m.w : x + 26, q[2], q[1], f).s, KP(q[3])); }).join('');
  };
  // the living room of Mia: an armchair, a table with the radio. f.mia, f.radio: the times of the highlight
  t.home = function (x, y, z, f) {
    var at = function (u, v, h) { var q = Q(0, 0, u, v, h || 0); return [x + z * q[0], y + z * q[1]]; }, a = at(30, 6), m = at(-30, 12), c = at(-30, 12, 19), s;
    s = part(k.under(x, y, 110, 70, z) + draw('LivingRoom', x, y, z), KP({ on: 0 }));
    s += part(draw('KitchenTable', m[0], m[1], z * .62), KP({ on: 0 })) + t.pic('CampRadio', c[0], c[1], z * .95, { on: 0, now: f.radio || [] }, {}, [30 * z, 13 * z]);
    s += t.pic('Armchair', a[0], a[1], z * 1.02, { on: 0, now: f.mia || [] }, { who: t.MIA }, [38 * z, 19 * z]);
    t.rad = [c[0], c[1]]; return s;
  };
  // a server box with its name; a small rounded word
  t.srv = function (x, y, name, o) { return part('<rect class="hl" x="' + (x - 88) + '" y="' + (y - 58) + '" width="176" height="116" rx="14"/><rect class="sheet" x="' + (x - 82) + '" y="' + (y - 52) + '" width="164" height="104" rx="10"/>' + k.icon('serve', x, y - 16, 1.3) + text(x, y + 34, name, { a: 'middle', s: bold }), KP(o)); };
  t.pill = function (x, y, s, c, o) { var w = k.tw(s) + 26; return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 24) + '" width="' + (w + 10) + '" height="48" rx="12"/><rect x="' + x + '" y="' + (y - 19) + '" width="' + w + '" height="38" rx="9" fill="' + c + '"/>' + text(x + w / 2, y + 7, s, { a: 'middle' }), KP(o)); };
  k.a1 = t;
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
  k.a6 = t;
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
