/* Steps 9 to 15: the repair, the code, the second trace, the card number, the week, the limit, the takeaway. */
(function () {
  var S = KIT.S, k = KIT, t = k.p1, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, at = t.at, RED = t.RED, R = t.HALL2, bold = t.bold;

  S[9] = function () {
    var s = t.thing('FlatHall', R, 0, 0, { on: 0 }), m = at(R, -28, 48), x = 520, w = 660;
    s += part(k.halo(m[0], m[1], 34, 16) + draw('ParcelBox', m[0], m[1] - 1, 1.02, { flat: 1 }), KP({ on: 1, now: ['1@parcel'], wait: '@parcel' })) + t.tom(R, 62, 14, { on: 0, now: ['1@tom'] }, { pose: 'phone', flip: 1 });
    s += t.paper(85, 420, 390, 128, 'Account in the web shop', '#8793AC', { on: 0, now: ['1@account'] }) + t.row(85, 519, 390, [[111, 'Address']], { on: 0, now: ['1@address'] }) + part(text(449, 519, 'Lakeside', { a: 'end', s: bold }), KP({ on: 0, off: '1@address' })) + part(text(449, 519, 'Brookfield', { a: 'end', s: bold }), KP({ on: 1, wait: '@address+450' })) + t.mark(312, 510, 'ok', { on: 1, wait: '@address+800' });
    s += t.paper(x, 112, w, 128, 'Texts of the bot', '#8793AC', { on: 2, now: ['2@company'], wait: '@company' });
    s += t.row(x, 211, w, [[x + 26, 'late-fees-2025.md'], [x + w - 26, 'The late fee is $25 …', bold, 'end']], { on: 2, off: '2@puts', now: ['2@page'], wait: '@company' }, 1) + t.row(x, 211, w, [[x + 26, 'late-fees.md'], [x + w - 26, 'The late fee is $30.', bold, 'end']], { on: 2, now: ['2@new', '4@page'], wait: '@puts+450' });
    s += part(arrow('M850,246 V268', [850, 280], NAVY, { a: 90 }), { on: 3, cls: 'draw keep', wait: '@asked' });
    s += t.paper(x, 288, w, 222, 'Trace 2eeb80485be2', NAVY, { on: 3, now: ['3@asked'], wait: '@asked' });
    s += [['Question', "what's the late fee now?", 3, '@question', ['3@question']], ['Search', 'late-fees.md: The late fee is $30.', 4, '@search', ['4@search']], ['Reply', 'The current late fee is $30.', 4, '@bot', ['4@thirty']]].map(function (q, i) { return t.row(x, 392 + i * 46, w, [[x + 26, q[0], 'fill:#5A6884'], [x + 150, q[1], bold]], { on: q[2], now: q[4], wait: q[3] }); }).join('');
    s += t.mark(x + w - 34, 476, 'ok', { on: 4, wait: '@thirty+300' }) + t.note(x + w, 540, 'Second real run on our computer', { on: 3, wait: '@question' }, 'end');
    s += part(label(0, 596, 'New test: the answer must say $30', null, { left: x, icon: 'code' }), { on: 5, now: ['5@tests'], wait: '@tests' });
    return { s: s };
  };

  S[10] = function () {
    var x = 85, w = 470, s = t.paper(x, 112, w, 412, 'bot.py', '#8793AC', { on: 1, wait: '@code' }), X = 660, W = 520;
    var F = [['"invoke_agent"', 'def answer(question):'], ['"chat"', 'def rewrite(question):'], ['"retrieval"', 'def search(question):'], ['"chat"', 'def write(question, found):']];
    F.forEach(function (q, i) {
      var y = 204 + i * 84;
      s += part(k.hi(x + 12, y, w - 24) + k.mono(x + 26, y + 8, '@traced(' + q[0] + ')'), KP({ on: 2, now: i === 2 ? ['2@mark', '3@mark'] : ['2@mark'], wait: '@mark+' + i * 200 }));
      s += part(k.hi(x + 12, y + 38, w - 24) + k.mono(x + 26, y + 46, q[1]), KP({ on: 1, now: i === 2 ? ['2@function', '3@function', '5@inside'] : i === 0 ? ['2@function', '5@another'] : ['2@function'], wait: '@code' }));
    });
    s += part(arrow('M568,391 H634', [648, 391], NAVY), { on: 3, cls: 'draw keep', wait: '@opens' });
    s += t.paper(X, 112, W, 412, 'One line of the trace', NAVY, { on: 3, now: ['3@span'], wait: '@opens' });
    s += [['Name', 'retrieval search', 3, '@span'], ['Start', '11:55:57', 3, '@span+400'], ['Time', '25 ms', 4, '@time'], ['Status', 'ok', 4, '@status'], ['Result', 'late-fees-2025.md …', 4, '@result'], ['Under', 'answer', 5, '@under']].map(function (q, i) { return t.row(X, 218 + i * 54, W, [[X + 26, q[0], 'fill:#5A6884'], [X + 150, q[1], bold]], { on: q[2], now: [q[2] + q[3].split('+')[0]], wait: q[3] }); }).join('');
    s += part(label(0, 580, 'OpenTelemetry: the open standard for traces', null, { left: 85 }), { on: 6, now: ['6@standard'], wait: '@open' }) + t.note(1180, 556, 'Shortened from our test', { on: 3, wait: '@span' }, 'end');
    return { s: s };
  };

  S[11] = function () {
    var x = 85, w = 640, s = t.paper(x, 112, w, 300, 'Trace b0a099ce7a6e', NAVY, { on: 1, now: ['1@trace'], wait: '@second' }), ry = [226, 292, 358], D = [['The full answer', '353 ms', 'ok', 1, '@trace', []], ['Tool: find the payment', '0 ms', 'error', 3, '@tool', ['3@tool', '6@error']], ['Model: write the reply', '352 ms', 'ok', 4, '@model', ['4@model']]];
    D.forEach(function (q, i) {
      var y = ry[i], bad = i === 1;
      if (i) s += part(t.elbow(x + 42, i === 1 ? ry[0] + 18 : ry[1], y, 18), KP({ on: q[3], wait: q[4] }));
      s += t.row(x, y + 8, w, [[x + 28 + (i ? 42 : 0), q[0], i ? '' : bold], [x + 480, q[1], '', 'end']], { on: q[3], now: q[5], wait: q[4] }, bad, 54) + part('<text x="' + (x + w - 28) + '" y="' + (y + 8) + '" text-anchor="end" style="' + bold + ';fill:' + (bad ? '#A06353' : '#4B7A55') + '">' + q[2] + '</text>', KP({ on: q[3], wait: bad ? '@error' : q[4] }));
    });
    s += part(label(0, 462, 'KeyError: no payment P-9999', [x + w - 60, ry[1] + 16], { right: x + w, from: [x + w - 60, 442] }), { on: 3, now: ['3@error', '6@error'], off: 5, wait: '@error' });
    // the user sees only the chat
    s += part('<rect class="hl" x="783" y="105" width="404" height="314" rx="18"/>' + k.win(790, 112, 390, 300, 'Bill company') + k.input(806, 352, 358), KP({ on: 1, now: ['1@user'], wait: '@user' }));
    s += part(k.msg(0, 176, ['When will it post?', 'Payment P-9999'], { right: 1166 }).s, KP({ on: 2, now: [], wait: '@asks' })) + part('<rect class="hl" x="798" y="256" width="374" height="86" rx="14"/>' + k.msg(804, 262, ['It was just posted today', '(12:00 AM).'], { fill: '#F3DFD8' }).s, KP({ on: 5, now: ['5@said', '6@made'], wait: '@said' }));
    s += part(text(85, 470, 'Five runs of the same question', B), KP({ on: 5, wait: '@five' }));
    ['Posted today', 'Date unknown', 'No status', 'Not found', 'Not found'].forEach(function (q, i) { var X = 85 + i * 222; s += part('<rect class="hl' + (i ? '' : ' hbad') + '" x="' + (X - 5) + '" y="487" width="216" height="66" rx="12"/><rect class="sheet" x="' + X + '" y="492" width="206" height="56" rx="9"/>' + text(X + 103, 528, q, { a: 'middle' }), KP({ on: 5, now: i ? [] : ['5@posted'], wait: '@runs+' + i * 160 })); });
    s += part(label(188, 600, 'Made up'), { on: 6, now: ['6@made'], wait: '@made' }) + t.note(1180, 596, 'Real runs, qwen3.5:4b, answers shortened', { on: 5, wait: '@runs' }, 'end');
    return { s: s };
  };

  S[12] = function () {
    var x = 85, w = 1095, y = 206, ry = [318, 380, 442], s = part(t.bub(85, 118, 560, 'Was card 4111 1111 1111 1111 charged twice?'), KP({ on: 2, now: [], wait: '@types' })) + t.note(670, 147, 'A test card, it belongs to nobody', { on: 2, wait: '@number' });
    s += part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="290" rx="14"/>' + k.paper(x, y, w, 276, '', NAVY), KP({ on: 1, now: ['1@trace'], wait: '@trace' }));
    s += [['Span', 111], ['Time', 392], ['Tokens', 512], ['Text', 660]].map(function (q) { return part(text(q[1], y + 52, q[0], { c: 'k' }), KP({ on: 1, wait: '@trace' })); }).join('') + '<path class="rule" d="M111,' + (y + 70) + ' H1154"/>'.replace('<path', '<path');
    [['The full answer', '811 ms', '', 1], ['Tool: find the payment', '0 ms', '', 0], ['Model: write the reply', '810 ms', '72 + 50', 1]].forEach(function (q, i) {
      s += t.row(x, ry[i] + 8, w, [[111, q[0], bold], [392, q[1]], [512, q[2]]], { on: 1, wait: '@save' }, 0, 54);
      if (q[3]) s += part('<rect class="hl hbad" x="650" y="' + (ry[i] - 24) + '" width="516" height="48" rx="8"/>' + text(660, ry[i] + 8, 'Was card 4111 1111 1111 1111 charged …'), KP({ on: 3, off: '5@cover', now: ['3@number'], wait: '@two' })) + part('<rect class="hl" x="650" y="' + (ry[i] - 24) + '" width="516" height="48" rx="8"/>' + text(660, ry[i] + 8, 'Was card [card number] charged …'), KP({ on: 5, now: ['5@save'], wait: '@cover+450' }));
      else s += t.line(660, ry[i] + 8, 'P-1001', { on: 3, wait: '@two' });
    });
    s += part(label(1070, 524, '2 of 3 lines'), { on: 3, off: 5, now: ['3@two'], wait: '@two' });
    s += part('<rect x="380" y="' + (y + 20) + '" width="248" height="246" rx="10" fill="none" stroke="' + GREEN + '" stroke-width="2.4"/>', KP({ on: 4, wait: '@times' })) + part(label(504, 524, 'Safe to save'), { on: 4, now: ['4@safe'], wait: '@safe' });
    s += part(label(0, 524, 'First cover, then save', null, { left: 650 }), { on: 5, now: ['5@cover'], wait: '@first' }) + t.note(85, 600, 'Real run of our test. The covered text is an example.', { on: 3, wait: '@test' });
    return { s: s };
  };

  S[13] = function () {
    var g = [92.6, 92.3, 87.3, 89.3, 90.4, 93.2, 94.7, 78.4], c = [.110, .110, .109, .110, .110, .109, .109, .199], s = '', x0 = 104, d = 78, i;
    s += part(k.paper(790, 118, 390, 210, 'One trace', NAVY) + [0, 1, 2, 3].map(function (i) { return (i ? t.elbow(822, 200 + (i - 1) * 32 + (i === 1 ? 8 : 0), 200 + i * 32, 14) : '') + '<rect x="' + (i ? 844 : 814) + '" y="' + (193 + i * 32) + '" width="' + [250, 190, 60, 130][i] + '" height="14" rx="4" fill="' + (i ? '#8DA3C4' : NAVY) + '"/>'; }).join(''), KP({ on: 1, off: 4, wait: '@trace' })) + part(label(985, 366, 'Explains one answer'), { on: 1, off: 4, now: ['1@explains'], wait: '@explains' }) + part(label(985, 424, '400 answers each day'), { on: 1, off: 4, now: ['1@thousands'], wait: '@thousands' });
    s += part(text(x0, 142, 'Good answers of 100', B) + '<path d="M' + (x0 - 6) + ',330 h636" stroke="#8793AC" stroke-width="1.8"/>', KP({ on: 2, wait: '@share' })) + part(text(x0, 400, 'Cost of one answer, in cents', B) + '<path d="M' + (x0 - 6) + ',560 h636" stroke="#8793AC" stroke-width="1.8"/>', KP({ on: 2, wait: '@cost' }));
    for (i = 0; i < 8; i++) {
      var X = x0 + i * d, h = g[i] * 1.4, H = c[i] * 520, bad = i === 7;
      s += part('<rect x="' + X + '" y="' + (330 - h) + '" width="52" height="' + h + '" rx="4" fill="' + (bad ? RED : '#8DA3C4') + '"/>' + text(X + 26, 330 - h - 10, String(Math.round(g[i])), { a: 'middle', s: bad ? bold : '' }), KP({ on: bad ? 3 : 2, now: bad ? ['3@falls'] : [], wait: bad ? '@falls' : '@share+' + i * 90 }));
      s += part('<rect x="' + X + '" y="' + (560 - H) + '" width="52" height="' + H + '" rx="4" fill="' + (bad ? RED : '#A9B5CD') + '"/>' + text(X + 26, 560 - H - 10, c[i].toFixed(2), { a: 'middle', s: bad ? bold : '' }), KP({ on: bad ? 3 : 2, now: [], wait: bad ? '@eight' : '@cost+' + i * 90 }));
      s += part(text(X + 26, 588, (i ? '' : 'Day ') + (i + 1), { a: 'middle', c: 'k' }), KP({ on: 2, wait: '@day' }));
    }
    s += t.note(x0, 634, 'Made-up week of our exercise', { on: 2, wait: '@count' });
    s += t.paper(790, 118, 390, 178, 'Alert, day 8', RED, { on: 4, now: ['4@alert'], wait: '@alert' }) + t.row(790, 222, 390, [[816, 'Good answers'], [1154, '-13 points', bold, 'end']], { on: 4, wait: '@tells' }) + t.row(790, 268, 390, [[816, 'Cost'], [1154, '+82 %', bold, 'end']], { on: 4, wait: '@changed' });
    s += part(arrow('M985,304 V334', [985, 346], NAVY, { a: 90 }), { on: 5, cls: 'draw keep', wait: '@open' }) + t.paper(790, 354, 390, 226, 'Traces of day 8', NAVY, { on: 5, now: ['5@traces'], wait: '@traces' });
    s += ['First trace', 'Second trace', 'Third trace'].map(function (q, i) { return t.row(790, 458 + i * 46, 390, [[850, q]], { on: 5, now: ['5@read'], wait: '@traces+' + (i * 160) }); }).join('') + part(arrow('M824,438 V550', [824, 564], NAVY, { a: 90 }), { on: 5, cls: 'draw keep', wait: '@top' });
    return { s: s };
  };

  S[14] = function () {
    var s = '', y = 190, n = function (x, Y, w, q, o, dash) { return part('<rect class="hl" x="' + (x - w / 2 - 5) + '" y="' + (Y - 27) + '" width="' + (w + 10) + '" height="54" rx="11"/><rect class="sheet" x="' + (x - w / 2) + '" y="' + (Y - 22) + '" width="' + w + '" height="44" rx="8"' + (dash ? ' style="stroke:#8793AC;stroke-width:2;stroke-dasharray:6 5;fill:#FBFAF7;filter:none"' : '') + '/>' + text(x, Y + 8, q, { a: 'middle' }), KP(o)); };
    var P = [[190, 'Shop'], [470, 'Depot'], [760, 'Van'], [1050, 'Door']];
    s += part(draw('PackTable', 190, y, 1.2, {}) + draw('ParcelBox', 190, y - 34, 1.2, { flat: 1 }), KP({ on: 1, wait: '@parcel' })) + part(draw('SortBelt', 470, y, .9, {}), KP({ on: 1, wait: '@parcel' })) + part(draw('PostVan', 760, y, 1.05, {}), KP({ on: 1, wait: '@parcel' })) + part(draw('HomeHouse', 1050, y + 10, .85, { tone: 'teal', flats: 1 }), KP({ on: 1, wait: '@parcel' }));
    s += [[262, 358], [582, 684], [832, 990]].map(function (q, i) { return part(arrow('M' + q[0] + ',' + y + ' H' + (q[1] - 14), [q[1], y], NAVY), { on: 2, cls: 'draw keep', wait: '@line+' + i * 350 }); }).join('') + part(label(0, 276, 'One line', null, { left: 96 }), { on: 2, now: ['2@line'], wait: '@line' });
    var W = NAVY, br = function (d, tip, o) { return part(arrow(d, tip, W, { a: 90 }), Object.assign({ cls: 'draw keep' }, o)); };
    s += n(640, 346, 180, 'Question', { on: 3, now: ['3@question'], wait: '@question' });
    s += br('M600,374 V404 H400 V426', [400, 440], { on: 3, wait: '@two' }) + br('M680,374 V404 H880 V426', [880, 440], { on: 3, wait: '@two+200' }) + n(400, 468, 200, 'Search', { on: 3, now: ['3@others'], wait: '@two+300' }) + n(880, 468, 240, 'Model call', { on: 3, now: ['3@others'], wait: '@two+500' });
    s += [[290, 'Rules'], [510, 'Bills']].map(function (q, i) { return br('M' + (i ? 440 : 360) + ',496 V526 H' + q[0] + ' V548', [q[0], 562], { on: 3, wait: '@start+' + i * 200 }) + n(q[0], 590, 170, q[1], { on: 3, now: ['3@more'], wait: '@start+' + (300 + i * 200) }); }).join('') + br('M880,496 V548', [880, 562], { on: 3, wait: '@start+400' }) + n(880, 590, 240, 'Tool: payment', { on: 3, now: ['3@more'], wait: '@start+700' });
    s += part(label(0, 346, 'A tree', null, { left: 96 }), { on: 4, now: ['4@tree'], wait: '@tree' });
    s += part(arrow('M1006,468 H1026', [1040, 468], '#8793AC', {}), { on: 5, cls: 'draw keep', wait: '@only' }) + n(1112, 468, 136, 'No mark', { on: 5, now: ['5@marked'], wait: '@only' }, 1) + part(label(1092, 540, 'Not in the trace'), { on: 5, now: ['5@marked'], wait: '@marked' });
    return { s: s };
  };

  S[15] = function () {
    var s = '', T = [['1', 'Take one wrong answer of your bot', 1, '@take'], ['2', 'Write each step: in and out', 2, '@write'], ['3', 'Stop at the first wrong line', 3, '@stop']];
    T.forEach(function (q, i) { var y = 190 + i * 104; s += part('<rect class="hl" x="85" y="' + (y - 34) + '" width="520" height="68" rx="10"/><circle cx="118" cy="' + y + '" r="17" fill="#E6ECF6"/>' + text(118, y + 8, q[0], { a: 'middle', s: bold }) + text(152, y + 8, q[1]), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })); });
    s += part(k.msg(0, 128, ["what's the late fee now?"], { right: 1166 }).s, KP({ on: 1, wait: '@wrong' })) + part(k.msg(720, 188, ['The late fee is $25 …'], { fill: '#F3DFD8' }).s, KP({ on: 1, wait: '@answer' }));
    s += [['Write the question again', 0], ['Find the texts', 1], ['Write the reply', 2]].map(function (q, i) { var y = 262 + i * 104; return t.card(720, y, 380, 84, { on: 2, now: i === 1 ? ['3@first'] : [], wait: '@each+' + i * 250 }, i === 1 ? RED : NAVY) + t.line(744, y + 34, q[0], { on: 2, wait: '@each+' + i * 250 }, bold) + part('<path d="M744,' + (y + 60) + ' h120" stroke="#A7B0C2" stroke-width="4" stroke-linecap="round"/>', KP({ on: 2, wait: '@went' })) + part('<path d="M896,' + (y + 60) + ' h150" stroke="#8DA3C4" stroke-width="4" stroke-linecap="round"/>', KP({ on: 2, wait: '@came' })); }).join('');
    s += part(arrow('M690,268 V' + (408 - 20), [690, 408], NAVY, { a: 90 }), { on: 3, cls: 'draw keep', wait: '@top' }) + t.mark(1132, 304, 'ok', { on: 3, wait: '@top+500' }) + t.mark(1132, 408, 'bad', { on: 3, wait: '@first' });
    return { s: s };
  };
})();
