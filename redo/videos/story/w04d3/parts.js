/* The places of this video: the sheet of Jack, the harbour with a ferry that can leave, the reply of the model. Objects: objects-ferry.js */
(function () {
  var k = KIT, P = PRO, Q = P.Q, part = k.part, text = k.text, label = k.label, arrow = k.arrow, KP = k.keep, NAVY = k.NAVY, B = { s: 'font-weight:650' };
  var t = {
    B: B, SAGE: '#93AB90', badf: 'font-weight:650;fill:#8E4636', M: 'font-family:\'JetBrains Mono\',monospace;font-weight:500;font-size:23px',
    // the four lines of Jack: he starts at the ferry and counts back
    PLAN: [['Ferry leaves', '10:00'], ['At the harbour', '9:30'], ['Train leaves', '8:10'], ['We meet', '7:55']],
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
    // words that a person says, with the highlight of a card
    say: function (cx, y, s, tx, o) { return part(k.bubble(cx, y, s, tx), o); },
    // a grey line for text that nobody has to read
    grey: function (x, y, w, c) { return '<rect x="' + x + '" y="' + (y - 7) + '" width="' + w + '" height="14" rx="7" fill="' + (c || '#D3D8E3') + '"/>'; }
  };
  k.fe = t;
})();
