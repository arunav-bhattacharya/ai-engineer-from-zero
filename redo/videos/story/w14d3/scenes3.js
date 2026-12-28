/* Steps 12 and 13: why a long run costs so much, calculated step by step, and the limit in code.
   Violet = the start text, teal = the result of one step. A blue bar is all the text that one step reads */
(function () {
  var k = KIT, S = k.S, t = k.w, w4 = k.work, v = k.studio, L = k.when, n = k.nums, N = n.C, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = w4.B, KP = w4.KP, bold = 'font-weight:650', PLUM = '#84749B';
  var on = function (a, b, c, d) { var o = { on: a, now: c || [], wait: b === undefined ? 0 : b }; if (d) o.off = d; return o; };
  var ask = function (x, y, W, H, o) { return part('<rect class="own" x="' + x + '" y="' + (y - H / 2) + '" width="' + W + '" height="' + H + '" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + W / 2, y + 8.2, '?', { a: 'middle', s: bold }), KP(o)); };

  S[12] = function () {
    var s = '', X = 96, OFF = 7, y = function (r) { return 208 + r * 80; }, x0 = 236, WS = 190, WR = 158, W1 = [[2, '@each'], [2, L(2, '@step', 0) + 500], [2, L(2, '@step', 0) + 1000]], VAL = [['3,000', 4, '@three#2'], ['5,500', 5, '@five#2'], ['8,000', 6, '@eight']];
    // part 1: what the first three steps read
    s += part('<rect class="sheet" x="' + X + '" y="104" width="800" height="306" rx="12"/><path class="rule" d="M' + (X + 20) + ',156 H' + (X + 780) + '"/>' + text(X + 24, 138, 'Step', B) + text(x0, 138, 'The model reads', B) + text(833, 138, 'Tokens', { a: 'middle', s: bold }), KP(on(1, 0, [], OFF)));
    s += [0, 1, 2].map(function (r) {
      var h = part(text(X + 34, y(r) + 8.2, r + 1, B), KP(on(1, r * 160, [], OFF))) + ask(778, y(r), 110, 46, { on: 1, wait: r * 160, off: VAL[r][1] + VAL[r][2] }), box = function (x, W, c, a, b, o, o2) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y(r) - 38) + '" width="' + (W + 6) + '" height="76" rx="13"/><rect x="' + x + '" y="' + (y(r) - 33) + '" width="' + (W - 4) + '" height="66" rx="10" fill="' + c + '"/>' + text(x + W / 2 - 2, y(r) - 5, a, { a: 'middle', s: bold + ';fill:#fff' }), KP(o)) + part(text(x + W / 2 - 2, y(r) + 23, b, { a: 'middle', s: 'fill:#fff' }), KP(o2)); };
      h += box(x0, WS, N.violet, 'Start text', '3,000', on(W1[r][0], W1[r][1], ['2@full'].concat(r ? [] : ['4@start']), OFF), on(4, L(4, '@three', 0) + r * 120, [], OFF));
      for (var j = 0; j < r; j++) h += box(x0 + WS + j * WR, WR, N.teal, 'Result ' + (j + 1), '2,500', on(2, typeof W1[r][1] === 'string' ? W1[r][1] : W1[r][1] + 200 + j * 200, ['2@full'].concat(j === 0 ? ['6@result'] : [], r === 1 ? ['5@adds'] : []), OFF), on(5, L(5, '@two', 0) + (r + j) * 100, [], OFF));
      return h + part(n.chip(778, y(r), 110, VAL[r][0], N.blue, 46), KP(on(VAL[r][1], VAL[r][2], [VAL[r][1] + VAL[r][2]], OFF)));
    }).join('');
    s += w4.ar('M908,224 H962', [974, 224], on(2, '@model', [], OFF)) + k.llm(1060, 212, 1.1, 0, on(1, 0, ['2@model', '3@model'], OFF)) + w4.txt(1184, 368, 'It keeps nothing', on(3, '@keeps', [], OFF), { a: 'end', s: bold }) + w4.txt(1184, 400, 'between two calls', on(3, '@between', [], OFF), { a: 'end', c: 'k' });
    s += w4.ltag('What if the run never stops?', X, 470, on(1, '@never', ['1@never'], 5)) + w4.ltag('Each step costs more than the one before', X, 530, on(2, '@costs', ['2@costs'], 5));
    s += part(text(X, 478, 'Step 2', B), KP(on(5, '@step#2', [], OFF))) + n.eq(236, 470, [{ v: '3,000', c: N.violet, w: 104, o: on(5, '@step#2', [], OFF) }, '+', { v: '2,500', c: N.teal, w: 104, o: on(5, L(5, '@step#2', 0) + 300, [], OFF) }, '=', { v: '5,500', big: 1, w: 116, o: on(5, '@five#2', ['5@five#2'], OFF) }]);
    s += part(text(X, 548, 'Step 3', B), KP(on(6, '@step', [], OFF))) + n.eq(236, 540, [{ v: '5,500', c: N.blue, w: 104, o: on(6, '@step', [], OFF) }, '+', { v: '2,500', c: N.teal, w: 104, o: on(6, '@reads', [], OFF) }, '=', { v: '8,000', big: 1, w: 116, o: on(6, '@eight', ['6@eight'], OFF) }]);
    s += w4.ltag('Result 1 goes in again each time', X, 612, on(6, '@goes', ['6@again'], OFF));
    // part 2: the text of ten steps and of forty steps
    var CX = 122, BY = 396, bw = 15, bar = function (i) { return 2 * (3 + 2.5 * i); }, T = n.table({ x: 728, y: 104, w: 456, rows: ['10 steps', '40 steps'], rh: 66, cols: [{ t: 'Run', x: 24 }, { t: 'All tokens', x: 158, w: 142, c: N.blue }, { t: 'Cost', x: 332, w: 98, c: N.grey }] });
    s += part('<rect class="sheet" x="' + X + '" y="104" width="612" height="342" rx="12"/>' + text(CX, 140, 'Tokens that each step reads', B) + '<path d="M' + CX + ',' + (BY + 2) + ' h562" stroke="#9FB0CC" stroke-width="2"/>' + text(CX + 4, BY + 32, '1', { a: 'middle', c: 'k' }) + text(CX + 9.5 * 14 + 4, BY + 32, '10', { a: 'middle', c: 'k' }) + text(CX + 39.5 * 14, BY + 32, '40', { a: 'middle', c: 'k' }) + text(CX + 24.5 * 14, BY + 32, 'Step', { a: 'middle', c: 'k' }), KP(on(7)));
    for (var i = 0; i < 40; i++) { var H = bar(i), a = i < 10 ? [7, L(7, '@first', 0) + i * 60] : i < 39 ? [9, L(9, '@all', 0) + (i - 10) * 25] : [9, '@forty']; s += part('<rect x="' + (CX + i * 14 + 1) + '" y="' + (BY - H).toFixed(1) + '" width="11" height="' + H.toFixed(1) + '" rx="3" fill="' + (i < 10 ? N.blue : i < 39 ? '#7FA3DE' : N.navy) + '"/>', KP(on(a[0], a[1]))); }
    s += part('<rect class="hl" x="548" y="150" width="108" height="42" rx="9"/>' + text(650, 179, '100,500', { a: 'end', s: bold }), KP(on(9, '@hundred', ['9@hundred'])));
    s += T.sheet(on(7)) + T.heads(on(7)) + T.names(function (r) { return r ? on(8, '@four') : on(7); }, [['7@add'], ['8@take']]);
    s += T.ask(0, 1, on(7, 0, [], '7@hundred')) + T.chip(0, 1, '142,500', on(7, '@hundred')) + T.ask(0, 2, on(7, 0, [], '7@thirty')) + T.chip(0, 2, '$0.30', on(7, '@thirty')) + T.ask(1, 1, on(8, '@four', [], '9@two')) + T.chip(1, 1, '2,070,000', on(9, '@two')) + T.ask(1, 2, on(8, '@four', [], '11@four')) + T.chip(1, 2, '$4.22', on(11, '@four'));
    s += w4.txt(1184, 498, '$2 for 1 million tokens', on(7, '@dollars', ['7@dollars']), { a: 'end', s: 'font-weight:650' });
    s += k.duo(728, 334, 456, 'Four times as many steps', 'Four times the cost?', on(8, '@four', ['8@cost']), NAVY, 0, on(8, '@four#2'));
    s += part(text(X, 498, '10 steps', B), KP(on(7, '@add'))) + n.eq(226, 490, [{ v: '3,000', c: N.blue, w: 98, o: on(7, '@first') }, '+', { v: '5,500', c: N.blue, w: 98, o: on(7, '@ten') }, '+', { v: '8,000', c: N.blue, w: 98, o: on(7, '@steps') }, '+', { v: '…', w: 60, o: on(7, '@read') }, '=', { v: '142,500', big: 1, w: 140, o: on(7, '@hundred', ['7@hundred']) }]);
    s += part(text(X, 570, 'Compare', B), KP(on(10, '@that'))) + n.eq(226, 562, [{ v: '2,070,000', c: N.blue, w: 150, o: on(10, '@more') }, '÷', { v: '142,500', c: N.blue, w: 124, o: on(10, '@than') }, '=', { v: '14.5', big: 1, w: 100, o: on(10, '@fourteen', ['10@fourteen']) }]) + w4.txt(714, 570, 'times the text, for 4 times the steps', on(10, '@times'));
    s += w4.note(1184, 634, 'Our calculation with example prices and example tokens', on(4), 'end');
    return { s: s };
  };

  S[13] = function () {
    k.dir = 'platform'; var s = '', G = { x: 640, y: 270, rx: -9, ry: 0 }, i, c = function (x, y) { return v.on(G, { x: x, y: y, z: 0 }); }, html = v.solid('s3f', '', 1040, 16, 'slate', { d: 80, r: 8 }) + v.solid('s3w', '', 26, 236, 'mint', { d: 110, r: 10 }), th = [['s3f', [[0, c(0, 128)]]], ['s3w', [[2, c(-500 + 13 * 25 - 12.5, 2), 'drop', L(2, '@limit'), 640]]]];
    for (i = 0; i < 40; i++) { var H = 14 + i * 5; html += v.solid('s3b' + i, '', 20, H, 'sky', { d: 40, r: 6 }); th.push(['s3b' + i, [[0, c(-500 + i * 25, 118 - H / 2)]].concat(i > 12 ? [[2, 0, 'cut', L(2, '@stops') + (i - 13) * 24]] : [])]); }
    s += v.scene(html, { on: 0 }, 's3z', k.cam3) + part(k.label(0, 126, '40 steps: $4.22', null, { left: 96 }), on(0)) + part(k.label(0, 126, 'Limit: $0.50', null, { left: 500 }), on(2, '@fifty', ['2@limit']));
    s += w4.txt(500, 300, 'Steps 14 to 40 do not run', on(2, L(2, '@stops', 0) + 850), B);
    s += w4.term(96, 418, 1088, 114, 'Terminal', on(1, 0)) + w4.typ('ty13', 108, 482, 1064, '$ uv run python agent_budget.py', on(1, 0), L(1, '@limit', 0), 45) + w4.cmd(108, 515, 1064, 'A 40-step run with a $0.50 cap stops after step 13, having spent $0.49.', on(2, '@after', ['2@thirteen']));
    s += k.duo(96, 546, 344, 'First check, then call', 'In code, before each call', on(1, '@checks', ['1@checks']), GREEN, 0, on(1, '@before')) + k.duo(468, 546, 344, 'More limits', 'Steps and time', on(3, '@limits', ['3@limits']), NAVY, 0, on(3, '@steps')) + k.duo(840, 546, 344, 'A switch', 'It stops each run at once', on(3, '@switch', ['3@switch']), PLUM, 0, on(3, '@stops'));
    return k.typed({ s: s, go: k.d3(3, th) }, 3);
  };
})();
