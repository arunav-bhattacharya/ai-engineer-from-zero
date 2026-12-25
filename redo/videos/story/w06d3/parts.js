/* The places of this video: the library with its desk, the catalogue on the computer, small flat windows of the bot. Objects: objects-library.js */
(function () {
  var k = KIT, part = k.part, text = k.text, label = k.label, KP = k.keep, NAVY = k.NAVY, B = { s: 'font-weight:650' };
  var LIB = { cut: 'bun', wears: 'blazer', top: '#84546B', topD: '#6A4156', hair: '#2B2422', skin: '#C08A62', skinD: '#A3714D' };
  var R = { x: 350, y: 392, f: 1.6 }, at = function (u, v) { return [R.x + R.f * (u + v), R.y + R.f * (u - v) / 2]; }, DK = at(20, 4), HE = at(-8, -36);
  var t = {
    B: B, LIB: LIB, R: R, DK: DK, HE: HE, badf: 'font-weight:650;fill:#8E4636', okf: 'font-weight:650;fill:' + k.GREEN,
    hl: function (x, y, w, h) { return '<rect class="hl" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>'; },
    ring: function (x, y, w, h, o) { return part('<rect class="ring" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    // the library: the room, the desk with the librarian, Helen. o: options of the room, d: of the desk, h: of Helen
    lib: function (o, d, h, f) {
      return part(k.under(R.x, R.y, 92, 60, R.f) + k.draw('ReadingRoom', R.x, R.y, R.f), o) + k.solid(k.draw('LoanDesk', DK[0], DK[1], 1.3, { who: LIB }), Object.assign({}, o, d), k.halo(DK[0], DK[1] + 4, 92, 46))
        + (h === 0 ? '' : k.solid(k.draw('Figure', HE[0], HE[1], 1.3, Object.assign({}, k.CAST.Helen, f)), Object.assign({}, o, h), k.halo(HE[0], HE[1], 40, 19)));
    },
    // what Helen says, and what the librarian says
    hsay: function (s, o) { return part(k.bubble(HE[0] - 24, HE[1] - 160, s, HE[0] + 4), o); },
    lsay: function (s, o) { return part(k.bubble(DK[0] + 60, DK[1] - 178, s, DK[0] + 36), o); },
    // the name cards below the room, each with a line to its person
    hname: function (o) { return part(label(HE[0], 604, 'Helen', [HE[0], HE[1] + 8]), o); },
    lname: function (o) { return part(label(470, 604, 'The librarian', [452, 446], { from: [452, 584] }), o); },
    // a search field with a magnifier; w: its width
    field: function (x, y, w, s, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="46" rx="10" fill="#fff" stroke="#AEB8CB" stroke-width="1.5"/><circle cx="' + (x + w - 27) + '" cy="' + (y + 21) + '" r="7.4" fill="none" stroke="' + NAVY + '" stroke-width="2.4"/><path d="M' + (x + w - 21.6) + ',' + (y + 26.6) + ' l6.4,6.4" stroke="' + NAVY + '" stroke-width="2.6" stroke-linecap="round"/>' + (s ? text(x + 18, y + 31, s, st ? { s: st } : {}) : ''); },
    words: function (x, y, s, o, st) { return part(text(x + 18, y + 31, s, st ? { s: st } : {}), KP(o)); },
    // the catalogue of the library, large
    C: { x: 690, y: 126, w: 500, h: 400 },
    cat: function (o) { var c = t.C; return part(t.hl(c.x - 7, c.y - 7, c.w + 14, c.h + 14) + k.win(c.x, c.y, c.w, c.h, 'Library catalogue', 'data', '#E6EEE3') + t.field(c.x + 24, c.y + 74, c.w - 48), KP(o)); },
    typed: function (s, o, st) { return t.words(t.C.x + 24, t.C.y + 74, s, o, st); },
    book: function (kind, x, y, s, name, o) { return part(k.halo(x, y, 34 * s, 17 * s) + k.draw('TitleBook', x, y, s, { kind: kind }) + (name ? label(x, y + 26 * s + 14, name) : ''), o); },
    // a small window of the bot with a title
    box: function (x, y, w, h, title, icon, fill, o) { return part(t.hl(x - 7, y - 7, w + 14, h + 14) + k.win(x, y, w, h, title, icon, fill), KP(o)); },
    msg: function (x, y, a, o, m) { var q = k.msg(x, y, a, m); return part(t.hl(q.x - 5, y - 5, q.w + 10, q.h + 10) + q.s, KP(o)); },
    lines: function (x, y, a, o) { return part(a.map(function (l, i) { return text(x, y + i * 32, l); }).join(''), KP(o)); },
    go: function (d, tip, c, o, a) { return part(k.arrow(d, tip, c, a), KP(Object.assign({ cls: 'draw keep' }, o))); }
  };
  k.qr = t;
})();
