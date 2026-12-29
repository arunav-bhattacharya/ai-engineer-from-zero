/* Small pieces for the drawings that explain with numbers and messages. The other films of this group have a copy.
   m.ms(x, y, w, H, line 1, line 2, colour, o)   a message: a field in its colour; y = its middle
   m.open(x, y, w, H, o, text)                   an open field with "?"
   m.lines(x, y, w, [[text, o, look], ...], o, c, H)   a white sheet with some lines; each line has its own time
   m.box(x, y, w, h, o, c)                       a sheet with nothing on it, with its highlight
   m.f(o, more)                                  the options o with more options */
(function () {
  var k = KIT, w = k.work, KP = w.KP, part = k.part, text = k.text, bold = 'font-weight:650';
  k.my = {
    f: function (o, m) { return Object.assign({}, o, m); },
    ms: function (x, y, W, H, a, b, c, o) { [a, b].forEach(function (q, i) { if (q && k.tw2(q, i ? 21.5 : 24, i ? 500 : 650) + 16 > W) throw new Error('message too narrow: ' + q); }); return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - H / 2 - 6) + '" width="' + (W + 12) + '" height="' + (H + 12) + '" rx="14"/><rect x="' + x + '" y="' + (y - H / 2) + '" width="' + W + '" height="' + H + '" rx="10" fill="' + c + '"/>' + text(x + W / 2, y + (b ? -5 : 8.2), a, { a: 'middle', s: bold + ';fill:#fff' }) + (b ? text(x + W / 2, y + 22, b, { a: 'middle', s: 'fill:#fff;font-size:21.5px' }) : ''), KP(o)); },
    open: function (x, y, W, H, o, t) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - H / 2 - 6) + '" width="' + (W + 12) + '" height="' + (H + 12) + '" rx="14"/><rect class="own" x="' + x + '" y="' + (y - H / 2) + '" width="' + W + '" height="' + H + '" rx="10" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + W / 2, y + 8.2, t || '?', { a: 'middle', s: bold }), KP(o)); },
    box: function (x, y, W, h, o, c) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="' + (h + 12) + '" rx="16"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="' + h + '" rx="11"/>' + (c ? '<path d="M' + x + ',' + (y + 12) + ' v' + (h - 24) + '" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>' : ''), KP(o)); },
    lines: function (x, y, W, L, o, c, H) { H = H || 36; return k.my.box(x, y, W, 24 + L.length * H, o, c) + L.map(function (l, i) { if (k.tw(l[0]) + 34 > W) throw new Error('sheet too narrow: ' + l[0]); return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y + 12 + i * H) + '" width="' + (W - 24) + '" height="' + H + '" rx="8"/>' + text(x + 22, y + 12 + i * H + H / 2 + 8.2, l[0], l[2]), KP(o.off ? Object.assign({ off: o.off }, l[1] || o) : l[1] || o)); }).join(''); },
    G: { s: bold + ';fill:#4C7A57' }, BAD: { s: bold + ';fill:#8E4636' }, B: { s: bold }, K: { c: 'k' }
  };
})();
