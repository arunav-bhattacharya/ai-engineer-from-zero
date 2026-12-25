/* Steps 1 to 7: the 36 runs, the kitchen, the harness, a clear word, the same call, no tools, one real run. */
(function () {
  var k = KIT, S = k.S, t = k.a1, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, pill = t.pill, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var CB = '#8DA3C4', TEAL = '#5E9698', OL = '#8E9F66', M = { a: 'middle' }, BM = { a: 'middle', s: t.bold }, EB = { a: 'end', s: t.bold }, F0 = { on: 0 }, BIG = { a: 'middle', s: 'font-size:36px;font-weight:650' };
  var CODE = function (x, y, s, o) { return part(k.mono(x, y, s), Object.assign({ cls: 'code keep' }, o)); };
  // 36 runs as squares, 12 in a row. at(i): the options and the colour of run i
  t.runs = function (x, y, at) { var s = '', i, q; for (i = 0; i < 36; i++) { q = '<rect x="' + (x + (i % 12) * 50) + '" y="' + (y + Math.floor(i / 12) * 50) + '" width="38" height="38" rx="8" '; s += part(q + 'fill="#fff" stroke="#C3CAD8" stroke-width="1.8"/>', KP(F0)); } for (i = 0; i < 36; i++) { var c = at(i); if (c) s += part('<rect x="' + (x + (i % 12) * 50) + '" y="' + (y + Math.floor(i / 12) * 50) + '" width="38" height="38" rx="8" fill="' + c[0] + '"/>', KP(c[1])); } return s; };

  // step 1: 36 runs
  S[1] = function () {
    var s = '', X = 330;
    s += t.fig(t.MIA, 200, 450, 2.4, { on: 0, now: ['1@mia', '2@she', '6@mia'] }, {}) + t.tag('Mia', 200, 520, { on: 0, now: ['1@mia'] });
    s += t.sheet(X, 112, 854, 262, { on: 0, now: ['2@cases'] }) + t.txt(X + 26, 154, '12 cases, 3 runs each', { on: 0 }, B) + t.runs(X + 26, 190, function (i) { return i < 7 ? [GREEN, { on: 3, wait: L(3, '@seven') + i * 60 }] : i < 21 ? [NAVY, { on: 4, wait: L(4, '@fourteen') + (i - 7) * 60 }] : [RED, { on: 5, wait: L(5, '@fifteen') + (i - 21) * 60 }]; });
    s += [['7 solved', GREEN, 3, '@seven'], ['14 stopped', NAVY, 4, '@fourteen'], ['15 wrong', RED, 5, '@fifteen']].map(function (q, i) { return part('<circle cx="' + (X + 660) + '" cy="' + (209 + i * 50) + '" r="9" fill="' + q[1] + '"/>' + text(X + 682, 216 + i * 50, q[0], B), KP({ on: q[2], wait: q[3] })); }).join('');
    s += t.sheet(X, 408, 854, 186, { on: 0, now: ['4@again', '6@circle'] }, '#F6F8FC') + t.txt(X + 26, 450, 'The circle', F0, B) + t.net(X + 120, 520, .7, 'm1', { on: 0, now: ['4@asked'] }, 0) + [0, 1, 2].map(function (i) { var x = X + 236 + i * 200; return part('<rect class="hl" x="' + (x - 5) + '" y="487" width="172" height="62" rx="12"/><rect class="sheet" x="' + x + '" y="492" width="162" height="52" rx="9"/>' + text(x + 81, 526, 'policy text?', M), KP({ on: 4, now: ['4@thing'], wait: L(4, '@same') + i * 450 })) + (i < 2 ? t.ar('M' + (x + 170) + ',518 H' + (x + 184), [x + 194, 518], { on: 4, wait: L(4, '@same') + i * 450 + 300 }) : ''); }).join('') + t.note(X + 236, 578, 'The same question, again and again', { on: 4, wait: '@again' });
    return { s: s, go: { 4: function (mv) { if (mv) k.pulse('m1', mv, [L(4, '@asked')]); } } };
  };

  // step 2: the kitchen
  S[2] = function () {
    var z = 1.24, X = 724, W = 460, s = t.kit(376, 392, z, { cook: ['1@cook', '2@cook'], timer: ['3@timer'], slips: ['4@slips'], store: ['5@store'] });
    s += t.tag('Cook', 150, 586, { on: 0, now: ['1@cook', '2@cook'] });
    s += t.paper(X, 112, W, 470, 'The rules of the kitchen', OL, { on: 0, now: ['2@rules'] }) + [['A timer', 'for each pan', 3, '@timer', '3@timer'], ['Order slips', 'no order is lost', 4, '@slips', '4@slips'], ['The store', 'each thing one time', 5, '@store', '5@store']].map(function (q, i) { var y = 190 + i * 128; return part('<rect class="hl" x="' + (X + 14) + '" y="' + y + '" width="' + (W - 28) + '" height="112" rx="10"/><rect x="' + (X + 20) + '" y="' + (y + 6) + '" width="' + (W - 40) + '" height="100" rx="9" fill="#F6F8FC"/>', { on: 0, now: [q[4]] }) + part(i === 0 ? draw('KitchenTimer', X + 78, y + 56, 2.3) : i === 1 ? '<rect x="' + (X + 48) + '" y="' + (y + 22) + '" width="28" height="60" rx="3" fill="#F3E2D8" stroke="#6C7896" stroke-width="1.4"/><rect x="' + (X + 84) + '" y="' + (y + 22) + '" width="28" height="48" rx="3" fill="#DCE5F4" stroke="#6C7896" stroke-width="1.4"/><path d="M' + (X + 54) + ',' + (y + 40) + ' h16 M' + (X + 54) + ',' + (y + 52) + ' h12 M' + (X + 90) + ',' + (y + 40) + ' h16 M' + (X + 90) + ',' + (y + 52) + ' h11" stroke="#6C7896" stroke-width="2"/>' : draw('StoreBoxes', X + 78, y + 86, 1.25), F0) + t.txt(X + 146, y + 52, q[0], { on: 2, wait: L(2, '@rules') + i * 200 }, B) + t.txt(X + 146, y + 84, q[1], { on: q[2], wait: q[3] }); }).join('');
    return { s: s };
  };

  // step 3: the frame around the loop
  S[3] = function () {
    var s = '', R = [['Model calls', '12', 5, '@twelve', '5@twelve'], ['Tokens', '40,000', 5, '@forty', '5@forty'], ['Time of a run', '180 s', 5, '@three', '5@three'], ['Time of a tool', '5 s', 6, '@five', '6@five']];
    s += part('<rect class="hl" x="90" y="106" width="652" height="492" rx="22"/><rect x="96" y="112" width="640" height="480" rx="18" fill="#EDF1F9" stroke="' + CB + '" stroke-width="2.4"/>', KP({ on: 0, now: ['1@harness', '2@code'] })) + t.tag('Harness', 186, 152, { on: 1, now: ['1@harness', '2@harness'], wait: '@harness' });
    s += t.sheet(156, 196, 520, 330, { on: 0, now: ['2@loop', '3@loop'] }) + t.txt(180, 238, 'The loop', F0, B) + t.net(280, 340, .95, 'm3', { on: 0, now: ['2@model'] }, 0) + t.txt(280, 446, 'The model', F0, BM) + part('<rect class="sheet" x="480" y="282" width="150" height="118" rx="10"/>' + k.icon('data', 555, 326, 1.5) + text(555, 382, 'tools', M), F0) + t.ar('M376,312 H456', [468, 312], F0) + t.ar('M468,366 H388', [376, 366], F0, NAVY, { a: 180 }) + t.tag('Does not change', 416, 492, { on: 3, now: ['3@not'], wait: '@not' });
    s += R.map(function (q, i) { var y = 112 + i * 124; return t.sheet(780, y, 404, 108, { on: 0, now: [q[4]] }) + t.txt(804, y + 62, q[0], { on: 1, wait: L(1, '@harness') + i * 200 }, B) + t.txt(1160, y + 66, q[1], { on: q[2], wait: q[3] }, { a: 'end', s: 'font-size:34px;font-weight:650' }); }).join('');
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('m3', mv, [L(2, '@model')]); } } };
  };

  // step 4: three texts
  S[4] = function () {
    var s = '', R = [['The tool hangs', 'after 5 seconds', 'FAILED: get_bill gave no answer in 5 s.', 2, '@failed', '2@failed', RED], ['Ok, but no data', 'the answer is empty', 'FAILED: get_bill returned no data.', 3, '@same', '3@word', RED], ['No record', 'the bank does not have it', "No record 'BILL-100'.", 4, '@answer', '4@record', GREEN]];
    s += t.txt(120, 142, 'The tool', F0, B) + t.txt(480, 142, 'What the model reads', F0, B);
    s += R.map(function (q, i) { var y = 162 + i * 132; return t.sheet(96, y, 330, 114, { on: 0, now: [i === 0 ? '1@hangs' : i === 1 ? '3@ok' : '4@record'] }) + t.txt(120, y + 44, q[0], F0, B) + t.txt(120, y + 78, q[1], { on: i === 0 ? 2 : q[3], wait: i === 0 ? '@five' : i === 1 ? '@no' : '@different' }) + t.sheet(456, y, 728, 114, { on: q[3], wait: q[4], now: [q[5]] }, '#F6F8FC') + part('<rect x="456" y="' + (y + 10) + '" width="7" height="94" rx="3.5" fill="' + q[6] + '"/>', KP({ on: q[3], wait: q[4] })) + CODE(484, y + (i < 2 ? 44 : 58), q[2], { on: q[3], wait: q[4] }) + (i < 2 ? CODE(484, y + 78, 'Do not guess the data.', { on: q[3], wait: q[4] }) : ''); }).join('');
    s += t.net(820, 330, 1.7, 'm4', { on: 0, off: '2@failed', now: ['1@model', '2@model'] }, 'The model');
    s += t.tag('FAILED: nobody knows', 300, 594, { on: 6, now: ['6@nobody'], wait: '@failed' }) + t.tag('No record: a real answer', 700, 594, { on: 5, now: ['5@bank'], wait: '@bank' });
    return { s: s };
  };

  // step 5: the list of the calls
  S[5] = function () {
    var s = '', X = 700, W = 484;
    s += t.sheet(96, 112, 560, 210, { on: 0, now: ['1@model'] }) + t.net(196, 206, .9, 'm5', { on: 0, now: ['1@model', '4@model'] }, 0) + t.txt(196, 302, 'The model', F0, BM) + t.txt(312, 166, 'A new call', F0, B) + part('<rect class="hl" x="306" y="186" width="334" height="66" rx="12"/><rect x="312" y="192" width="322" height="54" rx="9" fill="#DCE5F4"/>', KP({ on: 1, now: ['3@same'], wait: '@policy' })) + CODE(326, 226, 'get_policy late-fees', { on: 1, wait: '@policy' }) + t.tag('Not run', 380, 288, { on: 3, now: ['3@not'], wait: '@not' });
    s += t.paper(X, 112, W, 334, 'Calls with a result', TEAL, { on: 0, now: ['2@list'] }) + ['get_payment PAY-302', 'get_bill BILL-702', 'get_policy late-fees'].map(function (q, i) { var y = 222 + i * 70, o = { on: 0, now: i === 2 ? ['3@same'] : [] }; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 34) + '" width="' + (W - 24) + '" height="52" rx="8"/><path class="rule" d="M' + (X + 24) + ',' + (y + 24) + ' h' + (W - 48) + '"/>', KP(o)) + CODE(X + 28, y, q, o) + t.ok(X + W - 40, y - 8, { on: 2, wait: L(2, '@list') + i * 220 }); }).join('') + t.ar('M648,220 C676,220 662,354 676,354', [688, 354], { on: 3, wait: '@same' });
    s += t.win(96, 360, 560, 236, 'What the model reads', 'chat', { on: 3, wait: 0, now: ['4@tells'] }) + ['Not run: you already made', 'this exact call.', 'Use the earlier result,', 'and write the report.'].map(function (q, i) { return CODE(122, 444 + i * 36, q, { on: i < 2 ? 3 : 4, wait: i < 2 ? '@not' : '@earlier' }); }).join('');
    s += t.card(X, 490, W, ['Is this text enough?', 'Make a guess'], { on: 5, now: ['5@guess', '6@text'], wait: '@guess' }, NAVY);
    return { s: s, go: { 1: function (mv) { if (mv) k.pulse('m5', mv, [L(1, '@model')]); } } };
  };

  // step 6: no tools any more
  S[6] = function () {
    var s = '', T = ['get_customer', 'get_payment', 'get_bill', 'get_return_code', 'get_policy'];
    s += t.sheet(96, 112, 300, 250, { on: 0, now: ['1@ask'] }) + t.txt(120, 154, 'Repeats', F0, B) + [0, 1].map(function (i) { return part('<circle cx="' + (186 + i * 120) + '" cy="236" r="42" fill="' + (i ? NAVY : CB) + '"/><g>' + text(186 + i * 120, 248, String(i + 1), { a: 'middle', s: 'font-size:34px;font-weight:650;fill:#fff' }) + '</g>', KP({ on: 2, wait: L(2, '@two') + i * 400 })); }).join('') + part('<circle cx="186" cy="236" r="42" fill="none" stroke="#C3CAD8" stroke-width="2" stroke-dasharray="8 7"/><circle cx="306" cy="236" r="42" fill="none" stroke="#C3CAD8" stroke-width="2" stroke-dasharray="8 7"/>', KP({ on: 0, off: '2@two' })) + t.txt(246, 332, 'The same call', F0, M);
    s += t.paper(436, 112, 360, 368, 'The tools of the model', TEAL, { on: 0, now: ['2@tools'] }) + T.map(function (q, i) { var y = 214 + i * 50; return CODE(496, y, q, { on: 0 }) + t.ok(466, y - 7, { on: 0, off: '2@away' }) + t.no(466, y - 7, { on: 2, wait: L(2, '@away') + i * 90 }); }).join('') + t.tag('No tools', 616, 450, { on: 3, now: ['3@only'], wait: 0 });
    s += t.sheet(836, 112, 348, 368, { on: 0, now: ['3@model'] }) + t.net(1010, 206, .95, 'm6', { on: 0, now: ['1@model', '3@model'] }, 0) + t.txt(1010, 312, 'The model', F0, BM) + t.ar('M1010,326 V362', [1010, 374], { on: 3, wait: '@write' }, NAVY, { a: 90 }) + part('<rect x="916" y="388" width="188" height="66" rx="10" fill="#DCE5F4" stroke="' + CB + '" stroke-width="1.6"/>' + text(1010, 430, 'The report', BM), KP({ on: 3, wait: '@report' }));
    s += t.sheet(96, 396, 300, 84, { on: 0, now: ['1@third'] }, '#F6F8FC') + t.txt(246, 446, 'A third time?', { on: 1, wait: '@third' }, BM);
    s += t.sheet(96, 514, 1088, 84, { on: 0, now: ['4@failed'] }, '#F6F8FC') + t.txt(120, 564, 'A call that failed', F0, B) + t.ar('M326,558 H376', [388, 558], { on: 4, wait: '@run' }) + t.txt(408, 564, 'can run again: a second try can work', { on: 4, wait: '@run' }) + t.ok(850, 556, { on: 4, wait: '@work' });
    return { s: s, go: { 3: function (mv) { if (mv) k.pulse('m6', mv, [L(3, '@model')]); } } };
  };

  // step 7: the trace
  S[7] = function () {
    var s = '', X = 96, W = 640;
    s += t.win(X, 112, W, 486, 'The trace of one run', 'code', { on: 0, now: ['1@run'] });
    s += [['call 1: 1119 tokens', 2, '@first', 196, 1], ['  get_customer CUS-202', 2, '@six', 228], ['  get_payment PAY-302', 2, '@six', 258], ['  get_bill BILL-100  FAILED', 2, '@bills', 288], ['  get_return_code R01', 2, '@six', 318], ['  get_policy (2 texts)', 2, '@six', 348], ['call 2: 1618 tokens', 3, '@second', 396, 1], ['  get_bill BILL-702', 3, '@right', 428], ['call 3: 1734 tokens', 4, '@third', 476, 1], ['call 4: 1394 tokens', 5, '@fourth', 524, 1]].map(function (q) { return (q[4] ? part('<rect class="hl" x="' + (X + 14) + '" y="' + (q[3] - 25) + '" width="' + (W - 28) + '" height="38" rx="7"/>', KP({ on: 0, now: [q[1] + q[2]] })) : '') + CODE(X + 28, q[3], q[0], { on: q[1], wait: q[2] }); }).join('') + t.note(X + 28, 574, 'One case, shortened. The model: qwen3.5:4b', F0);
    s += [['1', 'Six things', 'one bill does not exist', 2, '@six', '2@six'], ['2', 'The right bill', 'now it has all the data', 3, '@right', '3@bill'], ['3', 'Two repeats', 'neither of them runs', 4, '@again', '4@neither'], ['4', 'No tools', 'the model writes the report', 5, '@no', '5@report']].map(function (q, i) { var y = 112 + i * 98; return t.sheet(776, y, 408, 84, { on: 0, now: [q[5]] }) + part('<circle cx="816" cy="' + (y + 42) + '" r="20" fill="#DCE5F4"/>' + text(816, y + 50, q[0], BM), F0) + t.txt(852, y + 36, q[1], { on: q[3], wait: q[4] }, B) + t.txt(852, y + 66, q[2], { on: q[3], wait: L(q[3], q[4], 700) }); }).join('');
    s += t.sheet(776, 510, 408, 88, { on: 0, now: ['6@ends'] }, '#F8ECE8') + t.txt(800, 546, 'A clean end', F0, B) + t.ok(1140, 538, { on: 6, wait: '@clean' }) + t.txt(800, 580, 'The right report', F0, B) + t.no(1140, 572, { on: 6, wait: '@wrong' });
    return { s: s };
  };
})();
