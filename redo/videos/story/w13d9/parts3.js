/* The helpers of steps 8 to 18: the token as a row of fields, boxes for a service and an app, numbers in one colour for each kind. The numbers: labs/w13/token_steps.py
   One colour for each kind in all steps: the number of Bob is blue, the number of Alice navy, a signature green, a secret number ochre, a public number violet, a calculated number grey. */
(function () {
  var k = KIT, w = k.work, n = k.nums, KP = w.KP, part = k.part, text = k.text, bold = 'font-weight:650', B = { s: bold }, M = { a: 'middle', s: bold };
  var line = function (d) { return '<g transform="scale(.64) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' + d + '</g>'; }, p = function () { return [].map.call(arguments, function (d) { return '<path d="' + d + '"/>'; }).join(''); };
  // signs of Lucide (ISC): a sign-in service, the bill app, a game, a shop
  k.known.add('signin', 'Sign-in service', '#2F7F8A', line(p('M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4', 'm10 17 5-5-5-5', 'M15 12H3')));
  k.known.add('billapp', 'Bill app', '#3D6FC4', line(p('M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z', 'M8 8h8', 'M8 12h8', 'M8 16h5')));
  k.known.add('game', 'Game', '#7A5BA6', line('<rect x="2" y="6" width="20" height="12" rx="4"/>' + p('M6 12h4', 'M8 10v4', 'M15 13h.01', 'M18 11h.01')));
  k.known.add('shop', 'Shop', '#A66E35', line(p('M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z', 'M3 6h18', 'M16 10a4 4 0 0 1-8 0')));
  var g = k.g13 = {
    BOB: '#4B7BD0', AL: '#1E3566', SIG: '#3F8F5F', SEC: '#A9803F', PUB: '#84749B', CAL: '#5E6B85', BAD: '#C0583F', B: B, M: M, L: function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); },
    // a number or a short text in a field, its middle at (x, y)
    num: function (x, y, wd, v, c, o, H) { H = H || 44; return part('<rect class="hl" x="' + (x - wd / 2 - 6) + '" y="' + (y - H / 2 - 6) + '" width="' + (wd + 12) + '" height="' + (H + 12) + '" rx="14"/>' + n.chip(x - wd / 2, y, wd, v, c, H), KP(o)); },
    open: function (x, y, wd, o, s, H) { H = H || 44; return part('<rect class="own" x="' + (x - wd / 2) + '" y="' + (y - H / 2) + '" width="' + wd + '" height="' + H + '" rx="10" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x, y + 8.2, s || '?', M), KP(o)); },
    ring: function (x, y, wd, o, c, H) { H = H || 44; return part('<rect class="own" x="' + (x - wd / 2 - 7) + '" y="' + (y - H / 2 - 7) + '" width="' + (wd + 14) + '" height="' + (H + 14) + '" rx="14" fill="none" stroke="' + (c || '#C0583F') + '" stroke-width="3.5"/>', KP(o)); },
    sign: function (x, y, s, o) { return part(text(x, y + 9, s, { a: 'middle', s: bold + ';font-size:26px;fill:#4A5876' }), KP(o)); },
    // a white box with a sign and a name
    box: function (x, y, wd, H, sign, name, o, c) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (wd + 14) + '" height="' + (H + 14) + '" rx="18"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + wd + '" height="' + H + '" rx="12"/>' + (sign ? k.known(sign, x + 38, y + 36, 42, c ? { c: c } : undefined) : '') + text(x + (sign ? 70 : 24), y + 44, name, B), KP(o)); },
    // the card of the token. F: [[name, width], ...]; X(i) = the middle of field i, Y = the middle of the numbers
    tok: function (x, y, F, o, name) { var X = [], a = x + 24, s = ''; F.forEach(function (q) { X.push(a + q[1] / 2); s += text(a + q[1] / 2, y + 84, q[0], { a: 'middle', c: 'k' }); a += q[1] + 20; }); var W = a - x + 4; return { X: X, Y: y + 122, W: W, s: part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (W + 14) + '" height="172" rx="18"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="158" rx="12"/><path class="rule" d="M' + (x + 20) + ',' + (y + 54) + ' H' + (x + W - 20) + '"/>' + text(x + 24, y + 37, name || 'The token', B) + s, KP(o)) }; }
  };
})();
