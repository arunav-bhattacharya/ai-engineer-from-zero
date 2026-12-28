/* The parts of this film: the stairwell with eight flats and the card with boxes (steps 3 to 5), and the flat parts for the work of Helen: a sheet with two lines, a table of the database, a list of dos and don'ts. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, part = k.part, text = k.text, label = k.label, KP = k.keep, B = { s: 'font-weight:650' }, NAVY = k.NAVY;
  // eight cards of this year and of last year. All these numbers are examples. Flat 6 guessed
  var NOW = ['0214', '0187', '0342', '0096', '0275', '0158', '0301', '0233'], OLD = '0171';
  var t = {
    B: B, NOW: NOW, OLD: OLD, MAN: { top: '#7F9CC4', topD: '#5F7CA6', hair: '#33302F', skin: '#B9835B', skinD: '#9D6C47', wears: 'shirt', pants: '#5A6884', pantsD: '#46536E' },
    // the stairwell; at(u, v, z): a point of it on the screen. People in it are drawn at 0.62 of its size
    H: { x: 326, y: 352, f: 1.3 }, at: function (h, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [h.x + h.f * q[0], h.y + h.f * q[1]]; },
    hall: function (o, f) { var h = t.H; return part(k.under(h.x, h.y, 96, 48, h.f) + k.draw('StairHall', h.x, h.y, h.f, f), o); },
    // a box for one digit
    dig: function (x, y, w, c, z) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + w * 1.24 + '" rx="' + w * .14 + '" fill="#fff" stroke="#8793AC" stroke-width="1.6"/>' + (c ? '<text x="' + (x + w / 2) + '" y="' + (y + w * .9) + '" text-anchor="middle" style="font-size:' + (z || w * .82) + 'px;font-weight:650">' + c + '</text>' : ''); },
    // the large card, 440 x 280, or 334 high with the line for: not known. o: flat, num, date (4 digits), no: the line, tick
    card: function (x, y, o) {
      o = o || {}; var i, s = k.paper(x, y, 440, o.no ? 338 : 282, 'Water meter', o.c || '#5E9698'), n = o.num || '', d = o.date || '';
      s += text(x + 26, y + 104, 'Flat', { c: 'k' }) + t.dig(x + 170, y + 74, 38, o.flat);
      s += text(x + 26, y + 172, 'Number', { c: 'k' }); for (i = 0; i < 4; i++) s += t.dig(x + 170 + i * 50, y + 142, 42, n[i]);
      s += text(x + 26, y + 240, 'Date', { c: 'k' }); for (i = 0; i < 4; i++) s += t.dig(x + 170 + i * 46 + (i > 1 ? 18 : 0), y + 212, 38, d[i]); s += '<circle cx="' + (x + 265) + '" cy="' + (y + 252) + '" r="2.6" fill="#8793AC"/>';
      return s;
    },
    noline: function (x, y, tick) { return '<rect x="' + (x + 26) + '" y="' + (y + 281) + '" width="30" height="30" rx="5" fill="#fff" stroke="#8793AC" stroke-width="1.6"/>' + (tick ? k.tick(x + 41, y + 296) : '') + text(x + 70, y + 304, 'I cannot read my meter'); },
    // a small card, 130 x 96, (x, y): its middle
    mini: function (i, num, c) { var j, s = '<rect class="pick" x="-64" y="-48" width="128" height="96" rx="8" fill="#fff" stroke="#AEB8CB" stroke-width="1.5"/><path d="M-64,-40 a8,8 0 0 1 8,-8 H56 a8,8 0 0 1 8,8 v2 H-64 Z" fill="' + (c || '#5E9698') + '"/><text x="-52" y="-11" class="k" style="font-size:20px">Flat ' + i + '</text>'; for (j = 0; j < 4; j++) s += '<rect x="' + (-53 + j * 27) + '" y="2" width="24" height="32" rx="4" fill="#F6F8FC" stroke="#8793AC" stroke-width="1.2"/><text x="' + (-41 + j * 27) + '" y="26" text-anchor="middle" style="font-size:22px;font-weight:650">' + num[j] + '</text>'; return s; },
    minis: function (y, o, wait, num) { return NOW.map(function (v, i) { return part('<g transform="translate(' + (152 + i * 139) + ' ' + y + ')">' + t.mini(i + 1, num || v) + '</g>', KP(Object.assign({}, o, { wait: wait ? wait(i) : 0 }))); }).join(''); }
  };
  k.so = t;
  var w = k.work, K2 = w.KP;
  // a sheet with two lines: a name and what it means. c: the colour of its edge; f: the look of the second line
  t.duo = function (x, y, W, a, b, o, c, f, o2) {
    [a, b].forEach(function (q, i) { if ((i ? k.tw(q) : k.tw2(q, 24, 650)) + 40 > W) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), K2(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), K2(o2 || Object.assign({}, o, { now: [] })));
  };
  // a table of the database: its name, and the names of its columns [[name, dx]]
  t.db = function (x, y, W, h, name, cols, o) { return w.win(x, y, W, h, name, 'database', o, '#F6EBE7') + cols.map(function (c) { return w.txt(x + c[1], y + 82, c[0], Object.assign({}, o, { now: [] }), { c: 'k' }); }).join(''); };
  // a number in a navy dot
  t.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', K2(o)); };
  // 3D diagrams: list = [{ id, at: function (n) { the pose when sentence n has ended, or 0 = not there }, m: { n: function () { the way in sentence n } } }]
  t.act = function (N, list, more) {
    var v = k.studio, go = {}; more = more || {};
    var one = function (n) { go[n] = function (mv) { list.forEach(function (b) { v.move(b.id, false, [[0, b.at(n) || { x: 0, y: 0, o: 0 }]]); if (mv && b.m && b.m[n]) v.move(b.id, true, b.m[n]()); }); if (more[n]) more[n](mv); }; };
    for (var n = 0; n <= N; n++) one(n); return go;
  };
  var mix = t.mix = function (p, q) { return Object.assign({}, p, q); };
  // one block becomes another one at `a` ms: the first goes, the second comes at the same place and then takes its way (keys)
  t.goes = function (P, a) { return [[0, P], [a + 90, P], [a + 220, mix(P, { o: 0 })]]; };
  t.comes = function (P, a, keys) { return [[0, mix(P, { o: 0 })], [a, mix(P, { o: 0 })], [a + 120, P]].concat(keys || []); };
  // the payment system of the opening: a white block with one slot in its top. What fits drops in
  t.slotbox = function (id, W, H, D, title, sw) {
    var i, s = '<div class="a d3" id="' + id + '" style="left:' + -W / 2 + 'px;top:' + -H / 2 + 'px;width:' + W + 'px;height:' + H + 'px">';
    for (i = D; i > 0; i -= 4) s += '<div class="a" style="inset:0;border-radius:18px;background:rgb(203,217,240);transform:translateZ(' + -i + 'px)"></div>';
    return s + '<div class="a" style="inset:0;border-radius:18px;background:linear-gradient(160deg,#FFFFFF 0%,#FBFCFF 55%,#EFF4FC 100%);box-shadow:inset 0 0 0 1.500px rgba(140,164,208,.7)"></div><div class="a" style="left:' + (W - sw) / 2 + 'px;top:-11px;width:' + sw + 'px;height:22px;border-radius:11px;background:linear-gradient(180deg,#24365F,#4A628F);transform:translate3d(0,-1.500px,' + -D / 2 + 'px) rotateX(90deg)"></div><div class="a t" style="left:0;top:14px;width:' + W + 'px;text-align:center;font-size:24px;font-weight:650;color:#1F2A44;transform:translateZ(1px)">' + title + '</div></div>';
  };
})();
