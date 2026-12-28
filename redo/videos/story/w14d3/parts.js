/* The helpers of this video: parts of a place, flat cards, message chips, a cell row, a gate. No new object; a flat paper form. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold };
  var KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, RED = '#C07F6E', FILL = { q: ['#DCE5F4', '#8DA3C4'], a: ['#E1ECE2', '#8FB296'], bad: ['#F4E2DD', RED], off: ['#F3F2EE', '#C3CAD8'], sum: ['#E2DAEA', '#84749B'], w: ['#fff', '#C3CAD8'] };
  var glow = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r || 14) + '"/>'; };
  var at = function (R, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [R.x + R.f * q[0], R.y + R.f * q[1]]; };
  var t = {
    B: B, bold: bold, KP: KP, RED: RED, NAVY: NAVY, GREEN: GREEN, at: at, FILL: FILL,
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    // options in a short form: sentence, word, the sentences of the highlight, the end
    o: function (on, wait, now, off) { return { on: on, wait: wait || 0, now: now || [], off: off }; },
    // ---- places. R: { x, y, f, U, V }
    room: function (name, R, o, f) { return part(k.under(R.x, R.y, R.U, R.V, R.f) + draw(name, R.x, R.y, R.f, f), KP(o)); },
    thing: function (name, R, u, v, o, f, z, hw) { var p = at(R, u, v, z); return k.solid(draw(name, p[0], p[1], R.f, f || {}), o, halo(p[0], p[1], (hw || 40) * R.f, (hw || 40) * .46 * R.f)); },
    who: function (R, u, v, who, o, f) { var p = at(R, u, v); return k.solid(draw('Figure', p[0], p[1], R.f, Object.assign({}, who, f)), o, halo(p[0], p[1], 28 * R.f, 13 * R.f)); },
    person: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (tag ? label(x, y + 38, tag) : ''), o); },
    pic: function (name, x, y, z, o, f, hw) { return part(halo(x, y, (hw || 30) * z, (hw || 30) * .46 * z) + draw(name, x, y, z, f || {}), o); },
    // ---- flat
    net: function (x, y, z, id, o, tag) { return k.brain(x, y, z, id, o, tag); },
    tag: function (s, x, y, o) { return part(label(x, y, s), o); },
    ltag: function (s, x, y, o) { return part(label(0, y, s, null, { left: x }), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part(glow(m.x, y, m.w, m.h, 16) + m.s, KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part(glow(x, y, w, h) + k.paper(x, y, w, h, title, c || NAVY), KP(o)); },
    win: function (x, y, w, h, title, icon, o, fill) { return part(glow(x, y, w, h, 18) + k.win(x, y, w, h, title, icon, fill), KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part(glow(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    sheet: function (x, y, w, h, o) { return part(glow(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    // the gate: a narrow navy post with three small lights. (x, y) its middle; h its height
    gate: function (x, y, h, o, tag) { return part('<rect class="hl" x="' + (x - 36) + '" y="' + (y - h / 2 - 8) + '" width="72" height="' + (h + 16) + '" rx="16"/><rect x="' + (x - 28) + '" y="' + (y - h / 2) + '" width="56" height="' + h + '" rx="11" fill="#3A4F7E" stroke="#2A3C64" stroke-width="1.4"/>' + [-1, 0, 1].map(function (i) { return '<circle cx="' + x + '" cy="' + (y + i * 40) + '" r="10" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.4"/>'; }).join(''), KP(o)) + (tag ? part(label(x, y + h / 2 + 34, tag), o) : ''); },
    // n small squares, cols in a row; st(i): ok, bad, off, blue
    cells: function (x, y, n, cols, st, o, z, g) { return k.cells(x, y, n, cols, st, o, z, g); },
    dot: function (x, y, r, c, o) { return part('<circle class="halo" cx="' + x + '" cy="' + y + '" r="' + (r + 8) + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="#fff" stroke-width="2"/>', KP(o)); },
    line: function (d, c, w, o, dash) { return part('<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="7 7"' : '') + '/>', KP(o)); },
    // a message chip: kind q, a, bad, off, sum, w; dash: it is gone
    chip: function (x, y, w, s, kind, o, f) { f = f || {}; var c = FILL[kind], h = f.h || 42; return part(glow(x, y, w, h, 13) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + (f.dash ? 'none' : c[0]) + '" stroke="' + c[1] + '" stroke-width="1.5"' + (f.dash ? ' stroke-dasharray="6 6"' : '') + '/>' + text(f.mid ? x + w / 2 : x + 16, y + h / 2 + 8.2, s, f.mid ? { a: 'middle', s: f.s } : { s: f.s }), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); }, cut: function (x, y, o) { return part(k.cross(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); }
  };
  t.MIA = { top: '#6F87B0', topD: '#57709A', hair: '#5A3A28', cut: 'bob', wears: 'jumper', pants: '#46506A', pantsD: '#384158' };
  // a numbered paper form from above. no: its number; c: the colour of the number
  t.form = function (x, y, w, no, op, c, title) { var h = w * .62; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="10"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="#fff" stroke="#8793AC" stroke-width="1.3"/><path d="M' + (x + 16) + ',' + (y + h * .56) + ' h' + (w - 32) + ' M' + (x + 16) + ',' + (y + h * .7) + ' h' + (w - 32) + ' M' + (x + 16) + ',' + (y + h * .84) + ' h' + (w - 70) + '" stroke="#D5DAE4" stroke-width="3" stroke-linecap="round"/>' + k.text(x + 16, y + 34, title || 'Pay rent', B) + k.text(x + w - 16, y + 34, 'No. ' + no, { a: 'end', s: 'font-weight:650;fill:' + (c || '#2C4273') }), KP(op)); };
  // a card with only a title comes in with its first line. m: { step: [the titles] }
  t.lazy = function (m) {
    var S = k.S;
    Object.keys(S).forEach(function (n) {
      var f = S[n];
      S[n] = function () {
        var r = f(), C = r.s.split('<g class="part ').map(function (c, i) { return i ? '<g class="part ' + c : c; }), at = function (c, a) { return +(c.match('data-' + a + '="([-\\d.]+)"') || [0, 0])[1]; };
        C.map(function (c, i) { return /class="sheet"/.test(c) && /class="hl"/.test(c) && !/<text/.test(c) && at(c, 'off') > 98 ? i : ''; }).filter(String).concat(m[n] || []).forEach(function (name) {
          var i = typeof name === 'number' ? name : C.findIndex(function (c) { return c.indexOf('>' + name) >= 0 && /class="hl"/.test(c); }), top = typeof name === 'number' ? 14 : 62, g = i < 0 ? null : C[i].match(/<rect class="hl" x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)"/), best = null;
          if (!g) throw new Error('lazy: no card ' + name);
          C.forEach(function (c, j) {
            if (j === i || c.indexOf('<g class="part ') !== 0 || at(c, 'off') < 99) return;
            var R = /(?:<(?:text|tspan)[^>]*? x="([-\d.]+)" y="([-\d.]+)")|(?:<rect(?! class="hl")[^>]*? x="([-\d.]+)" y="([-\d.]+)")|(?:cx="([-\d.]+)" cy="([-\d.]+)")|(?:d="M([-\d.]+)[, ]([-\d.]+))|(?:translate\(([-\d.]+)[ ,]([-\d.]+)\))/g, q, ok = false;
            while ((q = R.exec(c))) { var v = q.slice(1).filter(function (z) { return z !== undefined; }).map(Number); if (v[0] > +g[1] + 4 && v[0] < +g[1] + +g[3] - 8 && v[1] > +g[2] + top && v[1] < +g[2] + +g[4] - 4) { ok = true; break; } }
            if (ok && (!best || at(c, 'on') < best[0] || at(c, 'on') === best[0] && at(c, 'wait') < best[1])) best = [at(c, 'on'), at(c, 'wait')];
          });
          if (!best && top > 14) throw new Error('lazy: nothing in ' + name);
          if (!best || best[0] < at(C[i], 'on')) return;
          C[i] = C[i].replace(/data-on="[-\d.]+"/, 'data-on="' + best[0] + '"').replace(/data-wait="[-\d.]+"/, 'data-wait="' + Math.max(0, best[1] - 500) + '"');
        });
        r.s = C.join(''); return r;
      };
    });
  };
  k.w = t;
  (function () { var part = k.part, text = k.text, label = k.label, arrow = k.arrow, NAVY = k.NAVY, GREEN = k.GREEN, KP = k.work.KP, bold = 'font-weight:650', B = { s: bold };
  k.duo = function (x, y, w, a, b, o, c, f, o2) {
    [a, b].forEach(function (q, i) { if (k.tw(q) + (i ? 42 : 48) > w) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, { s: 'font-weight:650' }), KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
  };
  k.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); };
  // 3D diagrams. things = [[id, [stage, ...]], ...], a stage = [sentence, pose, way, at ms, length ms, from]. A pose of 0: not there. Ways: drop, slide, fall, go, hop, cut (gone at once), in (there at once)
  k.d3 = function (beats, things, more) {
    var v = k.studio, go = {}, NO = { x: 0, y: 0, o: 0 }, n, copy = function (p, m) { return Object.assign({}, p, m); };
    var pose = function (st, n, same) { var p = 0; st.forEach(function (q, i) { if (q[0] < n || q[0] === n && (same === undefined || i < same)) p = q[1]; }); return p; };
    var way = function (q, p) {
      var P = q[1], at = Math.max(0, q[3] || 0), ms = q[4] || 640, a = q[5] || p || P, hid = copy(a, { s: .001 }), up;   // a thing comes by size: opacity makes it flat
      if (q[2] === 'drop') { up = copy(P, { y: P.y - (q[6] || 90) * .35, z: (P.z || 0) + 150 }); return [[0, copy(up, { s: .001 })], [at, copy(up, { s: .001 }), v.OUT], [at + 140, up, v.IN], [at + ms, P]]; }
      if (q[2] === 'slide') return [[0, copy(P, { s: .001 })], [at, copy(P, { s: .001 }), v.OUT], [at + ms, P]];
      if (q[2] === 'hop') return [[0, P], [at, P, v.IO], [at + 260, copy(P, { y: P.y - 12, z: (P.z || 0) + 46 }), v.IO], [at + 800, P]];
      if (q[2] === 'in') return [[0, hid], [at, hid], [at + 60, P]];
      var w = q[2] === 'fall' ? v.fall(a, P, at, ms) : [[0, a], [at, a, v.IO], [at + ms, P]];
      return p ? w : [[0, hid], [Math.max(1, at - 200), hid], [Math.max(2, at - 20), a]].concat(w.slice(1));
    };
    for (n = 0; n <= beats; n++) go[n] = (function (n) { return function (mv) {
      things.forEach(function (q) {
        v.move(q[0], false, [[0, pose(q[1], n) || NO]]);
        if (mv) q[1].forEach(function (z, i) { if (z[0] !== n || !z[2]) return; var p = pose(q[1], n, i);
          if (z[2] === 'cut') { if (!q[1].some(function (y, j) { return j < i && y[0] === n; })) v.move(q[0], false, [[0, p]]); k.el(q[0]).animate([{ visibility: 'hidden' }, { visibility: 'hidden' }], { duration: 1, delay: z[3] * k.RATE, fill: 'forwards' }); }
          else v.move(q[0], true, way(z, p)); });
      });
      if (more && more[n]) more[n](mv);
    }; })(n);
    return go;
  };
  k.cam3 = [2600, '40% 30%'];
  // the known sign of each part of the platform: k.sig(name, size) = sign and name in one line, k.sig(name, size, 1) = the sign above the name. One part has the same sign in all steps
  k.SIGN = { Question: 'question', Call: 'llm', Reply: 'answer', Request: 'request', Router: 'router', 'Fixed flow': 'pipeline', Agent: 'agent', Worker: 'worker', 'Worker 1': 'worker', 'New worker': 'worker', Gateway: 'guardrail', Payments: 'cost', History: 'log', 'History of the run': 'log', Key: 'key', Keys: 'key', Data: 'database', Backups: 'backup', Tools: 'tool' };
  k.sig = function (t, z, up) { return up ? '<span style="display:inline-flex;flex-direction:column;align-items:center;gap:3px;line-height:1.1"><svg width="' + z + '" height="' + z + '" viewBox="-12 -12 24 24" style="overflow:visible;flex:none">' + k.known(k.SIGN[t], 0, 0, 24) + '</svg>' + t + '</span>' : k.signed(k.SIGN[t], t, z); };
  // the design as blocks, for steps 5 and 16. o: the first beat and the word of each block
  k.map14 = function (n, G, o) {
    var v = k.studio, c = function (x, y, z, m) { return Object.assign(v.on(G, { x: x, y: y, z: z || 0 }), m); }, N = { ask: ['Request', 150, 'sand', -470, 0], rout: ['Router', 140, 'sky', -300, 0], flow: ['Fixed flow', 170, 'mint', -118, -62], agent: ['Agent', 170, 'violet', -118, 62], work: ['Worker', 150, 'blue', 76, 0], gate: ['Gateway', 150, 'violet', 258, 0], pay: ['Payments', 160, 'slate', 442, 0], hist: ['History', 190, 'mint', 82, 148] };
    return { c: c, N: N, html: Object.keys(N).map(function (q) { return v.solid(n + q, k.sig(N[q][0], q === 'hist' ? 30 : 32, q !== 'hist'), N[q][1], q === 'hist' ? 60 : 88, N[q][2], { d: 76, r: 14, fs: 27 }); }).join(''), th: Object.keys(N).map(function (q) { var P = c(N[q][3], N[q][4]); return [n + q, [o[q] ? [o[q][0], P, 'drop', k.when(o[q][0], o[q][1]) - 150] : [0, P]]]; }) };
  };
  })();
})();
