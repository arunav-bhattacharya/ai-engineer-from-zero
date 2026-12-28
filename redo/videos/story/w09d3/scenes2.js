/* Steps 9 to 16: the checker, when a team helps, a mistake moves on, the brief, the price, when to use a team, dos and don'ts, the whole picture */
(function () {
  var k = KIT, w4 = k.work, v = k.studio, C = k.tokd, bold = 'font-weight:650', DV = ['chat', 'serve', 'bill'], S = k.S, t = k.h9, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, RED = t.RED, at = t.at, G = t.G, X = 700, W = 484;

  var K = 2.4, BX = X + 226, dist = function (y, n, cm, o, c) { return part('<rect class="hl" x="' + (X - 8) + '" y="' + (y - 28) + '" width="' + (W + 8) + '" height="56" rx="10"/>' + text(X + 4, y + 8.4, n) + t.len(BX, y, cm * K, cm + ' cm', c || '#C9D3E6'), KP(o)); };
  var ar = function (x1, y1, x2, y2, c) { var a = Math.atan2(y2 - y1, x2 - x1); return arrow('M' + x1 + ',' + y1 + ' L' + (x2 - 12 * Math.cos(a)).toFixed(1) + ',' + (y2 - 12 * Math.sin(a)).toFixed(1), [x2, y2], c || NAVY, { a: a * 180 / Math.PI }); };
  // step 9: thirty-six files of three runs in each tray; the wrong ones turn to clay at the test
  S[9] = function () {
    var s = '', T = { rx: -10, ry: -8 }, html = '', th = [], TR = [['q9a', 236, 3, [0, 1, 3, 7, 15, 17, 22, 25, 27, 35], '@twenty'], ['q9b', 530, 5, [13, 28], '@thirty']], cst = L(3, '@right');
    TR.forEach(function (q, r) { var G = Object.assign({ x: 730, y: q[1] }, T), i; html += v.glass(q[0] + 'g', 800, 128, '', { d: 66, r: 22, e: 7 }); th.push([q[0] + 'g', [[r ? 5 : 1, G, 'slide', r ? L(5, '@one') - 200 : L(1, '@file') - 200, 600]]]);
      for (i = 0; i < 36; i++) { var P = v.on(G, { x: -357 + (i % 18) * 42, y: -28 + Math.floor(i / 18) * 56, z: -12 }), bad = q[3].indexOf(i) >= 0, a = (r ? L(5, '@one') : L(1, '@file')) + 200 + i * 22, b = L(q[2], q[4]) + (i % 18) * 40; html += v.solid(q[0] + 'w' + i, '', 34, 46, 'sky', { d: 26, r: 7 }) + v.solid(q[0] + 'x' + i, '', 34, 46, bad ? 'clay' : 'mint', { d: 26, r: 7 }); th.push([q[0] + 'w' + i, [[r ? 5 : 1, P, 'drop', a, 480], [q[2], 0, 'cut', b]]], [q[0] + 'x' + i, [[q[2], P, 'in', b - 40]]]); } });
    s += w4.txt(96, 206, '12 workers', { on: 1, wait: 0 }, B) + w4.txt(96, 238, 'One file each', { on: 1, wait: 0 }, { c: 'k' }) + part(text(96, 290, '26 of 36', { s: 'font-size:30px;font-weight:700' }), KP({ on: 3, now: [], wait: '@twenty' }));
    s += w4.txt(96, 490, 'One agent', { on: 5, wait: '@one' }, B) + w4.txt(96, 522, 'All 12 files', { on: 5, wait: '@one' }, { c: 'k' }) + part(text(96, 574, '34 of 36', { s: 'font-size:30px;font-weight:700' }), KP({ on: 5, wait: '@thirty' }));
    s += part(label(0, 126, 'A worker can make a mistake', null, { left: 96 }), { on: 1, off: '2@checker', now: ['1@mistake'], wait: '@mistake' });
    s += v.scene(html, { on: 0 }, 'q9s', k.cam3) + part(label(0, 126, 'The checker is a test, no model', null, { left: 96, icon: 'test' }), { on: 2, now: ['2@test'], wait: '@checker' }) + w4.note(1184, 134, 'Three real runs of qwen3.5:4b', { on: 3, wait: '@runs' }, 'end');
    s += w4.ide(330, 328, 854, 100, 'a real answer of one worker', { on: 4, now: ['4@more'], wait: '@changed' }) + w4.src(342, 402, 410, ' ', 'def pay_power(...):', { on: 4, now: [], wait: '@changed' }, 'del') + w4.src(762, 402, 410, ' ', 'def pay_transfer(...):', { on: 4, now: ['4@name'], wait: '@name' }, 'add');
    s += part(label(0, 624, 'Measure one agent first', null, { left: 330 }), { on: 7, now: ['7@measure'], wait: '@measure' }) + part(label(0, 624, 'Small files, all in one call', null, { left: 640 }), { on: 6, now: ['6@small'], wait: '@small' });
    return { s: s, go: k.d3(7, th) };
  };
  S[10] = function () {
    var s = '', K = 3.7, x0 = 330, bar = function (y, n, v, tx, o) { return part('<rect class="hl" x="90" y="' + (y - 28) + '" width="1100" height="56" rx="10"/>' + text(x0 - 16, y + 8.4, n, { a: 'end' }) + '<rect class="bar" x="' + x0 + '" y="' + (y - 18) + '" width="' + (v * K).toFixed(1) + '" height="36" rx="6"/>' + text(x0 + v * K + 14, y + 8.4, v + '') + (tx ? text(x0 + v * K + 14 + k.tw(v + '') + 16, y + 8.4, tx, B) : ''), KP(o)); };
    var par = function (x, y) { return [0, 1].map(function (i) { return '<rect x="' + x + '" y="' + (y - 22 + i * 24) + '" width="44" height="20" rx="4" fill="#DDE8D9" stroke="#93AB90" stroke-width="1.4"/>'; }).join(''); }, ch = function (x, y) { return [0, 1, 2].map(function (i) { return '<rect x="' + (x + i * 62) + '" y="' + (y - 10) + '" width="34" height="20" rx="4" fill="#EFE3D0" stroke="#C6AE8A" stroke-width="1.4"/>' + (i ? arrow('M' + (x + i * 62 - 25) + ',' + y + ' H' + (x + i * 62 - 10), [x + i * 62 - 3, y], NAVY, { k: .7, w: 2 }) : ''); }).join(''); };
    s += part('<ellipse class="halo" cx="230" cy="214" rx="74" ry="62"/>' + k.known('agent', 230, 214, 88) + label(230, 306, 'One agent'), { on: 1, off: 3, now: ['1@one'], wait: 0 }) + part('<g transform="translate(760 180) scale(.5)"><ellipse class="halo" cx="0" cy="110" rx="650" ry="250"/></g>' + k.known('agent', 760, 180, 66) + [560, 760, 960].map(function (q) { return ar(760 + (q - 760) * .2, 216, 760 + (q - 760) * .86, 262) + k.known('agent', q, 296, 58); }).join('') + label(0, 180, 'A team', null, { left: 820 }), { on: 1, off: 3, now: ['1@team'], wait: '@team' });
    s += part(text(96, 392, '180 setups', B), KP({ on: 2, off: 3, wait: '@one' })) + part(Array.from({ length: 180 }, function (_, i) { return '<rect x="' + (260 + (i % 36) * 25) + '" y="' + (376 + Math.floor(i / 36) * 25) + '" width="18" height="18" rx="4" fill="#C9D3E6" stroke="#8DA3C4" stroke-width="1"/>'; }).join(''), KP({ on: 2, off: 3, wait: '@one' }));
    s += part(text(96, 134, 'Finance: the parts run at the same time', B) + '<g>' + par(560, 126) + '</g>', KP({ on: 3, wait: '@finance' })) + bar(190, 'One agent', 100, '', { on: 3, wait: '@parts' }) + bar(250, 'Team with a lead', 181, '+81 %', { on: 4, now: ['4@eighty'], wait: '@team' });
    s += part(text(96, 350, 'A plan: each step needs the step before', B) + ch(560, 342), KP({ on: 5, wait: '@plan' })) + bar(406, 'One agent', 100, '', { on: 5, wait: L(5, '@plan', 0) + 300 }) + bar(466, 'Best team', 61, '−39 %', { on: 6, now: ['6@thirty'], wait: '@every' }) + bar(526, 'Worst team', 30, '−70 %', { on: 6, now: ['6@seventy'], wait: L(6, '@every', 0) + 400 });
    s += t.note(96, 606, 'Google Research, January 2026: the results of one agent are set to 100 in each task', { on: 2, wait: '@google' });
    return { s: s };
  };
  S[11] = function () {
    var s = '', K = 42, x0 = 390, y = [392, 454, 516], c = [96, 372, 648, 924], card = function (i, a, b, bad, o) { return part('<rect class="hl" x="' + (c[i] - 6) + '" y="112" width="232" height="104" rx="13"/><rect class="sheet" x="' + c[i] + '" y="118" width="220" height="92" rx="10"/>' + text(c[i] + 20, 154, a) + '<text x="' + (c[i] + 20) + '" y="190" style="font-weight:650;fill:' + (bad ? '#8E4636' : '#1F2A44') + '">' + b + '</text>', KP(o)); };
    var link = function (i, o) { return part(arrow('M' + (c[i] + 226) + ',164 H' + (c[i] + 262), [c[i] + 272, 164], NAVY), KP(Object.assign({ cls: 'draw keep' }, o))); };
    s += card(0, 'The bill', '$48.20', 0, { on: 1, now: ['2@bill'], wait: 0 }) + link(0, { on: 2, wait: '@reads' }) + card(1, 'The worker reads', '$482.00', 1, { on: 2, now: ['2@four'], wait: '@four' }) + link(1, { on: 3, wait: '@adds' }) + card(2, 'The total', 'has $482.00', 1, { on: 3, now: ['3@total'], wait: '@adds' }) + link(2, { on: 3, wait: '@plans' }) + card(3, 'The budget', 'has $482.00', 1, { on: 3, now: ['3@budget'], wait: '@plans' });
    var b = { x: 640, y: 500, f: 1.25 }; s += t.bath({ on: 1, off: 4, wait: 0 }, b) + t.pipe(100, { on: 1, off: 4, wait: '@wrong' }, b) + t.tiles(100, { on: 1, off: 4, wait: '@wrong' }, b) + t.tub({ on: 1, off: 4, wait: 0 }, b) + t.cabinet({ cm: 80, away: 40 }, { on: 1, off: 4, wait: '@wrong' }, b) + part(label(0, 344, 'The wrong pipe', at(b, t.U(100) + 4, t.V, t.Z + 5), { left: 860, from: [860, 344] }), { on: 1, off: 4, now: ['1@pipe'], wait: '@wrong' });
    s += part(label(0, 254, 'One wrong number, three places', null, { left: c[1] }), { on: 3, now: ['3@budget'], wait: '@budget' });
    s += part(text(96, 334, 'How strongly mistakes spread', B), KP({ on: 4, wait: '@study' }));
    s += [['One agent', 1, '1', 4, '@one'], ['Team without a checker', 17.2, '17.2', 5, '@team'], ['A lead agent that checks', 4.4, '4.4', 6, '@lead']].map(function (r, i) { return part('<rect class="hl" x="90" y="' + (y[i] - 28) + '" width="1100" height="56" rx="10"/>' + text(x0 - 16, y[i] + 8.4, r[0], { a: 'end' }) + '<rect class="bar" x="' + x0 + '" y="' + (y[i] - 18) + '" width="' + (r[1] * K).toFixed(1) + '" height="36" rx="6"/>' + text(Math.min(x0 + r[1] * K + 14, 1130), y[i] + 8.4, r[2], B), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })); }).join('');
    s += t.note(96, 582, 'Example bill. The bars: Google Research, “error amplification”, measured in the records of the runs.', { on: 4, wait: '@study' }) + t.note(96, 612, 'They do not count wrong answers.', { on: 4, wait: '@study' });
    return { s: s };
  };
  // step 12: the real brief for one file, with the name of each part
  S[12] = function () {
    var s = '', X1 = 96, R12 = [['Goal', 'Change this code to the new payment library.', 2, '@goal'], ['Shared facts', 'New call: pay.transfer(user_id=user, cents=...).', 3, '@facts'], ['', 'cents is an int. Use round(dollars * 100).', 3, '@cents'], ['Result', 'Reply with the complete file, only the code.', 4, '@form'], ['Limit', 'Change nothing else.', 5, '@limit']];
    s += w4.win(X1, 108, 300, 108, 'Ticket', 'doc', { on: 1, now: ['1@ticket'], wait: 0 }) + w4.txt(X1 + 24, 194, 'For a new teammate', { on: 1, wait: '@teammate' });
    s += w4.ide(X1, 248, 1088, 306, 'the brief for one file (shortened)', { on: 1, now: ['1@brief'], wait: 0 }) + R12.map(function (q, i) { return (q[0] ? w4.src(X1 + 12, 330 + i * 46, 260, i + 1, C.k(q[0] + ':'), { on: q[2], now: [q[2] + q[3]], wait: q[3] }) : w4.src(X1 + 12, 330 + i * 46, 260, i + 1, '', { on: q[2], wait: q[3] })) + w4.src(X1 + 276, 330 + i * 46, 800, '', q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }); }).join('');
    s += part(label(0, 600, 'All workers get the same facts', null, { left: X1 }), { on: 3, now: ['3@share'], wait: '@share' });
    return { s: s };
  };
  // step 13: the example prices to scale, then the measure of Anthropic
  S[13] = function () {
    var s = '', K = 5400, x0 = 330, U = 44;
    s += part(text(96, 134, 'The price of one long text', B), KP({ on: 1, wait: 0 })) + part(text(x0 - 16, 190, 'One agent', { a: 'end' }) + '<rect x="' + x0 + '" y="162" width="' + .0675 * K + '" height="44" rx="8" fill="#8DA3C4"/>' + text(x0 + .0675 * K + 14, 192, '$0.07', B), KP({ on: 2, now: [], wait: '@one' }));
    s += [0, 1, 2, 3, 4].map(function (i) { return part('<rect x="' + (x0 + i * .0225 * K) + '" y="230" width="' + (.0225 * K - 3) + '" height="44" rx="6" fill="#A9B5CD"/>', KP({ on: 3, wait: L(3, '@workers', 0) + i * 140 })); }).join('') + part(text(x0 - 16, 258, 'Five workers + lead', { a: 'end' }), KP({ on: 3, wait: 0 })) + part('<rect x="' + (x0 + .1125 * K) + '" y="230" width="' + .015 * K + '" height="44" rx="6" fill="' + t.CLAY + '"/>', KP({ on: 3, wait: '@lead' })) + part(text(x0 + .1275 * K + 14, 260, '$0.13', B), KP({ on: 3, wait: '@thirteen' }));
    s += part(label(0, 320, '+ brief, + result, for each worker', null, { left: x0 }), { on: 1, now: ['1@worker'], wait: '@brief' });
    s += part(text(96, 392, 'Tokens in the research system of Anthropic', B), KP({ on: 4, wait: 0 })) + [['A chat', 1, 0], ['One agent', 4, 0], ['A team', 15, 1]].map(function (q, i) { var y = 420 + i * 58; return part('<rect class="hl" x="90" y="' + (y - 4) + '" width="1100" height="52" rx="10"/>' + text(x0 - 16, y + 30, q[0], { a: 'end' }) + '<rect x="' + x0 + '" y="' + y + '" width="' + q[1] * U + '" height="44" rx="8" fill="' + (q[2] ? t.CLAY : '#8DA3C4') + '"/>' + text(x0 + q[1] * U + 14, y + 30, 'x ' + q[1], B), KP({ on: 4, now: q[2] ? ['4@fifteen'] : [], wait: q[2] ? '@fifteen' : L(4, '@measured', 0) + i * 250 })); }).join('');
    s += t.note(96, 626, 'Example prices: $3 for one million input tokens, $15 for output', { on: 2, wait: '@prices' }) + part(label(0, 320, 'Better, or faster?', null, { right: 1184 }), { on: 5, now: ['5@better'], wait: '@better' });
    return { s: s };
  };
  S[14] = function () {
    var s = '', X = 146, W = 500, RX = 762, RW = 422, Y = [126, 296, 466];
    s += [['term', 'A coding assistant', '@assistant', 260], ['web', 'A research tool', '@research', 640], ['doc', 'Many documents', '@documents', 1020]].map(function (q, i) { return part(k.dev(DV[i], q[3], 300, 1.4) + label(q[3], 400, q[1]), { on: i ? 1 : 0, off: 2, now: ['1' + q[2]], wait: i ? q[2] : 0 }); }).join('') + part(text(640, 190, 'One agent, or a team?', { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 0, off: 2 }));
    [['Does a part need another part?', 'Find a bill, check it, pay it', 'One agent', 'One memory for the chain', 3, 4, '@part', '@result', '@one', '@memory', GREEN],
      ['Do the parts share a form?', 'Field names, units, dates', 'Decide the form first', 'Write it into each brief', 5, 6, '@parts', '@names', '@decide', '@brief', NAVY],
      ['Separate parts, too much text?', '40 contracts, 12 files', 'A lead with workers', 'And a checker for each result', 7, 8, '@separate', '@much', '@lead', '@checker', NAVY]].forEach(function (r, i) {
      var y = Y[i], f = { on: r[4], now: [r[4]], wait: 0 }, g = { on: r[5], now: [r[5]], wait: r[8] };
      s += k.num(112, y + 47, i + 1, { on: 2, wait: '@three+' + i * 250 }) + k.duo(X, y, W, r[0], r[1], f, '#8DA3C4', 0, { on: r[4], wait: r[7] });
      s += w4.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duo(RX, y, RW, r[2], r[3], g, r[10] === NAVY ? NAVY : '#7FA487', {}, { on: r[5], wait: r[9] });
      if (i < 2) { var z = { on: [5, 7][i], wait: 0 }; s += w4.ar('M' + (X + 60) + ',' + (y + 102) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 80, y + 142, 'No', { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 10 };
  };
  S[15] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', [
      ['Start with one agent', 'Measure it first', 2, '@start', 2, '@measure'], ['Draw the arrows', 'From a part to what needs it', 3, '@draw', 3, '@needs'],
      ['Write four things in a brief', 'Goal, facts, form, limit', 4, '@give', 4, '@goal'], ['Check each result with code', 'Before the next step uses it', 5, '@check', 5, '@before']]],
    ['Do not', '#F6E9E3', [
      ['Split a chain of steps', 'One mistake moves on', 6, '@split', 6, '@chain'], ['Give one file to two workers', 'One undoes the other', 7, '@two', 7, '@same'],
      ['Trust the word: done', 'Run the test', 8, '@trust', 8, '@done'], ['Start a team for a small job', 'Each agent costs tokens', 9, '@start', 9, '@costs']]]].forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], { s: bold }), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], { s: bold }), KP({ on: r[2], now: r[4] === r[2] ? [r[2]] : [r[2], r[4]], wait: r[3] })) + part(text(x + 62, y + 82, r[1], { c: 'k' }), KP({ on: r[4], wait: r[5] }));
      });
    });
    return { s: s, dy: 4 };
  };
  // step 16: the bridge one more time. First the line where the halves meet, then the halves, then the app goes over
  S[16] = function () {
    var s = '', G = { x: 640, y: 296, rx: -12, ry: -14 }, W = 118, H = 40, D = 100, LX = [-354, -236, -118], RX = [118, 236, 354], c = function (x, y, z) { return v.on(G, { x: x, y: y, z: z || 0 }); }, html = '', th = [], i, b = L(3, '@builds'), f = L(4, '@fit'), top = -H / 2 - 30, a4 = L(4, '@goes'), UP = 50, cut = L(2, '@decide');      // 16.1: the broken bridge of the start, the right half is too high
    for (i = 0; i < 3; i++) { ['nl', 'ol'].forEach(function (q) { html += v.solid(q + i, '', W - 6, H, 'sky', { d: D, r: 9 }); }); ['nr', 'or'].forEach(function (q) { html += v.solid(q + i, '', W - 6, H, 'violet', { d: D, r: 9 }); }); th.push(['ol' + i, [[0, c(LX[i] + 59, 0)], [2, 0, 'cut', cut]]], ['or' + i, [[0, c(RX[i] - 59, -UP)], [2, 0, 'cut', cut]]], ['nl' + i, [[3, c(LX[i], 0), 'drop', b + i * 320]]], ['nr' + i, [[3, c(RX[i], 0), 'drop', b + (2 - i) * 320 + 160]]]); }      // a block that is cut does not come back in the film: the old and the new bridge have their own blocks
    html += v.solid('nm', 'amount_cents', W * 1.75, H + 6, 'mint', { d: D + 4, fs: 25, r: 9 }) + v.solid('np1', '', 64, 104, 'slate', { d: 70, r: 10 }) + v.solid('np2', '', 64, 104, 'slate', { d: 70, r: 10 }) + v.solid('np3', '', 64, 104 + UP, 'slate', { d: 70, r: 10 }) + v.solid('na', 'App', 84, 58, 'blue', { d: 60, fs: 27, r: 13 });
    th.push(['nm', [[2, c(0, 0, 2), 'drop', L(2, '@meet'), 700], [4, c(0, 0, 2), 'hop', f]]], ['np1', [[0, c(-236, 74)]]], ['np2', [[2, c(236, 74), 'in', cut]]], ['np3', [[0, c(236, 74 - UP / 2)], [2, 0, 'cut', cut]]], ['na', [[4, c(354, top), 'go', a4, 1500, c(-354, top)]]]);
    s += v.scene(html, { on: 0 }, 'ns', k.cam3) + part(label(0, 126, 'First: where do they meet?', null, { left: 96 }), { on: 2, now: ['2@decide'], wait: '@decide' }) + part(label(0, 126, 'In both briefs', null, { left: 430 }), { on: 2, now: ['2@briefs'], wait: '@briefs' }) + w4.ok(220, 456, { on: 3, wait: '@check' }) + w4.txt(246, 464, 'Checked', { on: 3, wait: '@check' }) + w4.ok(960, 456, { on: 3, wait: L(3, '@check') + 250 }) + w4.txt(986, 464, 'Checked', { on: 3, wait: L(3, '@check') + 250 });
    [['Take one task', 'Write down its parts', 5, '@take', '@parts'], ['Draw the arrows', 'Split where no arrow is', 6, '@draw', '@without'], ['Compare with one agent', 'How often right? The price?', 7, '@compare', '@right']].forEach(function (q, i) { var x = 96 + i * 372; s += k.duo(x, 512, 344, q[0], q[1], { on: q[2], now: [q[2]], wait: q[3] }, NAVY, 0, { on: q[2], wait: q[4] }); if (i) s += w4.ar('M' + (x - 24) + ',559 H' + (x - 18), [x - 5, 559], { on: q[2], wait: q[3] }); });
    return { s: s, dy: 6, go: k.d3(7, th) };
  };
})();
