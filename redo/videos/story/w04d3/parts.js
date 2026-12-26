/* The places of this video: the sheet of Jack, the harbour with a ferry that can leave, the reply of the model. Objects: objects-ferry.js */
(function () {
  var k = KIT, P = PRO, Q = P.Q, part = k.part, text = k.text, label = k.label, arrow = k.arrow, KP = k.keep, NAVY = k.NAVY, B = { s: 'font-weight:650' };
  var t = {
    B: B, SAGE: '#93AB90', badf: 'font-weight:650;fill:#8E4636', M: 'font-family:\'JetBrains Mono\',monospace;font-weight:500;font-size:23px',
    // the four lines of Jack: he starts at the ferry and counts back
    PLAN: [['Ferry leaves', '10:00'], ['At the harbor', '9:30'], ['Train leaves', '8:10'], ['We meet', '7:55']],
    // people without a name
    DAD: { top: '#6E7F6A', topD: '#566552', hair: '#2B2725', skin: '#8F6750', skinD: '#7C5743', cut: 'short', wears: 'shirt', beard: 1, pants: '#4A4F5E', pantsD: '#3A3F4D' },
    FRIEND: { top: '#9A6A78', topD: '#7F5462', hair: '#33302F', skin: '#C99B7C', skinD: '#B28467', cut: 'curly', wears: 'jumper', pants: '#5A6884', pantsD: '#46536E' },
    KID: { top: '#84749B', topD: '#6B5D82', hair: '#241D1B', skin: '#A97C5F', skinD: '#946A50', cut: 'bob', bag: '#5E9698' },
    at: function (h, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [h.x + h.f * q[0], h.y + h.f * q[1]]; },
    hl: function (x, y, w, h) { return '<rect class="hl" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>'; },
    // ---- the sheet: t.sheet(...) is the paper, t.line(...) one line of it. (x, y): its corner, g: from line to line
    SH: 94, sheet: function (x, y, w, h, o, title) { return part(k.paper(x, y, w, h, title || 'The way back', t.SAGE), KP(o)); },
    line: function (x, y, w, i, o, g, f) { var r = t.PLAN[i], Y = y + t.SH + i * (g || 44), z = f ? ';font-size:' + f + 'px' : ''; return part(k.hi(x + 12, Y, w - 24) + text(x + 62, Y + 8, r[0], { s: 'font-weight:560' + z }) + text(x + w - 28, Y + 8, r[1], { a: 'end', s: 'font-weight:650' + z }), KP(o)); },
    all: function (x, y, w, o, g) { return t.PLAN.map(function (_, i) { return t.line(x, y, w, i, o, g); }).join(''); },
    // a small arrow from one line to the next one, in the left margin; (x, y): the height of the first line, g: to the next one
    hook: function (x, y, g, c, o) { return part('<path class="wire" pathLength="1" d="M' + (x + 14) + ',' + (y + 4) + ' C' + (x - 8) + ',' + (y + 6) + ' ' + (x - 8) + ',' + (y + g - 4) + ' ' + (x + 6) + ',' + (y + g - 3) + '" stroke="' + (c || NAVY) + '" stroke-width="2.4"/><path class="tip" d="M0,0 L-12,-6 L-9,0 L-12,6 Z" transform="translate(' + (x + 17) + ' ' + (y + g - 3) + ')" fill="' + (c || NAVY) + '"/>', KP(Object.assign({}, o, { cls: 'draw keep' }))); },
    // the harbour: the ferry is a thing of its own (id), so that it can leave
    harbour: function (h, id, o, now, f) { var a = P.FERRY.at, p = t.at(h, a[0], a[1]); return part(k.under(h.x, h.y, 150, 66, h.f) + k.draw('Harbour', h.x, h.y, h.f, { ferry: 0 }), Object.assign({ now: now }, o)) + '<g id="' + id + '">' + part(k.draw('Ferry', p[0], p[1], h.f), KP(Object.assign({}, o, f))) + '</g>'; },
    stop: function (h, o) { return part(k.under(h.x, h.y, 110, 46, h.f) + k.draw('TrainStop', h.x, h.y, h.f), o); },
    club: function (h, o) { return part(k.under(h.x, h.y, 42, 26, h.f) + k.draw('ClubHouse', h.x, h.y, h.f), o); },
    // Jack at the table of the club house, with a pad
    table: function (x, y, z, o, f) { return part(k.under(x, y, 36, 10, z) + k.draw('ClubTable', x, y, z, Object.assign({ who: k.CAST.Jack, book: 0, pad: 3 }, f)), o); },
    // a pencil; (x, y): its tip, l: its length, a: 0 = it stands on the tip, more = it leans to the right
    pencil: function (x, y, l, a) { var f = l / 60; return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + f + ')" stroke="#3B3328" stroke-width="1.2" stroke-linejoin="round"><path d="M0,0 L-5,-13 H5 Z" fill="#F1DFC4"/><path d="M-5,-13 V-50 H5 V-13 Z" fill="#5F8BDB"/><path d="M1.600,-13.600 V-49.400 H4.400 V-13.600 Z" fill="#3F68B5" stroke="none"/><path d="M-5,-50 V-54 H5 V-50 Z" fill="#C5CCD8"/><path d="M-5,-54 V-58 Q-5,-61 -2,-61 H2 Q5,-61 5,-58 V-54 Z" fill="#CF8172"/><path d="M0,0 L-2,-5 H2 Z" fill="#2B2B2F" stroke="none"/></g>'; },
    // words that a person says, with the highlight of a card
    say: function (cx, y, s, tx, o) { return part(k.bubble(cx, y, s, tx), o); },
    // a grey line for text that nobody has to read
    grey: function (x, y, w, c) { return '<rect x="' + x + '" y="' + (y - 7) + '" width="' + w + '" height="14" rx="7" fill="' + (c || '#D3D8E3') + '"/>'; }
  };
  k.fe = t;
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

/* The object of this video: two towers and a gap. A ball must go from the question to the answer. With no steps it falls into the gap, with steps it goes over them.
   k.gap(id, more) = its html for a scene; k.gapAt(...) sets all its things. The steps are the lines that the model writes. */
(function () {
  var k = KIT, v = k.studio;
  // name, x, width, top, colour, text
  var T = [['tq', -222, 128, 66, 'slate', 'Question'], ['s1', -106, 84, 26, 'sky', '1,240'], ['s2', -14, 84, -24, 'sky', '− 480'], ['s3', 78, 84, -74, 'sky', '+ 30'], ['ta', 206, 142, -124, 'slate', '']], FLOOR = 258;
  var ball = function (id, c) { return '<div class="a" id="' + id + '" style="left:-29px;top:-29px;width:58px;height:58px;border-radius:50%;background:radial-gradient(circle at 34% 28%,' + c + ')"></div>'; };
  var BLUE = '#B5D2FF 0%,#5B91E6 44%,#2F62BC 100%', CLAY = '#F0B3A2 0%,#CF6D57 46%,#994433 100%';
  k.gap = { T: T, FLOOR: FLOOR, html: function (id, balls, fs) {
      var tow = T.map(function (q) { var H = FLOOR - q[3]; return v.solid(id + q[0], '', q[2], H, q[4], { d: 104, r: 20 }).replace(/<\/div>$/, '<div class="a" style="left:0;top:20px;width:' + q[2] + 'px;text-align:center;font-size:' + (fs || 22) + 'px;font-weight:600;color:#1B2C52"><span class="t">' + q[5] + '</span></div></div>'); }).join('');
      return v.shade(id + 'f', 760, 120, .17) + '<div class="a d3" id="' + id + 'g" style="left:0;top:0;width:0;height:0">' + tow + balls.map(function (b) { return ball(id + b[0], b[1] ? CLAY : BLUE); }).join('') + '</div>'; },
    mid: function (i) { var q = T[i]; return { x: q[1], y: (q[3] + FLOOR) / 2, z: 0 }; },
    top: function (i, up) { var q = T[i]; return { x: q[1], y: q[3] - 35 - (up || 0), z: -50 }; },
    down: function (i) { var m = k.gap.mid(i); return { x: m.x, y: m.y + 340, z: 0, o: 0 }; },
    // a hop from a to b, `up` over the higher one, in ms from t0 to t0 + d
    hop: function (a, b, t0, d, up) { var y = Math.min(a.y, b.y) - (up || 60); return [[t0, a, 'cubic-bezier(.2,.6,.5,1)'], [t0 + d * .48, { x: (a.x + b.x) / 2, y: y, z: -50 }, 'cubic-bezier(.5,0,.8,.4)'], [t0 + d, b]]; }
  };
})();
