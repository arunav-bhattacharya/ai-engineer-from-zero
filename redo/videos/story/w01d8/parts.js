/* The parts that several steps of this video share: a card with two lines, numbers, a table, the three questions, two columns, squares for runs, and the service desk of steps 3 and 4. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, w = k.work, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = { s: w.bold }, GREY = { c: 'k' };
  var need = function (t, W, b) { if ((b ? k.tw2(t, 24, 650) : k.tw(t)) > W) throw new Error('too narrow: ' + t); };
  var g = Object.assign({}, w, {
    B: B, GREY: GREY, LOC: ['#E3EFE3', '#7FA487'], SKY: ['#DCE5F4', '#8DA3C4'], PLUM: ['#E9E2F1', '#A08FB5'], SAND: ['#F1F3F7', '#AEB8CB'], ROSE: ['#F6E9E3', '#C79C8C'],
    num: function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); },
    mid: function (x, y, t, o, f) { return part(text(x, y, t, Object.assign({ a: 'middle' }, f)), KP(o)); },
    // two lines: a name and what it means. o2: the time of the second line
    duo: function (x, y, W, a, b, o, c, f, o2) { need(a, W - 42, 1); need(b, W - 42); return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, f || GREY), KP(o2 || Object.assign({}, o, { now: [] }))); },
    // a table. C: x of the columns, heads: [text, options], rows: [[text, options, look, width of the highlight], ...]
    grid: function (X, Y, W, HD, H, C, heads, rows, o0) {
      var s = part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + rows.length * H + 4) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>', KP(o0 || { on: 0 }));
      heads.forEach(function (h, i) { if (h) s += w.txt(C[i], Y + HD / 2 + 9, h[0], h[1], B); });
      rows.forEach(function (r, j) { var y = Y + HD + 2 + j * H + H / 2; if (j) s += part('<path d="M' + (X + 24) + ',' + (y - H / 2) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP(o0 || { on: 0 }));
        r.forEach(function (c, i) { if (!c) return; if (typeof c === 'function') { s += c(y); return; } var cw = c[3] || (C[i + 1] || X + W) - C[i] - 8; need(c[0], cw - 14, c[2] === B); s += part('<rect class="hl" x="' + (C[i] - 12) + '" y="' + (y - 25) + '" width="' + cw + '" height="50" rx="8"/>' + text(C[i], y + 8, c[0], c[2] || {}), KP(c[1])); }); });
      return s;
    },
    // three questions from top to bottom, the choice for each at the right, and a last box. P: [question, small line, answer, choice, why, beat of the question, beat of the answer, word of the small line, word of the answer, word of the why, main]
    ask3: function (P, last, first) {
      var s = '', X = 146, W = 500, RX = 772, RW = 412, Y = [108, 238, 368, 498];
      P.forEach(function (r, i) {
        var y = Y[i], f = { on: r[5], now: [r[5]], wait: 0 }, q = { on: r[6], now: [r[6]], wait: r[8] }, c = r[10] ? NAVY : GREEN;
        s += g.num(112, y + 47, i + 1, { on: P.n0 || 0, now: [r[5]] }) + g.duo(X, y, W, r[0], r[1], f, '#8DA3C4', 0, { on: r[5], wait: r[7] });
        s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], q, c) + g.mid((X + W + RX) / 2, y + 34, r[2], Object.assign({}, q, { now: [] }), B) + g.duo(RX, y, RW, r[3], r[4], q, r[10] ? NAVY : '#7FA487', {}, { on: r[6], wait: r[9] });
        if (r[11]) { var z = { on: r[11], now: [], wait: 0 }; s += w.ar('M' + (X + 60) + ',' + (y + 100) + ' V' + (Y[i + 1] - 18), [X + 60, Y[i + 1] - 6], z, '#8793AC', { a: 90 }) + w.txt(X + 80, y + 122, r[2] === 'Yes' ? 'No' : 'Yes', z, GREY); }
      });
      if (last) s += g.duo(last[5] || X, Y[3], last[6] || W, last[0], last[1], { on: last[2], now: [last[2]], wait: last[3] }, '#C07F6E', 0, { on: last[2], wait: last[4] });
      return s;
    },
    // two columns: do and do not. A rule: [text, reason, beat, word, word of the reason]
    dos: function (A, Z) {
      var s = '', W = 532, Y = 110, HD = 56, H = 112;
      [['Do', '#E3EFE3', A, 96], ['Do not', '#F6E9E3', Z, 652]].forEach(function (c, j) {
        var x = c[3]; s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + c[2].length * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H; need(r[0], W - 76, 1); need(r[1], W - 76);
          if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
          s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, GREY); }); });
      return s;
    },
    // one run as a square: x (invented or wrong), v (right), - (no answer), ? (asks), o (no amount invented)
    sq: function (x, y, c) { var m = x + 21, R = '#C07F6E'; return '<rect x="' + x + '" y="' + (y - 21) + '" width="42" height="42" rx="7" fill="' + ({ x: '#F6E9E4', v: '#EAF1E8' }[c] || '#F6F8FC') + '" stroke="' + ({ x: R, v: GREEN }[c] || '#B9C1D0') + '" stroke-width="1.6"/>' + (c === 'x' ? '<path d="M' + (m - 8) + ',' + (y - 8) + ' l16,16 m0,-16 l-16,16" stroke="' + R + '" stroke-width="3" stroke-linecap="round"/>' : c === 'v' ? k.tick(m, y) : c === '-' ? '<path d="M' + (m - 8) + ',' + y + ' h16" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>' : c === '?' ? text(m, y + 8.4, '?', { a: 'middle', s: w.bold }) : '<circle cx="' + m + '" cy="' + y + '" r="4" fill="#8793AC"/>'); },
    // a row of runs: 'xxxvvv'; at: { x: [beat, word], ... } the time of each kind
    runs: function (x, y, L, per, at) { var n = {}; return L.split('').map(function (c, i) { n[c] = (n[c] || 0) + 1; var a = at[c]; return part(g.sq(x + (i % per) * 49, y + Math.floor(i / per) * 49, c), KP({ on: a[0], wait: k.when(a[0], a[1], 0) + n[c] * 70 })); }).join(''); },
    // ---- the service desk (steps 3 and 4)
    COL: { who: 'Nina', top: '#7FAFA6', topD: '#64938A', hair: '#2F2624', cut: 'pony', skin: '#C99B7C', skinD: '#B08566', wears: 'blazer', pants: '#4F5668', pantsD: '#3E4556' },
    BOSS: { who: 'Leo', top: '#5F6B86', topD: '#4B566F', hair: '#9A948F', cut: 'short', wears: 'blazer', tie: 1, pants: '#3F4B66', pantsD: '#323D56' },
    MAN: { top: '#B98D5E', topD: '#9A7248', hair: '#3A2C26', cut: 'crop', skin: '#A97C5F', skinD: '#946A50', wears: 'hoodie', pants: '#5B6478', pantsD: '#4A5265' },
    R: { x: 388, y: 372, f: 1.2 },
    office: function (now) { var R = g.R, p = w.at(R, 20, 6); return part(k.under(R.x, R.y, 134, 78, R.f) + draw('LawFirm', R.x, R.y, R.f, {}), KP({ on: 0 })) + part(k.halo(p[0] + 10, p[1] - 30, 90, 70) + draw('PhoneDesk', p[0], p[1], R.f * 1.25, { who: g.COL, file: 0 }), KP({ on: 0, now: now || [] })); },
    desk: function (du, dv) { return w.at(g.R, 20 + du * 1.25, 6 + dv * 1.25, 27.6 * 1.25); },
    man: function (u, v, c, o, f) { var G = g.R, p = w.at(G, u, v); return k.solid(draw('Figure', p[0], p[1], G.f, Object.assign({}, c, f)), o, k.halo(p[0], p[1], 30 * G.f, 14 * G.f)); }
  });
  k.g = g;
  // what twenty real runs of qwen3.5:4b gave (.work/story/w01d8/facts)
  var C = k.tokd, t = g; k.w8 = {
    one: function (x, y) { return part(k.msg(x, y - 24, ['I need to know which company', 'or service you are asking about.'], { fill: '#F6E9E3' }).s, KP({ on: 5, now: ['5@company'], wait: '@six' })) + t.txt(x, y + 100, 'Names the late fee', { on: 5, wait: '@names' }) + t.txt(x + 640, y + 100, '0 of 20', { on: 5, now: ['5@fee'], wait: '@names' }, { a: 'end', s: 'font-weight:650;fill:#8E4636' }) + t.txt(x, y + 144, 'Asks which company', { on: 5, wait: '@six' }) + t.txt(x + 640, y + 144, '6 of 20', { on: 5, wait: '@six' }, { a: 'end', s: 'font-weight:650;fill:#8E4636' }) + t.txt(x, y + 184, 'Nobody told the model', { on: 6, wait: '@nobody' }, B); },
    two: function (x, y) { return t.runs(x, y, 'vvvvvvvvvvvvvvvvvvvv', 10, { v: [5, '@twenty'] }) + t.txt(x + 510, y + 14, '20 of 20', { on: 5, wait: '@twenty' }, t.G) + t.txt(x + 510, y + 50, 'say $25', { on: 5, wait: '@fee' }, B); },
    three: function (x, y) { return t.runs(x, y, 'vvvvvvvvvvvvvvvvvxvv', 10, { v: [5, '@nineteen'], x: [5, '@one'] }) + [['Say $25', '19 of 20', 5, '@nineteen', t.G], ['Says $35', '1 of 20', 5, '@one', t.BAD], ['Say: two fees', '0 of 20', 6, '@no', t.BAD]].map(function (q, i) { return t.row(x - 24, y + 130 + i * 52, 544, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[4]); }).join(''); },
    json: function (x, y) {
      var W = 744, s = t.ide(x, y, W, 238, 'One of 20 replies', { on: 4, now: ['4@json'], wait: 0 }), f = 0;
      [['<tspan style="fill:#E08B7B">```json</tspan>', '6@marks', '@json'], ['{ ' + C.p('"label"') + ': ' + C.s('"Billing Dispute"') + ',', '5@label', '@json+150'], ['  ' + C.p('"bill_id"') + ': ' + C.s('"B-1042"') + ',', 0, '@json+300'], ['  ' + C.p('"amount"') + ': ' + C.n('25.00') + ' }', 0, '@json+450'], ['<tspan style="fill:#E08B7B">```</tspan>', '6@marks', '@json+600']].forEach(function (l, i) { s += t.src(x + 12, y + 74 + i * 35, W - 24, 0, l[0], { on: 4, now: l[1] ? [l[1]] : [], wait: l[2] }); });
      s += part(text(x, y + 280, 'The label in 20 replies: five forms', B), KP({ on: 5, now: ['5@five'], wait: '@label' }));
      [[320, ['Billing Dispute', 'billing dispute', 'billing_dispute']], [372, ['Dispute', 'Billing Inquiry']]].forEach(function (r) { k.words(x, y + r[0], r[1], { gap: 12, pad: 22 }).forEach(function (q) { s += part(q.s, { on: 5, wait: k.when(5, '@five', 0) + f++ * 200 }); }); });
      return s + t.txt(x + 420, y + 380, 'The code stops', { on: 6, now: ['6@stops'], wait: '@stops' }, t.BAD) + t.no(x + 398, y + 372, { on: 6, wait: '@stops' });
    },
    schema: ['$ uv run python contract.py', '{"label": "refund", "bill_id": "B-1042", …}', '{"label": "refund", "bill_id": "B-1042", …}', '10 of 10: the same fields and label']
  };
})();
