/* Steps 10 to 17: sixty tokens of notes, the repair, the type of a block, the old line, the key, when to use which way, dos and don'ts, the end */
(function () {
  var k = KIT, S = k.S, t = k.h7, w4 = k.work, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, BAD = k.BAD, B = t.B, KP = t.KP, tok = k.tokd, C = k.tokd, L = t.L, st = tok.s, nu = tok.n, bold = 'font-weight:650', PLUM = '#84749B';
  // step 11: the parts of the empty reply. Real run of qwen3.5:4b, five times the same result
  S[11] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 560, R = 700;
    s += w4.term(X, 108, W, 330, 'Terminal: bill app', { on: 0, now: ['1@runs'] }) + w4.typ('ty11', X + 12, 184, W - 24, '$ python reminder.py \\', { on: 1, now: [], wait: 0 }, 250, 42) + w4.typ('ty11b', X + 12, 220, W - 24, '    \'water, $58.00, due on March 17\'', { on: 1, now: [], wait: 1080 }, 1220, 42) + [["block types: ['thinking']", 2, '@block', ['2@thinking']], ['stop_reason: max_tokens', 3, '@stop', ['3@stop', '6@stop']], ['tokens: 34 in, 60 out', 4, '@sixty', ['4@sixty']], ['answer: ', 5, '@answer', ['5@zero', '6@empty']], ['<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">bill-app</tspan> ', 5, '@answer', []]].map(function (q, i) { return w4.cmd(X + 12, 262 + i * 38, W - 24, q[0], { on: q[1], wait: q[2], now: q[3] }); }).join('');
    s += t.net(1080, 196, .8, 'm10', { on: 0, now: ['3@model'] }, 'qwen3.5:4b') + t.ar('M990,190 H946', [934, 190], { on: 2, wait: '@block' }, GREEN, { a: 180 });
    s += t.txt(96, 474, 'The cap: 60 tokens', { on: 4, wait: '@cap' }, B);
    // the cap is a tray of glass: the notes fill it, the limit stands at its end, and the answer finds no place
    var v = k.studio, TR = { rx: -14, ry: -8 }, G = Object.assign({ x: 450, y: 574 }, TR), IN = v.on(G, { x: 0, y: 0, z: -14 }), BR = { rx: -12, ry: -14 }, A1 = Object.assign({ x: 1010, y: 540 }, TR), A2 = Object.assign({ x: 924, y: 540, z: 40 }, TR), AF = { x: 1010, y: 560, z: 40, rx: -14, ry: -8, s: .94 }, c4 = L(4, '@cap'), n4 = L(4, '@notes'), t5 = L(5, '@token');
    s += v.scene(v.solid('b11t', 'thinking', 214, 60, 'violet', { d: 40 }) + v.solid('b11n', 'no text', 214, 60, 'clay', { d: 40 }) + v.glass('b11g', 700, 88, '', { d: 66, r: 20, e: 7 }) + v.solid('b11h', 'Notes: 60 tokens', 676, 62, 'violet', { d: 42 }) + v.solid('b11l', '', 14, 106, 'blue', { d: 74, r: 5 }) + v.solid('b11a', 'Answer: 0', 160, 66, 'mint', { d: 40 }) + v.solid('b11x', 'Answer: 0', 160, 66, 'clay', { d: 40 }), { on: 0 }, 'b11c', k.cam3);
    s += t.tag('Nobody looked at the stop reason', 960, 420, { on: 6, now: ['6@nothing'], wait: '@nothing' }) + t.note(1184, 640, 'Real run on our computer', { on: 2, wait: '@block' }, 'end');
    var hit = t5 + 560;
    return k.typed({ s: s, go: k.d3(6, [['b11t', [[2, Object.assign({ x: R + 108, y: 176 }, BR), 'slide', L(2, '@block')]]], ['b11n', [[2, Object.assign({ x: R + 108, y: 264 }, BR), 'drop', L(2, '@not')], [5, Object.assign({ x: R + 108, y: 264 }, BR), 'hop', L(5, '@zero')]]], ['b11g', [[4, G, 'drop', c4, 700]]], ['b11l', [[4, v.on(G, { x: 360, y: 0, z: 4 }), 'drop', c4 + 420, 560]]], ['b11h', [[4, IN, 'go', n4, 1300, Object.assign({}, IN, { x: IN.x + 20, y: IN.y - 34, z: 70 })]]],
      ['b11a', [[5, A2, 'go', t5, 540, Object.assign({}, A1, { x: 1090 })], [5, 0, 'cut', hit]]], ['b11x', [[5, AF, 'fall', hit, 900, A2]]]]) }, 6);
  };

  // step 12: a cap of 300 with thinking, a cap of 60 without. Then the check. Real runs
  S[12] = function () {
    var s = '', R = 660, W = 524;
    s += t.txt(96, 134, 'Cap 300, thinking on', { on: 1, wait: '@larger' }, B) + t.tag('No answer', 540, 128, { on: 2, now: ['2@all'], wait: '@all' });
    s += t.txt(96, 314, 'Cap 60, thinking off', { on: 1, wait: '@off' }, B) + t.tag('21 for the answer', 340, 400, { on: 4, now: ['4@needs'], wait: '@needs' });
    s += t.card(R, 108, W, ['Way 1: a larger cap', 'max_tokens=300'], { on: 1, now: ['1@larger', '2@cap'], wait: '@larger' }, PLUM) + t.no(R + W - 34, 154, { on: 2, wait: '@all' }) + t.card(R, 214, W, ['Way 2: thinking off', 'for a small job'], { on: 1, now: ['1@turn', '3@off', '5@repair'], wait: '@turn' }, GREEN) + t.ok(R + W - 34, 260, { on: 4, wait: '@reminder' });
    s += w4.term(R, 322, W, 142, 'Terminal: the same command', { on: 4, wait: '@now' }) + w4.cmd(R + 12, 398, W - 24, 'Don\'t forget to pay your water', { on: 4, now: ['4@reminder'], wait: '@reminder' }) + w4.cmd(R + 12, 436, W - 24, 'bill of $58.00 by March 17!', { on: 4, now: ['4@reminder'], wait: '@reminder' });
    s += w4.ide(96, 488, 1088, 148, 'reminder.py', { on: 5, now: ['6@check'], wait: '@repair' }) + w4.src(108, 564, 1064, 0, 'resp = client.messages.create(..., max_tokens=' + nu('60') + ', thinking={' + st('"type"') + ': ' + st('"disabled"') + '})', { on: 5, off: '6@check', wait: '@repair' }) + w4.src(108, 564, 1064, 0, tok.k('if') + ' resp.stop_reason == ' + st('"max_tokens"') + ':', { on: 6, now: ['6@if'], wait: '@check' }) + w4.src(108, 606, 1064, 0, '    ' + tok.k('raise') + ' RuntimeError(' + st('"The cap stopped the model"') + ')', { on: 6, now: ['6@raises', '7@empty'], wait: '@raises' });
    var v = k.studio, G1 = { x: 362, y: 214, rx: -14, ry: -8 }, G2 = { x: 158, y: 400, rx: -14, ry: -8 }, in1 = v.on(G1, { x: 0, y: 0, z: -14 }), in2 = v.on(G2, { x: -30, y: 0, z: -14 });
    s += v.scene(v.glass('b12g', 526, 98, '', { d: 66, r: 20, e: 7 }) + v.solid('b12n', 'Notes: 300 tokens', 502, 72, 'violet', { d: 42 }) + v.glass('b12h', 118, 98, '', { d: 66, r: 20, e: 7 }) + v.solid('b12a', '', 36, 72, 'mint', { d: 42, r: 8 }), { on: 0 }, 'b12c', k.cam3);
    return { s: s, go: k.d3(7, [['b12g', [[1, G1, 'drop', L(1, '@larger') - 100]]], ['b12n', [[2, in1, 'go', L(2, '@writes') - 200, 1700, Object.assign({}, in1, { x: in1.x - 70, y: in1.y - 26, z: 150 })]]], ['b12h', [[1, G2, 'drop', L(1, '@off') - 100]]], ['b12a', [[4, in2, 'drop', L(4, '@needs')]]]]) };
  };

  S[13] = function () {
    var s = '', X = 96, Y1 = 176, Y2 = 294, TH = ['#E2DAEA', PLUM], TX = ['#E6EFE6', GREEN];
    s += t.txt(X, Y1 + 8, 'Reply 1', { on: 0 }, B) + t.txt(X, Y2 + 8, 'Reply 2', { on: 3, wait: '@thinks' }, B);
    var v = k.studio, TR = { rx: -14, ry: -8 }, G1 = Object.assign({ x: 340, y: Y1 }, TR), G2 = Object.assign({ x: 466, y: Y2 }, TR), a1 = v.on(G1, { x: 0, y: 0, z: -14 }), b1 = v.on(G2, { x: -126, y: 0, z: -14 }), b2 = v.on(G2, { x: 120, y: 0, z: -14 }), t3 = L(3, '@thinks'), f4 = L(4, '@fails');
    s += v.scene(v.glass('b13g', 252, 82, '', { d: 56, r: 18, e: 6 }) + v.solid('b13a', 'text', 226, 58, 'mint', { d: 36 }) + v.glass('b13h', 500, 82, '', { d: 56, r: 18, e: 6 }) + v.solid('b13t', 'thinking', 232, 58, 'violet', { d: 36 }) + v.solid('b13x', 'thinking', 232, 58, 'clay', { d: 36 }) + v.solid('b13u', 'thinking', 232, 58, 'violet', { d: 36 }) + v.solid('b13b', 'text', 232, 58, 'mint', { d: 36 }), { on: 0 }, 'b13c', k.cam3);
    s += t.txt(248, 112, 'first block', { on: 1, wait: '@first' }, { c: 'k' }) + t.ok(506, Y1, { on: 2, wait: '@works' }) + t.ltag('No text field', 760, Y2, { on: 3, off: '4@error', now: ['3@text'], wait: '@no' }) + t.no(738, 226, { on: 4, wait: '@fails' });
    s += t.code(X, 372, 500, 'Old line', [['resp.content[0].text', { on: 1, wait: '@takes', now: ['1@first', '4@line'] }]], { on: 0 }, RED);
    s += part('<rect x="760" y="196" width="424" height="112" rx="10" fill="#F4E2DD" stroke="' + RED + '" stroke-width="1.6"/>' + text(784, 236, "'ThinkingBlock' object has", {}) + text(784, 272, "no attribute 'text'", {}), KP({ on: 4, wait: '@error' }));
    s += t.code(X, 516, 1088, 'Better line', [['text = ' + st('""') + '.join(b.text ' + tok.k('for') + ' b ' + tok.k('in') + ' resp.content ' + tok.k('if') + ' b.type == ' + st('"text"') + ')', { on: 5, wait: '@looks', now: ['5@type'] }]], { on: 5, wait: '@better' }, GREEN);
    return { s: s, go: k.d3(5, [['b13g', [[0, G1]]], ['b13a', [[0, a1], [2, a1, 'hop', L(2, '@answer')]]], ['b13h', [[3, G2, 'slide', t3 - 200, 640]]], ['b13t', [[3, b1, 'drop', t3 + 260], [4, 0, 'cut', f4]]], ['b13b', [[3, b2, 'drop', t3 + 520], [5, b2, 'hop', L(5, '@only')]]], ['b13x', [[4, Object.assign({}, b1, { y: b1.y - 8, z: 70 }), 'go', f4, 420, b1], [5, 0, 'cut', 60]]], ['b13u', [[5, b1, 'go', 70, 460, Object.assign({}, b1, { y: b1.y - 8, z: 70 })]]]]) };
  };

  // step 14: the old line, the gate, and the repair
  S[14] = function () {
    var s = '', X = 96, W = 474, Y = 262;
    s += t.code(X, 112, W, 'old_script.py', t.OLD.map(function (l, i) { return [l[0], i === 3 ? { on: 0, off: '6@deletes', now: ['2@line', '2@temperature', '4@line', '6@small'] } : { on: 0, now: [] }]; }), { on: 0, now: ['1@script'] });
    s += t.card(X, 476, W, ['Temperature', 'how much luck in each pick'], { on: 2, now: ['2@luck'], wait: '@luck' }, PLUM);
    s += t.win(664, 176, 220, 172, 'Claude SDK', 'claude', { on: 0, now: ['4@sdk', '5@stops'] }) + t.net(1064, 240, .95, 'm13', { on: 0, now: ['3@claude'] }, 'Claude');
    s += t.ar('M584,' + Y + ' H640', [652, Y], { on: 1, wait: '@tries' }) + t.txt(686, 256, 'Checks calls', { on: 0 }) + t.txt(686, 292, 'API version:', { on: 3, wait: '@version' }) + t.txt(686, 326, '2026-10-21', { on: 3, wait: '@date' }, B);
    s += t.tag('No temperature', 774, 392, { on: 4, now: ['4@temperature'], wait: '@no' }) + t.ar('M896,' + Y + ' H942', 0, { on: 1, wait: '@stops', off: '6@deletes' }, RED) + t.no(956, Y, { on: 1, wait: '@stops', off: '6@deletes' }) + t.ar('M896,' + Y + ' H942', [954, Y], { on: 6, wait: '@writes' }, GREEN);
    s += part('<rect class="hl" x="614" y="470" width="576" height="100" rx="14"/><rect x="620" y="476" width="564" height="88" rx="10" fill="#F4E2DD" stroke="' + RED + '" stroke-width="1.6"/>' + k.mono(640, 512, 'TypeError: ... got an unexpected') + k.mono(640, 546, "keyword argument 'temperature'"), KP({ on: 5, off: '6@deletes', now: ['5@error'], wait: '@raises' })) + t.note(620, 598, 'Real error, shortened', { on: 5, off: '6@deletes', wait: '@raises' });
    s += part(k.msg(620, 476, ['Summarize this bill. Use two short', 'sentences, in a friendly tone.']).s, KP({ on: 6, wait: '@writes' })) + t.tag('The tone is in the message', 780, 600, { on: 6, now: ['6@tone'], wait: '@tone' });
    return { s: s };
  };

  S[15] = function () {
    var s = '', D = [322, 398], X = 610, W = 574;
    s += t.pic('Study', 322, 396, 1.62, { on: 0 }) + part(k.halo(D[0], D[1], 110, 54) + draw('WorkDesk', D[0], D[1], 1.75, { kind: 'laptop', who: k.CAST.Max }), KP({ on: 0, now: ['1@max'] })) + t.tag('Local model: no key, no cost', 322, 604, { on: 1, now: ['1@key', '1@model'], wait: '@key' });
    s += t.ltag('Paid service: a key that can spend money', X, 138, { on: 2, now: ['2@paid', '2@key'], wait: '@paid' });
    s += [['1  Set a spend limit for each month', 'A loop that does not stop: a failed call', 3, '@limit', '@loop'], ['2  Type the key as hidden input', 'It is gone when the window closes', 4, '@type', '@gone'], ['3  Never write a key into a file', 'A deleted line stays in the Git history', 5, '@never', '@line']].map(function (q, i) { var y = 186 + i * 140; return part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="122" rx="13"/><rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="110" rx="10"/><path d="M' + X + ',' + (y + 10) + ' v90" stroke="' + [GREEN, '#5E9698', RED][i] + '" stroke-width="4" stroke-linecap="round"/>' + text(X + 24, y + 44, q[0], B), KP({ on: q[2], wait: q[3], now: [q[2] + q[3]] })) + t.txt(X + 52, y + 84, q[1], { on: q[2], wait: q[4] }); }).join('');
    // sentence 2: the larger model, the key in front of it, and the money that goes
    var v = k.studio, Q = { rx: -10, ry: -10 }, at = function (x, y, z) { return Object.assign({ x: x, y: y, z: z || 0 }, Q); }, th = [['b15m', [[2, at(1010, 300), 'drop', k.when(2, '@larger') - 100]]], ['b15k', [[2, at(726, 300), 'drop', k.when(2, '@key') - 100]]]], html = v.solid('b15m', 'Larger model', 260, 130, 'slate', { d: 90, fs: 32, r: 16 }) + v.solid('b15k', 'Key', 150, 84, 'violet', { d: 60, fs: 34, r: 14 });
    [0, 1, 2].forEach(function (i) { html += v.solid('b15c' + i, '$', 70, 70, 'mint', { d: 40, fs: 34, r: 14 }); th.push(['b15c' + i, [[2, at(700 + i * 90, 450), 'drop', k.when(2, '@spend') + i * 260]]]); });
    s += v.scene(html, { on: 2, off: 3, wait: 0 }, 'b15s', k.cam3);
    return { s: s, go: k.d3(5, th) };
  };

  // step 16: where you meet a call, then three questions from top to bottom
  S[16] = function () {
    var s = '', X = 146, W = 500, RX = 762, RW = 422, Y = [126, 296, 466];
    s += [['serve', 'A function of your app', '@function', 1, 260], ['term', 'A script each night', '@script', 1, 640], ['bill', 'A line in a log', '@log', 2, 1020]].map(function (q, i) { return part(k.dev(q[0] === "term" ? "cal" : q[0], q[4], 300, 1.4) + label(q[4], 400, q[1]), { on: i ? q[3] : 0, off: 3, now: [q[3] + q[2]], wait: i ? q[2] : 0 }); }).join('') + part(text(640, 190, 'Where you meet a model call', { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 0, off: 3 }));
    [['Can normal code do the job?', 'A reminder with a fixed text', 'No model', 'A fixed text is enough', 4, 5, '@job', '@fixed', '@no', '@model', GREEN],
      ['Do you need only the text?', 'A summary, a reminder', 'Call chat()', 'In your helper file', 6, 7, '@only', '@answer', '@call', '@helper', GREEN],
      ['Do you need more of the reply?', 'Stop reason, blocks, tokens', 'Use the SDK', 'Read the whole reply', 8, 9, '@need', '@stop', '@call', '@read', NAVY]].forEach(function (r, i) {
      var y = Y[i], f = { on: r[4], now: [r[4]], wait: 0 }, g = { on: r[5], now: [r[5]], wait: r[8] };
      s += k.num(112, y + 47, i + 1, { on: 3, wait: '@three+' + i * 250 }) + k.duo(X, y, W, r[0], r[1], { on: 3, now: [r[4]], wait: '@three+' + i * 250 }, '#8DA3C4');
      s += w4.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duo(RX, y, RW, r[2], r[3], g, r[10] === NAVY ? NAVY : '#7FA487', {}, { on: r[5], wait: r[9] });
      if (i < 2) { var z = { on: [6, 8][i], wait: 0 }; s += w4.ar('M' + (X + 60) + ',' + (y + 102) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 80, y + 142, 'No', { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 10 };
  };

  S[17] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', [
      ['Read the stop reason', 'An empty answer gives no error', 2, '@read', 2, '@empty'], ['Write the tokens to your log', 'They are the cost', 3, '@write', 3, '@cost'],
      ['Keep the model name in one place', 'The names change', 4, '@keep', 4, '@change'], ['Set a spend limit first', 'A loop can send many calls', 5, '@set', 5, '@loop']]],
    ['Do not', '#F6E9E3', [
      ['Set a small cap with thinking', 'The notes use all of it', 6, '@set', 6, '@notes'], ['Take the first block', 'It can be the thinking', 7, '@take', 7, '@thinking'],
      ['Copy old settings', 'The rules change', 8, '@copy', 8, '@change'], ['Write a key into a file', 'Git keeps it', 9, '@write', 9, '@keeps']]]].forEach(function (c, j) {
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

  S[18] = function () {
    var s = '', y = 176;
    s += t.who('Max', 130, 236, 1.25, { on: 0, now: [] }, { pose: 'type' }, 0) + t.block(220, y - 34, 220, 68, 'One request', '#DCE5F4', '#8DA3C4', { on: 0, now: ['1@request'] }) + t.net(640, y, .85, 'm17', { on: 0, now: ['1@model'] }, 'Model') + t.block(850, y - 34, 220, 68, 'One reply', '#E6EFE6', GREEN, { on: 1, now: ['1@reply'], wait: '@reply' });
    s += t.ar('M452,' + y + ' H530', [542, y], { on: 0 }) + t.ar('M740,' + y + ' H826', [838, y], { on: 1, wait: '@reply' }, GREEN);
    s += [['Block types', "['thinking']", '@block'], ['Stop reason', 'max_tokens', '@stop'], ['Tokens', '60 of 60', '@tokens']].map(function (q, i) { var x = 96 + i * 372; return t.paper(x, 316, 344, 134, q[0], [PLUM, RED, '#6E86AB'][i], { on: 2, wait: q[2], now: ['2' + q[2]] }) + t.line(x + 12, 412, 320, q[1], { on: 3, wait: ['@empty', '@max', '@thinking'][i], now: i === 1 ? ['3@max'] : [] }, 1); }).join('');
    s += t.tag('The thinking used the cap', 640, 494, { on: 3, now: ['3@used'], wait: '@used' });
    s += t.ltag('1  Make llm.py', 96, 572, { on: 4, now: ['4@helper'], wait: '@helper' }) + t.ltag('2  Run first_call.py', 330, 572, { on: 4, now: ['4@first'], wait: '@run' }) + t.ltag('3  Ask: why did the model stop?', 620, 572, { on: 5, now: ['5@why'], wait: '@why' });
    return { s: s };
  };
})();
