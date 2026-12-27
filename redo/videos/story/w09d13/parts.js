/* The helpers of this video: parts of a place, flat cards, message chips, a cell row, a gate. No new object. */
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
  // a coffee cup and a phone, for the two switches of Victor; no: 1 = crossed out
  t.cup = function (x, y, f, op) { return part('<ellipse class="halo" cx="' + x + '" cy="' + (y + 4 * f) + '" rx="' + 32 * f + '" ry="' + 18 * f + '"/><g transform="translate(' + x + ' ' + y + ') scale(' + f + ')"><ellipse cx="1" cy="11" rx="20" ry="8" fill="#fff" stroke="#8793AC" stroke-width="1"/><path d="M10,-6 q12,-1 10,7 q-2,6 -12,6" fill="none" stroke="#C3CAD8" stroke-width="3.4"/><path d="M-12,-10 V4 Q-11,11 0,11 Q11,11 12,4 V-10 Z" fill="#F1EEE8" stroke="#8793AC" stroke-width="1" stroke-linejoin="round"/><ellipse cx="0" cy="-10" rx="12" ry="5" fill="#fff" stroke="#8793AC" stroke-width="1"/><ellipse cx="0" cy="-9.4" rx="9.4" ry="3.6" fill="#8A6F55"/></g>', KP(op)); };
  t.fone = function (x, y, f, op) { return part('<ellipse class="halo" cx="' + x + '" cy="' + y + '" rx="' + 28 * f + '" ry="' + 26 * f + '"/><g transform="translate(' + x + ' ' + y + ') scale(' + f + ')"><rect x="-10" y="-18" width="20" height="36" rx="4" fill="#3A4866" stroke="#2A3650" stroke-width="1"/><rect x="-8" y="-14.6" width="16" height="28" rx="1.6" fill="#DCE5F4"/><path d="M-4,-8 h8 M-4,-3 h8 M-4,2 h5" stroke="#8DA3C4" stroke-width="1.8" stroke-linecap="round"/></g>', KP(op)); };
  // the bed of an adult, its head at the left. o.who: he sits up in it, awake, with the blanket over his legs; o.sleep: he lies under the blanket, and only his hair is on the pillow
  P.K.BigBed = function (x, y, o) {
    var b = P.box, OAK = P.OAK, c = P.T.plum, W = { t: '#FFFFFF', l: '#F1EEE8', r: '#DDD8CF' }, BL = { t: c.t, l: c.m, r: c.d }, s = P.shadow(x, y, -50, 50, -21, 21), h = Q(x, y, -29, 1, 21), id = P.newId(), top = o.sleep ? 27 : 25;
    s += b(x, y, -52, -48, -21, 21, 0, 46, OAK) + b(x, y, -48, 48, -20, 20, 5, 14, OAK) + b(x, y, -48, 48, -20, 20, 14, 21, W) + (o.sleep ? b(x, y, -46, -24, -13, 14, 21, 26, W, { R: 4 }) : b(x, y, -47, -39, -13, 14, 21, 38, W));
    if (o.who) s += '<defs><clipPath id="' + id + '"><rect x="' + (h[0] - 60) + '" y="' + (h[1] - 90) + '" width="120" height="94"/></clipPath></defs><g clip-path="url(#' + id + ')">' + P.K.Figure(h[0], h[1] + 43, o.who) + '</g>';
    if (o.sleep) { var q = Q(x, y, -32, 0, 27); s += '<g transform="translate(' + q[0] + ' ' + q[1] + ') scale(1.05)"><path d="M-10,2 C-12,-3 -10,-8 -6,-9 C-4,-13 2,-13.500 5,-10.500 C10,-10 12.500,-5 11,-1 C13,3 10,7.500 6,7.500 C2,10 -4,9 -6,6.500 C-9,6.500 -10.600,4.500 -10,2 Z" fill="#2B2523" stroke="#1B1716" stroke-width=".8" stroke-linejoin="round"/><path d="M-6,-4 q2,-3.600 5,-2.400 M1,-7 q4,-1.400 5.600,1.600 M-5,2.600 q2.400,2.600 5,1 M3,1.600 q3.400,1 5,-1.600" fill="none" stroke="#5A4C46" stroke-width="1" stroke-linecap="round"/></g>'; }
    var e = o.who ? -27 : -21; s += b(x, y, e, 49, -21.5, 21.5, 11, top, BL, { R: 3 }) + P.face([Q(x, y, e, -21, top + .2), Q(x, y, e + 9, -21, top + .2), Q(x, y, e + 9, 21, top + .2), Q(x, y, e, 21, top + .2)], '#FFFFFF', { o: .45 });
    if (o.sleep) s += b(x, y, -10, 40, -8, 9, top, top + 5, BL, { R: 8 });
    return s + b(x, y, 49, 52, -21, 21, 0, 30, OAK);
  };
  // the lamp of the bedroom is off: its light and its shade, grey, over the lamp that the room has. R: the room
  t.lampOff = function (R, o) { var p = at(R, -78, -32, 24); return part('<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + R.f + ')"><ellipse cx="0" cy="-14" rx="26" ry="20" fill="#7F88A6" fill-opacity=".42" filter="url(#soft)"/><path d="M-5,-24 h10 l4.400,14 q-9.400,3.600 -18.800,0 Z" fill="#A9AFC0" stroke="#24304A" stroke-opacity=".5" stroke-width=".9"/></g>', KP(o)); };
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
})();
