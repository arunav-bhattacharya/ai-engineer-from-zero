/* Steps 9 to 16: the same question, the test, okay with no data, the saved state, faults on purpose, when, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.o12, w = k.work, C = k.tokd, KP = t.KP, duo = t.duo, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, RED = t.RED, bold = 'font-weight:650';
  var NC = '#7FA487', RC = '#C07F6E';

  // step 10: the real run
  S[10] = function () {
    k.dir = 'bill-app';
    var red = function (q) { return '<tspan fill="#FFA39A">' + q + '</tspan>'; }, row = function (i) { return 240 + i * 33; };
    var s = '', P1 = '  tool get_payment_status {"payment_id": "PAY-0042"}: 5.0 s, error', P2 = P1.replace('42', '43');
    s += part('<rect class="hl" x="489" y="102" width="701" height="58" rx="18"/>' + k.msg(0, 108, ['Did both payments go through, and how much do I still owe?'], { right: 1184 }).s, KP({ on: 0, now: ['1@question'] })) + w.ltag('New: a limit of 5 seconds', 96, 132, { on: 1, now: ['1@limit', '2@five'], wait: '@limit' });
    s += w.term(96, 174, 1088, 256, 'Terminal: the trace of this run', { on: 1, wait: 0 }) + w.typ('ty10', 108, row(0), 1064, '$ uv run python harness.py', { on: 1, now: [], wait: 0 }, L(1, '@question', 0), 46) + [['call 1: 495 tokens, stop_reason tool_use', { on: 2, now: ['2@model'], wait: '@model' }], [red(P1), { on: 2, now: ['2@five', '3@two', '6@two'], wait: '@each' }, 1], [red(P2), { on: 2, now: ['2@five', '3@two', '6@two'], wait: L(2, '@each', 0) + 300 }, 1], ['call 2: 607 tokens, stop_reason end_turn', { on: 3, now: ['3@reads'], wait: '@reads' }], ['stop: answer after 2 calls, 1102 tokens, 20.8 s in this run', { on: 6, now: ['6@ends'], wait: 0 }]].map(function (l, i) { return w.cmd(108, row(i + 1), 1064, l[0], l[1], l[2]); }).join('');
    s += part('<rect class="hl" x="90" y="444" width="864" height="88" rx="18"/>' + k.msg(96, 450, ['The system could not provide the information for payments PAY-0042 and', 'PAY-0043 right now. I apologize, but this data is currently unavailable to me.'], {}).s, KP({ on: 4, now: ['4@writes', '5@answer'], wait: '@writes' })) + w.ok(974, 488, { on: 5, wait: '@true' });
    s += w.tag('Only the trace shows it', 236, 584, { on: 6, now: ['6@trace'], wait: '@trace' }) + w.card(760, 552, 424, ['Dashboard of the team', 'Tool errors: 2'], { on: 7, now: ['7@errors', '7@dashboard'], wait: '@counts' }, RC) + w.note(96, 636, 'Real run: qwen3.5:4b on our computer', { on: 4, wait: '@available' });
    return k.typed({ s: s, dy: -4 }, 7);
  };

  // step 11: the test with a false service
  S[11] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, WD = 640, R = 768, RW = 416;
    s += t.file(X, 112, WD, 'test_silent.py', [[C.k('def') + ' ' + C.f('silent_service') + '(name, args):', { on: 2, now: ['2@false', '3@call'], wait: '@cannot' }], ['    time.' + C.f('sleep') + '(' + C.n('60') + ')', { on: 3, now: ['3@sleeps'], wait: '@sleeps' }], ['', { on: 4, wait: 0 }], [C.k('def') + ' ' + C.f('test_silent_service') + '():', { on: 4, wait: 0 }], ['    result, seconds = ' + C.f('run_with') + '(silent_service)', { on: 4, now: ['4@run'], wait: 200 }], ['    ' + C.k('assert') + ' seconds &lt; ' + C.n('5'), { on: 4, now: ['4@five'], wait: '@less' }], ['    ' + C.k('assert') + ' result.' + C.f('startswith') + '(' + C.s('"FAILED"') + ')', { on: 4, now: ['4@failed'], wait: '@result' }]], { on: 1, wait: '@writes' });
    s += w.who('Kate', 976, 270, 1.6, { on: 0, off: 5, now: ['1@kate'] }) + duo(R, 344, 416, 'A later change', 'The limit is gone', { on: 1, off: 5, wait: '@later' }, RC, w.BAD, { on: 1, off: 5, wait: '@break' });
    s += w.txt(R, 134, 'Without the limit', { on: 5, wait: 0 }, B) + t.shell(R, 152, RW, 2, 'Terminal', [['', { on: 5, wait: 0 }], ['<tspan fill="#FFA39A">1 failed</tspan>', { on: 5, now: ['5@fails'], wait: '@fails' }, 1]], { on: 5, wait: 0 }) + w.typ('ty11', R + 12, 222, RW - 24, '$ uv run pytest', { on: 5, now: [], wait: 0 }, 240, 42);
    s += w.txt(R, 336, 'With the limit', { on: 6, wait: 0 }, B) + t.shell(R, 354, RW, 2, 'Terminal', [['$ uv run pytest', { on: 6, wait: 200 }], ['1 passed', { on: 6, now: ['6@passes'], wait: '@passes' }]], { on: 6, wait: 0 });
    s += w.pr(X, 482, WD, 122, 'A limit for each tool call', 58, { on: 7, now: ['7@pull'], wait: '@pull' }) + w.approved(X + 24, 572, 'All tests pass', { on: 7, wait: '@request' }) + w.who('Max', 890, 598, 1.05, { on: 7, now: ['7@teammate'], wait: '@teammate' }, { flip: 1 }, 0) + w.txt(948, 564, 'A teammate reads it', { on: 7, wait: '@reads' });
    return k.typed({ s: s, dy: 2 }, 7);
  };

  // step 12: an okay with no data
  S[12] = function () {
    var s = '';
    s += t.file(96, 112, 560, 'The answer of the bill service', [['{' + C.s('"id"') + ': ' + C.s('"BILL-1002"') + ',', {}], [' ' + C.s('"status"') + ': ' + C.s('"ok"') + '}', { on: 1, now: ['2@status', '2@okay'], wait: 300 }]], { on: 0, now: ['1@answer'] }) + w.tag('No amount in it', 376, 306, { on: 2, now: ['2@amount'], wait: '@amount' });
    s += part(text(96, 392, 'Invented answers in a study', B) + k.small(420, 392, 'NeurIPS 2026, 1,024 questions'), KP({ on: 3, wait: '@study' }));
    s += k.bars(96, 440, 1088, [['okay, but no data', 45.3, '45.3 of 100', { on: 3, now: ['3@forty'], cls: 'keep', wait: '@invented' }], ['clear error', 0, '0.0 of 100', { on: 4, now: ['4@invented'], cls: 'keep', wait: '@error' }]], 100, { name: 240, h: 58 });
    s += duo(700, 112, 484, 'The harness asks', 'Is there data in the result?', { on: 5, now: ['5@harness'], wait: '@check' }, NAVY, {}, { on: 5, wait: '@data' }) + w.ar('M942,214 V232', [942, 244], { on: 6, wait: 0 }, NAVY, { a: 90 }) + duo(700, 256, 484, 'No data: it writes', 'FAILED: get_bill returned no data.', { on: 6, now: ['6@failed'], wait: '@writes' }, RC, {}, { on: 6, wait: '@failed' });
    return { s: s, dy: 16 };
  };

  // step 13: a save before each call, a stop, and a new start
  S[13] = function () {
    var s = '', y1 = 166, y2 = 290, xs = [270, 316, 520, 566], cw = 150;
    s += w.txt(96, y1 + 8, 'Start 1', { on: 0 }, B) + t.cell(xs[1], y1, cw, 'Call 1', { on: 0 }, 'v') + t.save(xs[0], y1, { on: 2, now: ['2@saves'], wait: '@saves' }) + t.save(xs[2], y1, { on: 2, now: ['2@saves'], wait: L(2, '@saves', 0) + 400 }) + t.cell(xs[3], y1, cw, 'Call 2', { on: 1, now: ['1@stop', '3@two'], wait: '@itself' }, 'x') + part(k.cross(xs[3] + cw + 26, y1), KP({ on: 1, now: [], wait: '@stop' })) + w.ltag('The app stops here', 770, y1, { on: 1, now: ['1@stop', '3@stopped'], wait: '@stop' });
    s += w.ltag('Each save: all messages so far', 96, 228, { on: 2, now: ['2@state', '2@messages'], wait: '@state' });
    s += w.txt(96, y2 + 8, 'Start 2', { on: 4, wait: 0 }, B) + w.ar('M520,' + (y1 + 32) + ' V' + (y2 - 44), [520, y2 - 32], { on: 4, wait: '@start' }, NAVY, { a: 90 }) + t.save(xs[2], y2, { on: 4, wait: '@start' }) + t.cell(xs[3], y2, cw, 'Call 2', { on: 4, now: ['4@two'], wait: '@went' }, 'b') + w.ltag('Goes on at call 2: 5 of 5', 770, y2, { on: 4, now: ['4@went'], wait: '@two' });
    s += part(text(xs[1] + cw / 2, y2 + 8, 'not again', { a: 'middle', c: 'k' }), KP({ on: 4, wait: '@nobody' }));
    s += part('<path d="M96,356 H1184" stroke="#D9DEE8" stroke-width="1.6"/>' + text(96, 402, 'A call that runs two times', B), KP({ on: 5, wait: 0 }));
    s += duo(96, 424, 420, 'A question', 'No harm', { on: 5, now: ['5@runs'], wait: '@runs' }, NC, w.G) + duo(96, 536, 420, 'A payment', 'The customer pays two times', { on: 5, now: ['5@payment'], wait: '@payment' }, RC, w.BAD);
    s += [0, 1].map(function (i) { return t.cell(568, 471 + i * 112, 220, 'Payment 71', { on: 6, now: ['6@number'], wait: L(6, '@number', 0) + i * 260 }, 'b'); }).join('') + w.ar('M798,471 H838', [850, 471], { on: 6, wait: '@pays' }, GREEN) + w.ar('M798,583 H838', [850, 583], { on: 6, wait: '@only' }, '#A7B0C2');
    s += duo(866, 424, 318, 'Payment service', '71: paid', { on: 6, now: ['6@service'], wait: '@service' }, NC, w.G) + duo(866, 536, 318, 'Payment service', '71 again: not paid', { on: 6, now: ['6@one'], wait: '@only' }, '#8DA3C4', {});
    return { s: s, dy: 4 };
  };

  // step 14: the fault test
  S[14] = function () {
    var s = '', X0 = 400, y = function (i) { return 206 + i * 62; }, R = [['The service is silent', 'vvvv-', '@silent'], ['The service gives an error', 'vvvvv', '@error'], ['Okay, but no data', 'vvvvv', '@empty'], ['The program stops', 'vvvvv', '@crash']];
    s += w.who('Kate', 216, 400, 2, { on: 0, now: ['1@kate'] }) + w.tag('Broken on purpose', 216, 146, { on: 1, now: ['1@purpose'], wait: '@breaks' });
    s += part('<rect class="sheet" x="' + X0 + '" y="112" width="784" height="334" rx="12"/>' + text(X0 + 24, 152, 'The fault', B) + text(X0 + 360, 152, 'Five runs: did it react?', B) + '<path d="M' + (X0 + 20) + ',170 H1164" stroke="#D9DEE8" stroke-width="1.6"/>', KP({ on: 2, wait: 0 }));
    s += R.map(function (r, i) { return part('<rect class="hl" x="' + (X0 + 10) + '" y="' + (y(i) - 25) + '" width="764" height="52" rx="9"/>' + text(X0 + 24, y(i) + 8.4, r[0]), KP({ on: 2, now: ['2' + r[2]], wait: i ? r[2] : '@four' })) + r[1].split('').map(function (c, j) { return part(t.sq(X0 + 360 + j * 46, y(i), ''), KP({ on: 3, off: 4, wait: '@five' })) + part(t.sq(X0 + 360 + j * 46, y(i), c), KP({ on: 4, wait: i * 150 + j * 60 })); }).join(''); }).join('');
    s += part(k.small(X0 + 604, y(0) - 4, 'service not') + k.small(X0 + 604, y(0) + 20, 'called in run 5'), KP({ on: 4, wait: '@where' })) + w.note(X0, 480, 'Real test: qwen3.5:4b on our computer', { on: 3, wait: '@small' });
    s += duo(X0, 506, 370, '2 of 20 answers', 'An amount from no tool', { on: 5, now: ['5@two'], wait: '@two' }, RC, w.BAD, { on: 5, wait: '@amount' }) + duo(X0 + 394, 506, 390, 'One more check', 'Answer = tool results?', { on: 6, now: ['6@compare'], wait: '@code' }, NC, {}, { on: 6, wait: '@compare' });
    return { s: s, dy: 6 };
  };

  // step 15: three questions, and the best choice at the right
  S[15] = function () {
    var s = '', X = 150, W = 474, RX = 756, RW = 428, Y = [122, 294, 466], P = [
      ['One model call, with no tools?', 'For example, one summary', 'A limit for this call', 'More is not necessary', 2, 3, '@tools', '@limit', '@enough', NC],
      ['Does a framework run the loop?', 'A ready package of code', 'Use its harness', 'Read its limits first', 4, 5, '@package', '@use', '@limits', NC],
      ['Your own loop, with tools?', 'As in the app of Kate', 'Build each part', 'Limits, FAILED, state, trace', 6, 7, '@tools', '@build', '@limits', NAVY]];
    P.forEach(function (r, i) {
      var y = Y[i], g = { on: r[5], now: [r[5]], wait: r[7] };
      s += t.num(112, y + 47, i + 1, { on: i ? 1 : 0, now: [r[4]], wait: i ? '@three+' + i * 250 : 0 }) + duo(X, y, W, r[0], r[1], { on: i ? 1 : 0, now: [r[4]], wait: i ? '@three+' + i * 250 : 0 }, '#8DA3C4', 0, { on: i ? 1 : 0, wait: i ? '@three+' + i * 250 : 0 });
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[9] === NAVY ? NAVY : GREEN) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: bold }), KP(Object.assign({}, g, { now: [] })));
      s += duo(RX, y, RW, r[2], r[3], g, r[9], {}, { on: r[5], wait: r[8] });
      if (i < 2) s += w.ar('M' + (X + 60) + ',' + (y + 104) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], { on: P[i + 1][4], now: [], wait: 0 }, '#8793AC', { a: 90 }) + w.txt(X + 82, y + 142, 'Next question', { on: P[i + 1][4], wait: 0 }, { c: 'k' });
    });
    s += w.note(RX, 428, 'OpenAI Agents SDK: 10. Claude SDK: none', { on: 5, wait: '@ten' }) ;
    return { s: s, dy: 10 };
  };

  // step 16: two columns. Each rule has its reason under it
  S[16] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 114, CO = [['Do', '#E3EFE3', [
      ['Limit each tool call', 'One silent tool stops the whole run', 2, '@give', '@limit'],
      ['Turn faults into a clear FAILED', 'So the model does not guess', 3, '@turn', '@guess'],
      ['Save before each model call', 'No finished call runs again', 4, '@save', '@finished'],
      ['Break each part on purpose', 'Five runs: one good run proves nothing', 5, '@break', '@five']]],
      ['Do not', '#F6E9E3', [
      ['Trust the clock of the run', 'A silent tool blocks it', 6, '@trust', '@silent'],
      ['Trust the word okay', 'The data can still be missing', 7, '@trust', '@missing'],
      ['Show an amount from no tool', 'Compare it with the tool results', 8, '@show', '@tool'],
      ['Pay without a payment number', 'A new start can pay it again', 9, '@payment', '@again']]]];
    CO.forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? 6 : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: r[2], wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return { s: s, dy: 4 };
  };

})();
