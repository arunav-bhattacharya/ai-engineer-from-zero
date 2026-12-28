/* The helpers of the new steps 3, 5 to 8, 10 to 13, 16 and 17: words with a mark, the row of three names as solid blocks, a marker that walks, chips of names. The numbers: labs/w06/walk_steps.py and labs/w06/hub_cost.py.
   One colour for each kind in the whole film: a company is blue, a network violet, a bank green, a wrong bank clay. */
(function () {
  var k = KIT, w = k.work, n = k.nums, C = n.C, KP = w.KP, part = k.part, text = k.text, bold = 'font-weight:650', B = { s: bold }, M = { a: 'middle', s: bold };
  var COL = { 'Orchard Water': '#4B7BD0', 'ClearPath': '#84749B', 'RiverPay': '#84749B', 'Cedar Bank': '#3F8F5F', 'Harbor Bank': '#C0583F' }, L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); };
  var g = k.g12 = {
    COL: COL, L: L, B: B, M: M, XS: [230, 640, 1050], W: 262,
    P: function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -13, ry: -8 }; },
    // a field behind one word of a line. s0: the text before the word
    mark: function (x, y, s0, s, c, o, wh) { var b = k.tw(s), a = x + k.tw(s0 + s) - b; return part('<rect class="own" x="' + (a - 5) + '" y="' + (y - 25) + '" width="' + (b + 10) + '" height="35" rx="8" fill="' + c + '" fill-opacity="' + (wh || .24) + '"/>', KP(o)); },
    // a line under one word of a line of text
    box: function (x, y, s0, s, c, o) { var b = k.tw(s), a = x + k.tw(s0 + s) - b; return part('<rect class="own" x="' + a + '" y="' + (y + 12) + '" width="' + b + '" height="5" rx="2.5" fill="' + c + '"/>', KP(o)); },
    // a name in a coloured field, its middle at (x, y)
    name: function (x, y, wd, s, o, c) { return part('<rect class="hl" x="' + (x - wd / 2 - 6) + '" y="' + (y - 26) + '" width="' + (wd + 12) + '" height="52" rx="13"/>' + n.chip(x - wd / 2, y, wd, s, c || COL[s] || C.grey, 40), KP(o)); },
    open: function (x, y, wd, o, s) { return part('<rect class="own" x="' + (x - wd / 2) + '" y="' + (y - 20) + '" width="' + wd + '" height="40" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x, y + 8.2, s || '?', M), KP(o)); },
    // the solid block of a name. at: ms, 0 = there from the start
    ent: function (key, s, x, y, b, at, m) { var c = { 'Orchard Water': 'blue', 'ClearPath': 'violet', 'RiverPay': 'violet', 'Cedar Bank': 'mint', 'Harbor Bank': 'clay' }[s]; return Object.assign({ k: key, t: s, w: 232, h: 92, c: c, fs: 28, d: 58, r: 19, p: g.P(x, y), b: b, at: at, way: 'drop', up: 80 }, m); },
    // a link between two blocks (their middles), with its type above it
    link: function (x0, x1, y, type, o, o2, hw) { hw = hw || 131; return w.ar('M' + (x0 + hw + 11) + ',' + y + ' H' + (x1 - hw - 21), [x1 - hw - 9, y], o) + (type ? w.txt((x0 + x1) / 2, y - 26, type, o2 || o, M) : ''); },
    // the marker: a pin that stands above a block and jumps to the next one
    pin: function (id, o) { return part('<g id="' + id + '"><path class="own" d="M0,0 C-7,-13 -21,-21 -21,-37 A21,21 0 1 1 21,-37 C21,-21 7,-13 0,0 Z" fill="#1E3566" stroke="#fff" stroke-width="2.5"/><circle class="own" cx="0" cy="-37" r="8.5" fill="#fff"/></g>', Object.assign({ cls: 'plain keep' }, o)); },
    jump: function (id, mv, y, P) {      // P: [[ms, x], ...]: from the first x to the next ones
      var e = 'cubic-bezier(.4,0,.6,1)', K = [[0, [P[0][1], y], 1]], x = P[0][1];
      P.slice(1).forEach(function (q) { var t0 = Math.max(K[K.length - 1][0] + 1, q[0]); K.push([t0, [x, y], 1, e]); K.push([t0 + 300, [(x + q[1]) / 2, y - 8], 1, e]); K.push([t0 + 600, [q[1], y], 1]); x = q[1]; });
      k.fly(id, mv, mv ? K : [[0, [x, y], 1]]);
    }
  };
})();
