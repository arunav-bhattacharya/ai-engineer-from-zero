/* Steps 8, 9 and 12: how a text can ask for a tool, why the model must stop, and what goes into each call.
   One colour for one kind of message in the whole film: the question violet, the description teal, the request blue, the result green, an invented amount clay */
(function () {
  var k = KIT, S = k.S, t = k.g, KP = t.KP, B = t.B, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, n = k.nums, C = n.C, Q = C.violet, D = C.teal, R = C.blue, G = C.green, X = C.clay;
  // one message: a field in its colour with a name and a value
  var ms = function (x, y, w, H, a, b, c, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - H / 2 - 6) + '" width="' + (w + 12) + '" height="' + (H + 12) + '" rx="14"/><rect x="' + x + '" y="' + (y - H / 2) + '" width="' + w + '" height="' + H + '" rx="10" fill="' + c + '"/>' + text(x + w / 2, y + (b ? -5 : 8.2), a, { a: 'middle', s: 'font-weight:650;fill:#fff' }) + (b ? text(x + w / 2, y + 22, b, { a: 'middle', s: 'fill:#fff;font-size:21.5px' }) : ''), KP(o)); };
  var open = function (x, y, w, H, o, big) { return part('<rect class="own" x="' + x + '" y="' + (y - H / 2) + '" width="' + w + '" height="' + H + '" rx="10" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + w / 2, y + 8.2, big || '?', { a: 'middle', s: 'font-weight:650' }), KP(o)); };
  // the eight invented results of labs/w08/no_stop.py (qwen3.5:4b, 28 December 2026; saved in .work/story/w08d1/facts/no_stop-2026-12-28*.txt): the amount or the company that it wrote
  var RUN = ['$547.89', '$150 to Netflix', '$125.50', '$25.50', '$149.99', 'To Starbucks', 'To Amazon', '$567.89'];

  // step 8: the same question two times, and the next piece that is likely
  S[8] = function () {
    var s = '', X0 = 96, TY = 208, A = 296, Z = 396, PX = 610, i, f = '';
    s += k.llm(142, 146, .78, 'm8', { on: 0, now: ['1@model', '2@writes'] }, 0) + t.txt(206, 138, 'The model can only write text', { on: 0, now: ['1@write'] }, B) + t.txt(206, 172, 'How can it ask your code?', { on: 1, wait: '@how' }, t.GREY);
    s += ['One piece', 'next piece'].map(function (q, j) { return t.block(640 + j * 176, 130, 160, 48, q, '#EEF2FA', '#8DA3C4', { on: 2, now: j ? ['2@time'] : ['2@one'], wait: j ? '@after' : '@one' }); }).join('') + open(992, 154, 60, 48, { on: 2, wait: '@time' }) + t.txt(1066, 162, 'likely here', { on: 2, wait: '@likely' });
    s += part('<rect class="sheet" x="' + X0 + '" y="' + TY + '" width="1088" height="252" rx="12"/><path class="rule" d="M116,' + (TY + 46) + ' H1164 M116,' + (TY + 134) + ' H1164"/>' + text(120, TY + 32, 'The text that the model gets', B) + text(PX, TY + 32, 'What the model adds', B), KP({ on: 1, wait: '@but' }));
    // without the description
    s += t.block(120, A - 22, 124, 44, 'Question', '#E9E2F1', '#A08FB5', { on: 1, wait: '@text' }) + t.txt(260, A + 8, 'How much is BILL-1001?', { on: 1, wait: '@text' }) + open(PX, A, 60, 44, { on: 2, off: '3@answer', wait: '@piece#2' });
    s += [['Your', 74], ['bill', 60], ['is', 48], ['$54.32', 106]].map(function (q, j) { var x = PX + [0, 82, 150, 206][j]; return part(j === 3 ? n.chip(x, A, q[1], q[0], X, 44) : '<rect x="' + x + '" y="' + (A - 22) + '" width="' + q[1] + '" height="44" rx="9" fill="' + C.pale + '"/>' + text(x + q[1] / 2, A + 8.2, q[0], { a: 'middle' }), KP({ on: 3, now: j === 3 ? ['3@amount'] : [], wait: j === 3 ? '@amount' : L(3, '@answer', 0) + j * 170 })); }).join('') + t.txt(PX + 336, A + 8, 'An amount', { on: 3, wait: '@amount' }, t.BAD);
    // with the description
    s += t.block(120, Z - 47, 124, 44, 'Question', '#E9E2F1', '#A08FB5', { on: 4, wait: 0 }) + t.txt(260, Z - 17, 'How much is BILL-1001?', { on: 4, wait: 0 }) + t.block(120, Z + 4, 156, 44, 'Description', '#DDECEC', D, { on: 4, now: ['4@description'], wait: '@description' }) + t.txt(292, Z + 34, 'The tool get_bill', { on: 4, wait: '@description' });
    s += open(PX, Z, 60, 44, { on: 4, off: '4@small', wait: '@description' });
    s += part('<rect class="hl" x="' + (PX - 6) + '" y="' + (Z - 56) + '" width="302" height="112" rx="14"/><rect x="' + PX + '" y="' + (Z - 50) + '" width="290" height="100" rx="11" fill="#E4EDFC" stroke="' + R + '" stroke-width="2"/>' + text(PX + 18, Z - 12, 'Name') + text(PX + 18, Z + 30, 'ID'), KP({ on: 4, now: ['4@form', '6@forms'], wait: '@small' })) + part(n.chip(PX + 104, Z - 20, 168, 'get_bill', R, 38), KP({ on: 5, now: ['5@get', '9@name'], wait: '@get' })) + part(n.chip(PX + 104, Z + 23, 168, 'BILL-1001', R, 38), KP({ on: 5, now: ['5@one', '9@id'], wait: '@one' }));
    s += t.ltag('Still only text', PX + 312, Z, { on: 5, off: '7@writes', now: ['5@text'], wait: '@still' });
    s += part(n.chip(PX + 308, Z - 20, 122, 'End mark', NAVY, 44), KP({ on: 7, now: ['7@mark', '8@mark'], wait: '@mark' })) + t.txt(PX + 308, Z + 34, 'My part ends here', { on: 7, wait: '@means' });
    // which next piece is likely: a longer bar is more likely (a picture, no measured numbers)
    [[96, 'Without the description', .8, .06, 2, '@likely', 3, '@amount'], [652, 'With the description', .1, .86, 4, '@description', 4, '@likely']].forEach(function (q) {
      var bar = function (yy, v, c, o) { return part('<rect x="' + (q[0] + 196) + '" y="' + (yy - 14) + '" width="312" height="28" rx="7" fill="' + C.pale + '"/>', KP({ on: q[4], off: '6@many', wait: q[5] })) + part(n.bar(q[0] + 196, yy, 312, v, c, 28), KP(o)); }, o = { on: q[6], off: '6@many', wait: q[7] };
      s += part('<rect class="sheet" x="' + q[0] + '" y="482" width="532" height="136" rx="12"/>' + text(q[0] + 24, 514, q[1], B) + text(q[0] + 508, 514, 'longer = more likely', { a: 'end', c: 'k' }) + text(q[0] + 24, 560, 'An amount') + text(q[0] + 24, 600, 'A small form'), KP({ on: q[4], off: '6@many', wait: q[5] })) + bar(552, q[2], X, o) + bar(592, q[3], R, o);
    });
    s += t.note(1184, 640, 'The bars are a picture, not a measurement', { on: 3, off: '6@many', wait: '@amount' }, 'end');
    // training, the program that stops the model, and the two fields for your code
    for (i = 0; i < 10; i++) f += '<g transform="translate(' + (120 + i % 5 * 56) + ' ' + (536 + Math.floor(i / 5) * 46) + ')"><rect width="46" height="36" rx="6" fill="#E4EDFC" stroke="' + R + '" stroke-width="1.6"/><path d="M8,12 H28 M8,24 H36" stroke="' + R + '" stroke-width="4" stroke-linecap="round"/></g>';
    s += part('<rect class="hl" x="89" y="475" width="326" height="164" rx="17"/><rect class="sheet" x="96" y="482" width="312" height="150" rx="12"/>' + text(120, 516, 'Training: many such forms', B) + f, KP({ on: 6, now: ['6@training'], wait: '@many+300' }));
    s += k.duoI('node', 440, 498, 340, 'Program', 'It runs the model', { on: 8, now: ['8@program', '9@reads'], wait: '@program' }) + t.ar('M' + (PX + 368) + ',' + (Z + 46) + ' C' + (PX + 368) + ',480 700,444 632,482', [622, 490], { on: 8, wait: '@sees' }, NAVY, { a: 140 }) + t.ltag('Stops the model', 508, 622, { on: 8, now: ['8@stops'], wait: '@stops' });
    s += part('<rect class="hl" x="837" y="475" width="354" height="164" rx="17"/><rect class="sheet" x="844" y="482" width="340" height="150" rx="12"/>' + k.known('source', 880, 514, 32) + text(906, 522, 'Your code', B), KP({ on: 9, now: ['9@code'], wait: '@gives' })) + t.ar('M790,557 H820', [832, 557], { on: 9, wait: '@gives' }, GREEN) + part(text(868, 566, 'Tool') + n.chip(960, 558, 190, 'get_bill', R, 38), KP({ on: 9, now: ['9@name'], wait: '@name' })) + part(text(868, 610, 'ID') + n.chip(960, 602, 190, 'BILL-1001', R, 38), KP({ on: 9, now: ['9@id'], wait: '@id' }));
    return { s: s, dy: 0 };
  };

  // step 9: the text up to the request, and the place after it
  S[9] = function () {
    var s = '', y = 190, H = 84, P = [96, 332, 568, 868], E = 316;
    s += t.txt(96, 128, 'The text, up to now', { on: 0 }, B) + ms(P[0], y, 220, H, 'Question', 'How much is it?', Q, { on: 0, now: ['1@text'] }) + ms(P[1], y, 220, H, 'Description', 'The tool get_bill', D, { on: 0, now: ['1@text'] }) + ms(P[2], y, 284, H, 'Request', 'get_bill, BILL-1001', R, { on: 0, now: ['1@text', '2@request', '7@request'] });
    s += open(P[3], y, E, H, { on: 1, off: '3@amount', wait: '@place' }) + t.txt(P[3] + E, 128, 'What comes next?', { on: 2, off: 6, wait: '@next' }, { a: 'end', s: t.bold }) + part(text(P[3] + 24, y + 8, 'Result'), KP({ on: 3, off: '3@amount', wait: '@result' }));
    s += ms(P[3], y, E, H, 'Result', '$547.89', X, { on: 3, off: '6@leaves', now: ['3@one', '4@invented'], wait: '@amount' }) + open(P[3], y, E, H, { on: 6, off: '7@result', now: ['6@empty'], wait: '@leaves+320' }, 'Empty') + ms(P[3], y, E, H, 'Result', '$84.20', G, { on: 7, now: ['7@result'], wait: '@result' });
    s += part('<path d="M860,132 V248" stroke="' + NAVY + '" stroke-width="5" stroke-linecap="round"/>', KP({ on: 1, off: '3@goes', wait: '@stop' })) + t.tag('Stop', 860, 112, { on: 1, off: 2, now: ['1@stop'], wait: '@stop' }) + part('<path d="M860,132 V248" stroke="' + G + '" stroke-width="5" stroke-linecap="round"/>', KP({ on: 6, wait: '@stop' })) + t.tag('Stop', 860, 112, { on: 6, now: ['6@stop'], wait: '@stop' });
    // who writes: the model, and later your code
    s += k.llm(710, 372, .92, 'm9', { on: 0, now: ['1@model', '3@model', '7@model'] }) + t.ar('M710,310 V254', [710, 242], { on: 0, now: ['7@writes'] }, NAVY, { a: -90 }) + t.ar('M768,372 C860,372 960,340 976,254', [978, 242], { on: 3, off: '6@stop', wait: '@goes' }, X, { a: -84 }) + t.txt(792, 414, 'It goes on', { on: 3, off: '6@stop', wait: '@goes' }, t.BAD);
    s += k.duoI('database', 868, 520, 316, 'Database', '$84.20', { on: 4, now: ['4@database', '7@result'], wait: '@database' }) + t.ltag('Nobody looked here', 868, 482, { on: 4, off: 6, now: ['4@nobody'], wait: '@database' });
    s += k.duoI('source', 868, 350, 316, 'Your code', 'Its place to write', { on: 6, now: ['6@code', '7@code'], wait: '@code' }) + t.ar('M1026,512 V462', [1026, 450], { on: 7, wait: '@code' }, GREEN, { a: -90 }) + t.ar('M1026,342 V254', [1026, 242], { on: 7, wait: '@code+350' }, GREEN, { a: -90 });
    // why a result is likely: in many texts, a result stands after a request
    s += t.paper(96, 300, 480, 312, 'Texts from the training', NAVY, { on: 2, off: 5, wait: '@likely' }) + [0, 1, 2].map(function (i) { var yy = 398 + i * 66; return t.block(124, yy - 24, 170, 48, 'Request', '#E4EDFC', R, { on: 2, off: 5, now: ['2@request'], wait: L(2, '@likely', 0) + 150 + i * 120 }) + t.ar('M306,' + yy + ' H356', [368, yy], { on: 2, off: 5, wait: '@after' }) + open(380, yy, 170, 48, { on: 2, off: '3@result', wait: '@after' }) + t.block(380, yy - 24, 170, 48, 'Result', '#E3EFE3', G, { on: 3, off: 5, now: ['3@result'], wait: L(3, '@result', 0) + i * 120 }); }).join('');
    // the measured runs
    s += t.win(96, 300, 480, 312, 'The same empty place, 8 times', 'qwen', { on: 5, now: ['5@model', '5@eight'], wait: '@model' }) + RUN.map(function (v, i) { return part(k.xmark(136 + i % 2 * 222, 392 + Math.floor(i / 2) * 44) + text(162 + i % 2 * 222, 400 + Math.floor(i / 2) * 44, v, B), KP({ on: 5, wait: L(5, '@wrote', 0) + i * 130 })); }).join('') + t.txt(120, 588, '8 of 8 wrote an invented result', { on: 5, wait: '@invented' }, t.BAD);
    return { s: s, dy: 4 };
  };

  // step 12: three calls and their messages; below, what travels between your code and the model
  S[12] = function () {
    var s = '', Y = [196, 278, 360], MX = 392, W = 128, G0 = 134, CX = 1086, M = [['Question', 'How much?', Q], ['Request', 'BILL-1001', R], ['Result', '$84.20', G], ['Request', 'BILL-1002', R], ['Result', '$41.75', G]], LX = 356;
    var m = function (i, r, o) { return ms(MX + i * G0, Y[r], W, 62, M[i][0], M[i][1], M[i][2], o); }, go = function (i, x, y, o) { return ms(x, y, W, 62, M[i][0], M[i][1], M[i][2], o); };
    s += part('<rect class="sheet" x="96" y="104" width="1088" height="306" rx="12"/><path class="rule" d="M116,152 H1164"/>' + text(120, 137, 'Call', B) + text(216, 137, 'Always there', B) + text(MX, 137, 'Messages', B) + text(CX + 34, 137, 'Count', { a: 'middle', s: t.bold }), KP({ on: 0 }));
    ['Call 1', 'Call 2', 'Call 3'].forEach(function (q, r) { var o = [{ on: 0 }, { on: 2, wait: 0 }, { on: 7, wait: 0 }][r]; s += t.txt(120, Y[r] + 8, q, o, B) + part('<rect x="216" y="' + (Y[r] - 22) + '" width="152" height="44" rx="10" fill="#DDECEC" stroke="' + D + '" stroke-width="1.6"/>' + text(292, Y[r] + 8.2, 'Description', { a: 'middle' }), KP(o)); });
    // the count: a question mark until the voice says it
    var cnt = function (r, v, a, b) { return open(CX, Y[r], 68, 48, Object.assign({ off: b[0] + b[1] }, a)) + part(n.chip(CX, Y[r], 68, v, NAVY, 48), KP({ on: b[0], now: [b[0]], wait: b[1] })); };
    s += m(0, 0, { on: 1, now: ['1@question'], wait: '@one' }) + cnt(0, 1, { on: 0 }, [1, '@one']);
    s += m(0, 1, { on: 2, now: ['3@question', '4@two'], wait: 0 }) + m(1, 1, { on: 2, now: ['2@adds', '3@request', '4@two'], wait: '@adds' }) + m(2, 1, { on: 3, now: ['3@result'], wait: '@result' }) + cnt(1, 3, { on: 2, wait: 0 }, [3, '@three']);
    s += [0, 1, 2].map(function (i) { return m(i, 2, { on: 7, now: ['8@three'], wait: '@third' }); }).join('') + m(3, 2, { on: 7, now: ['8@second'], wait: '@request' }) + m(4, 2, { on: 8, now: ['8@result'], wait: '@result' }) + cnt(2, 5, { on: 7, wait: '@many' }, [8, '@five']);
    // the way between your code and the model
    s += k.duoI('source', 96, 492, 236, 'Your code', 'It counts', { on: 0, now: ['1@code', '2@code'] }) + k.llm(1118, 520, .9, 'm12', { on: 0, now: ['2@model', '4@model', '5@model', '7@model'] });
    var T = function (o, y) { return t.ar('M346,' + y + ' H1036', [1048, y], o, GREEN); }, K = function (o, y) { return t.ar('M1048,' + y + ' H358', [346, y], o, R, { a: 180 }); };
    s += T({ on: 1, off: 4, now: [], wait: '@sends' }, 512) + go(0, 632, 470, { on: 1, off: 2, wait: '@question' });
    s += K({ on: 2, off: 3, wait: '@replies' }, 592) + go(1, 632, 552, { on: 2, off: 3, wait: '@request' }) + [0, 1, 2].map(function (i) { return go(i, 498 + i * G0, 470, { on: 3, off: 4, wait: ['@question', '@request', '@result#2'][i] }); }).join('');
    // only the result: a number with no meaning
    s += T({ on: 4, off: 8, wait: '@only' }, 512) + go(2, 766, 470, { on: 4, off: 7, now: ['4@result', '5@eighty'], wait: '@result' }) + go(0, 498, 470, { on: 6, off: 7, now: ['6@before'], wait: '@messages' }) + go(1, 632, 470, { on: 6, off: 7, now: ['6@before'], wait: '@messages+120' });
    s += t.ltag('Which bill?', 560, 562, { on: 5, off: '6@messages', now: ['5@bill'], wait: '@which' }) + t.ltag('Who asked?', 760, 562, { on: 5, off: '6@messages', now: ['5@asked'], wait: '@who' }) + t.ltag('The amount of BILL-1001', 556, 562, { on: 6, off: 7, now: ['6@meaning'], wait: '@meaning' });
    s += K({ on: 7, off: 8, wait: '@asks' }, 592) + go(3, 632, 552, { on: 7, off: 8, wait: '@bill' });
    s += T({ on: 8, wait: 0 }, 512) + M.map(function (_, i) { return go(i, 364 + i * G0, 470, { on: 8, now: i > 2 ? ['9@two'] : [], wait: i < 3 ? '@three' : i === 3 ? '@second' : '@result' }); }).join('') + t.ltag('Each step with a tool: 2 more messages', 420, 562, { on: 9, now: ['9@two'], wait: '@tool' }) + t.ltag('Each call: all of them again', 420, 618, { on: 9, now: ['9@all'], wait: '@each#2' });
    s += t.note(1036, 638, 'BILL-1002 is an example', { on: 7, wait: '@bill' }, 'end');
    return { s: s, dy: 0 };
  };
})();
