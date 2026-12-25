/* The places of this video: the meadow of the youth group with the store hut and the tent, the four texts of the search. Objects: objects-camp.js */
(function () {
  var k = KIT, P = PRO, part = k.part, text = k.text, label = k.label, KP = k.keep, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = { s: 'font-weight:650' };
  var t = {
    B: B, badf: 'font-weight:650;fill:#8E4636', okf: 'font-weight:650;fill:#4A7655',
    // the two young people of the group, with no name
    PACK: { top: '#A9BDDA', topD: '#8DA3C4', hair: '#8A5638', cut: 'pony', wears: 'tee', skin: '#D9A884', skinD: '#C08D6A', pants: '#5A6884', pantsD: '#46536E' },
    BUILD: { top: '#5E9698', topD: '#47787B', hair: '#2B2523', cut: 'curly', wears: 'tee', skin: '#A97C5F', skinD: '#946A50', pants: '#3F4B66', pantsD: '#323D56' },
    // the book of Jack: how to build a tent
    BOOK: '<rect x="11" y="-63" width="16" height="20" rx="1.8" fill="#A06353" stroke="#6E4236" stroke-width=".9"/><path d="M13.6,-62.6 v19.2" stroke="#7F4B3D" stroke-width="1.2"/><path d="M16,-50 l4,-7 l4,7 Z" fill="#F4E9E4"/>',
    TEXTS: ['Limits', 'Editing or cancelling', 'Duplicate check', 'Same-day posting'],
    // the meadow has the same place in all its steps; at(u, v): a point of it on the screen
    M: { x: 392, y: 366, f: 1.1 }, at: function (u, v) { var q = P.Q(0, 0, u, v, 0); return [t.M.x + t.M.f * q[0], t.M.y + t.M.f * q[1]]; },
    TENT: [54, 20], HUT: [-112, 44],
    meadow: function (o) { return part(k.draw('CampMeadow', t.M.x, t.M.y, t.M.f), KP(o)); },
    // an object or a person that stands on the meadow; h: the size of its halo
    on: function (name, u, v, o, f, h) { var a = t.at(u, v); h = h || [34, 15]; return k.solid(k.draw(name, a[0], a[1], t.M.f, f), o, k.halo(a[0], a[1], h[0], h[1])); },
    tent: function (st, o, f) { return t.on('CampTent', t.TENT[0], t.TENT[1], o, Object.assign({ state: st }, f), [142, 70]); },
    hl: function (x, y, w, h) { return '<rect class="hl" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>'; },
    ring: function (x, y, w, h, o) { return part('<rect class="ring" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    bad: function (x, y, s, o) { var w = k.tw(s) + 40; return part('<rect class="bad" x="' + x + '" y="' + (y - 21) + '" width="' + w + '" height="42" rx="8"/>' + text(x + w / 2, y + 8.2, s, { a: 'middle', s: t.badf }), KP(o)); },
    good: function (x, y, s, o) { var w = k.tw(s) + 40; return part('<rect x="' + x + '" y="' + (y - 21) + '" width="' + w + '" height="42" rx="8" fill="#E6EFE6"/>' + text(x + w / 2, y + 8.2, s, { a: 'middle', s: t.okf }), KP(o)); },
    // a card of one text with a colour at its left edge: st ok, off, bad
    row: function (x, y, w, no, name, st) { var c = { ok: ['#E6EFE6', GREEN], bad: ['#FBF3F0', BAD], off: ['#F6F8FC', '#C3CAD8'] }[st || 'off']; return '<rect class="pick" x="' + x + '" y="' + (y - 22) + '" width="' + w + '" height="44" rx="8" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.5"/>' + (no ? text(x + 18, y + 8.2, no, { c: 'k' }) : '') + text(x + (no ? 48 : 18), y + 8.2, name); },
    // the colour of a card that is there already
    mark: function (x, y, w, st) { var c = st === 'ok' ? GREEN : BAD; return '<rect x="' + x + '" y="' + (y - 22) + '" width="' + w + '" height="44" rx="8" fill="' + c + '" fill-opacity=".14" stroke="' + c + '" stroke-width="1.8"/>' + (st === 'ok' ? k.tick(x + w - 26, y) : k.xmark(x + w - 26, y)); },
    // a score: its name, its squares, its count
    score: function (x, y, name, ok, n, o, now) { return part(k.hi(x - 10, y, 1090) + text(x + 4, y + 8.2, name, B), KP(Object.assign({ now: now }, o))) + k.cells(x + 190, y, n, n, function (i) { return i < ok ? 'ok' : 'off'; }, Object.assign({ step: 90 }, o), 30, 36); },
    lens: function (x, y, z) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (z || 1) + ')"><path d="M17,17 L38,38" stroke="#5A6884" stroke-width="10" stroke-linecap="round"/><circle r="25" fill="#fff" stroke="' + NAVY + '" stroke-width="5"/><path d="M-13,-7 H13 M-13,2 H13 M-13,11 H4" stroke="#8DA3C4" stroke-width="3.4" stroke-linecap="round"/></g>'; },
    lock: function (x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-7,-2 V-8 a7,7 0 0 1 14,0 V-2" fill="none" stroke="#5A6884" stroke-width="3.4"/><rect x="-12" y="-3" width="24" height="19" rx="4" fill="#5A6884"/><circle cy="6" r="2.6" fill="#fff"/></g>'; }
  };
  k.ra = t;
})();
