/* Steps 1 to 7: the five parts, the new flat, the pairs, one message, the trace line, the test, the seed. */
(function () {
  var k = KIT, S = k.S, t = k.h7, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, L = t.L, G = t.G, BAD = t.BAD, ZOE = k.CAST.Zoe, MID = { a: 'middle' }, MB = { a: 'middle', s: 'font-weight:650' };
  var PB = ['#DCE5F4', '#8DA3C4'], PG = ['#E6EFE6', GREEN], PR = ['#F4E2DD', RED], PW = ['#fff', '#AEB8CB'];

  S[1] = function () {
    var s = '', n = ['Fake data', 'Router', 'Answers', 'Tools', 'Trace'], X = 440, y = function (i) { return 150 + i * 72; };
    s += t.who(ZOE, 160, 470, 1.8, { on: 0, now: ['1@zoe', '5@she'] }, {}, 'Zoe') + part('<path d="M' + X + ',520 H1160" stroke="#8793AC" stroke-width="2.4"/><path d="M0,0 L-15,-8 L-11,0 L-15,8 Z" transform="translate(1176 520)" fill="#8793AC"/>' + text(X, 556, 'Start'), KP({ on: 0 }));
    s += n.map(function (q, i) { var w = L(2, '@five') + i * 260; return t.txt(296, y(i) + 38, q, { on: 0, now: i === 0 ? ['2@data'] : i === 1 ? ['2@router'] : i === 4 ? ['2@trace'] : [] }, B) + part('<rect class="hl" x="' + (X - 5 + i * 126) + '" y="' + (y(i) - 1) + '" width="132" height="62" rx="12"/><rect x="' + (X + i * 126) + '" y="' + (y(i) + 4) + '" width="122" height="52" rx="8" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.6"/>', KP({ on: 2, wait: w, now: i === 0 ? ['3@finish'] : i === 1 ? ['3@next'] : [] })) + t.no(X + 61 + i * 126, y(i) + 30, { on: 5, wait: L(5, '@fail') + i * 130 }); }).join('');
    s += part('<path d="M1090,130 V520" stroke="' + RED + '" stroke-width="3" stroke-dasharray="8 7"/>', KP({ on: 4, wait: '@first' })) + t.tag('First full run', 1090, 556, { on: 4, now: ['4@full'], wait: '@first' }) + t.tag('Which part comes first?', 640, 612, { on: 6, now: ['6@which', 7], wait: 0 });
    return { s: s };
  };

  var R = { x: 402, y: 424, f: 1.42 };
  S[2] = function () {
    var a = function (u, v, z) { return t.at(R, u, v, z || 0); }, m = a(-82, 22), b = a(58, -12), top = a(58, -12, 27), z = a(4, -44), l = a(-46, 52), X = 770, W = 414, P = PRO;
    var s = t.pic('NewFlat', R.x, R.y, R.f, { on: 0 }) + t.pic('Mattress', m[0], m[1], R.f, { on: 3, now: ['3@mattress'], wait: '@mattress', off: '5@bed' }, {}, [52, 25]) + t.pic('Mattress', m[0], m[1], R.f, { on: 5, now: ['5@bed'], wait: '@bed' }, { bed: 1 }, [52, 25]);
    s += t.pic('FloorLamp', l[0], l[1], 1.3, { on: 3, wait: 0 }) + t.pic('MoveBox', b[0], b[1], 1.35, { on: 3, now: ['3@box'], wait: '@box', off: '5@table' }, {}, [44, 21]) + t.pic('KitchenTable', b[0], b[1], 1.25, { on: 5, now: ['5@table'], wait: '@table' }, {}, [52, 25]) + t.pic('Kettle', b[0], b[1] - 44, 1.2, { on: 3, now: ['3@kettle'], wait: '@kettle' });
    s += part(k.halo(z[0], z[1], 38, 18) + draw('Figure', z[0], z[1], 1.38, ZOE), KP({ on: 0, now: ['1@zoe', '2@she'] })) + t.tag('Zoe', z[0], z[1] + 40, { on: 0, now: ['1@zoe'] });
    s += t.paper(X, 116, W, 230, 'The first evening', '#84749B', { on: 1, wait: '@first', now: ['1@first'] }) + [['Eat', '@eat', '@box'], ['Read', '@read', '@made'], ['Sleep', '@sleep', '@mattress']].map(function (q, i) { return t.txt(X + 26, 216 + i * 46, q[0], { on: 2, wait: q[1] }) + t.ok(X + W - 44, 208 + i * 46, { on: 3, wait: q[2] }); }).join('') + t.tag('Not nice, but it works', X + W / 2, 384, { on: 4, now: ['4@worked'], wait: '@nothing' });
    s += t.paper(X, 420, W, 176, 'One thing at a time', GREEN, { on: 5, wait: 0, now: ['5@one'] }) + t.txt(X + 26, 520, '1  A real bed', { on: 5, wait: '@bed' }) + t.txt(X + 26, 566, '2  A real table', { on: 5, wait: '@table' }) + t.txt(X + W - 26, 566, 'still works', { on: 6, wait: '@still' }, Object.assign({ a: 'end' }, G));
    return { s: s };
  };

  S[3] = function () {
    var s = t.txt(290, 132, 'The new flat', { on: 0 }, B) + t.txt(740, 132, 'The helper', { on: 0 }, B), rows = [['The whole evening', 'One full run, message to answer', 2, '@run', '@evening', PB], ['The box', 'A stub: one fixed answer', 3, '@stub', '@box', PR], ['The real table', 'The real code', 4, '@code', '@table', PG], ['A flat that works', 'The walking skeleton', 5, '@walking', '@version', PB]];
    rows.forEach(function (q, i) {
      var y = 208 + i * 116, x = 176, pic = i === 0 ? '<circle cx="' + x + '" cy="' + y + '" r="34" fill="#46536E"/><path d="M' + (x + 8) + ',' + (y - 22) + ' a22,22 0 1 0 12,34 a18,18 0 0 1 -12,-34 Z" fill="#E6E8EE"/>' : i === 1 ? draw('MoveBox', x, y + 20, 1.05, {}) : i === 2 ? draw('KitchenTable', x, y + 22, .95, {}) : draw('NewFlat', x, y + 10, .3, {});
      s += part(pic, KP({ on: 0 })) + t.block(290, y - 30, 280, 60, q[0], '#fff', '#AEB8CB', { on: 0, now: [q[2] + q[4]] }) + t.ar('M590,' + y + ' H702', [716, y], { on: q[2], wait: Math.max(L(q[2], q[3]), L(q[2], q[4])) + 150 }) + t.block(740, y - 30, 444, 60, q[1], q[5][0], q[5][1], { on: q[2], wait: q[3], now: [q[2] + q[3]] });
    });
    return { s: s };
  };

  S[4] = function () {
    var s = '', py = [150, 246, 342];
    s += part(k.msg(96, 236, ['When does', 'AutoPay run?'], { fill: '#DCE5F4' }).s, KP({ on: 2, wait: '@when' })) + t.ar('M276,274 H318', [330, 274], { on: 3, wait: '@router' }) + t.net(420, 274, .95, 'r4', { on: 0, now: ['3@router'] }, 'Router');
    s += ['policy', 'account', 'other'].map(function (q, i) { return t.block(590, py[i], 180, 64, q, i ? '#fff' : '#DCE5F4', i ? '#AEB8CB' : '#8DA3C4', { on: 0, now: i ? [] : ['3@policy', '4@path'] }); }).join('') + t.ar('M512,274 H540 V182 H564', [576, 182], { on: 4, wait: '@picks' });
    s += t.paper(830, 118, 354, 184, 'The policy stub', '#84749B', { on: 0, now: ['4@stub'] }) + part(k.mono(856, 210, 'policy_stub()'), KP({ on: 0 })) + t.txt(856, 246, 'Policy answers arrive', { on: 4, wait: '@fixed' }) + t.txt(856, 280, 'when you add RAG.', { on: 4, wait: '@fixed' }) + t.ar('M780,182 H804', [816, 182], { on: 4, wait: '@stub' });
    s += t.paper(96, 436, 1088, 158, 'traces.jsonl', '#5E9698', { on: 0, now: ['5@trace'] }) + t.line(108, 528, 1064, '{"route": "other", "message": "Write me a poem", "ms": 131}', { on: 0 }) + t.line(108, 572, 1064, '{"route": "policy", "message": "When does AutoPay run?", "ms": 147}', { on: 5, wait: '@writes', now: ['5@line'] }) + t.ar('M1007,316 V414', [1007, 426], { on: 5, wait: '@writes' }, NAVY, { a: 90 }) + t.note(1184, 628, 'Example times', { on: 0 }, 'end');
    s += t.tag('Through the whole helper', 480, 624, { on: 6, now: ['6@whole'], wait: '@through' }) + t.tag('One turn', 162, 136, { on: 0, now: ['1@turn'] });
    return { s: s, go: { 3: function (mv) { if (mv) k.pulse('r4', mv, [L(3, '@router')]); } } };
  };

  S[5] = function () {
    var s = '', W = 840, l = ['BILL-1003  Northside Gas: $38.89, due 2027-02-12', 'BILL-1001  City Power: $235.07, due 2027-02-18', 'BILL-1002  Metro Water: $62.18, due 2027-02-28'];
    s += t.win(96, 112, W, 284, 'helper.main', 'code', { on: 0 }) + t.line(108, 196, W - 24, 'you> my card is 4242 4242 4242 4242, what do I owe?', { on: 1, wait: '@puts', now: ['1@card'] }) + t.line(108, 240, W - 24, '[account, 147 ms]', { on: 2, wait: '@account', now: ['2@account'] }) + l.map(function (q, i) { return t.line(108, 284 + i * 40, W - 24, q, { on: 2, wait: L(2, '@three') + i * 200, now: ['2@bills'] }); }).join('');
    s += t.who(ZOE, 1070, 330, 1.5, { on: 0, now: ['1@zoe'] }, { pose: 'phone' }, 'Zoe');
    s += t.paper(96, 408, 1088, 178, 'traces.jsonl', '#5E9698', { on: 0, now: ['3@trace', '5@log'] }) + t.line(108, 496, 1064, '{"route": "policy", "message": "When does AutoPay run?", "ms": 152}', { on: 0 }) + t.line(108, 534, 1064, '{"route": "account", "message": "my card is [CARD], what do I owe?",', { on: 3, wait: '@trace', now: ['4@mark'] }) + part(k.mono(120, 570, ' "ms": 147, "tools": ["sql: unpaid bills"]}'), KP({ on: 3, wait: '@time' }));
    s += t.tag('No full card number in a log', 330, 622, { on: 5, now: ['5@never'], wait: '@never' }) + t.tag('Next: replace one stub at a time', 860, 622, { on: 6, now: ['6@one'], wait: '@replaces' });
    return { s: s };
  };

  S[6] = function () {
    var s = '', X = 660, W = 524;
    s += t.paper(96, 118, 500, 220, 'One test', '#84749B', { on: 0, now: ['2@test', '4@test'] }) + t.txt(122, 226, 'BILL-1004 belongs to u-101', { on: 2, wait: '@which' }, B) + t.ok(560, 218, { on: 2, wait: '@four', off: '4@fails' }) + t.no(560, 218, { on: 4, wait: '@fails' }) + t.txt(122, 296, 'The test passes', { on: 2, wait: '@four', off: '4@fails' }, G) + t.txt(122, 296, 'The test fails', { on: 4, wait: '@fails' }, BAD);
    s += t.paper(X, 118, W, 330, 'Table: bills', '#5E9698', { on: 0, now: ['1@bills', '3@database', '5@data'] }) + ['BILL-1003', 'BILL-1004', 'BILL-1005'].map(function (q, i) { var y = 236 + i * 70, a = ['u-100', 'u-101', 'u-101'][i], b = ['u-102', 'u-100', 'u-101'][i]; return t.row(X, y, W, q, '', { on: 0, now: i === 1 ? ['2@bill', '3@bill'] : [] }) + t.txt(X + W - 26, y, a, { on: 0, off: '3@database' }, Object.assign({ a: 'end' }, B)) + t.txt(X + W - 26, y, b, { on: 3, wait: L(3, '@database') + 250 }, Object.assign({ a: 'end' }, i === 1 ? BAD : B)); }).join('');
    s += t.block(96, 392, 500, 70, 'The code: no line changed', '#E6EFE6', GREEN, { on: 0, now: ['4@code'] }) + t.tag('Built again', 922, 490, { on: 3, now: ['3@again'], wait: '@again' }) + t.tag('Only the data is different', 640, 566, { on: 5, now: ['5@only'], wait: '@only' }) + t.note(1184, 616, 'Example owners', { on: 0 }, 'end');
    return { s: s };
  };

  S[7] = function () {
    var s = '', rows = function (x, title, c, nm, o, now, bad) { return t.paper(x, 118, 230, 290, title, c, { on: o.f || 0, wait: o.fw, now: now }) + nm.map(function (q, i) { return t.txt(x + 26, 226 + i * 62, 'u-10' + i, { on: o.on, wait: o.wait }, { c: 'k' }) + t.txt(x + 204, 226 + i * 62, q, { on: o.on, wait: o.wait }, Object.assign({ a: 'end' }, bad ? BAD : B)); }).join(''); };
    s += t.block(96, 118, 270, 80, 'Faker', '#F1F3F7', '#8793AC', { on: 0, now: ['1@faker'] }) + t.block(96, 250, 270, 80, 'Seed: 4321', '#DCE5F4', '#8DA3C4', { on: 2, now: ['2@seed', '3@seed', '6@seed'], wait: '@seed' }) + t.ar('M380,264 H422', [434, 264], { on: 3, wait: '@run' });
    s += rows(450, 'Run 1', '#5E9698', ['Dana', 'Luis', 'Mia'], { on: 1, wait: '@names' }, ['3@run']) + rows(702, 'Run 2', '#5E9698', ['Dana', 'Luis', 'Mia'], { f: 3, fw: 0, on: 3, wait: '@same#2' }, ['3@run']) + rows(954, 'New version', RED, ['Ruth', 'Omar', 'Dana'], { f: 4, fw: 0, on: 4, wait: '@names' }, ['4@version'], 1);
    s += t.tag('The same', 691, 446, { on: 3, now: ['3@same'], wait: '@same#2' }) + t.tag('Other names', 1069, 446, { on: 4, now: ['4@other'], wait: '@other' });
    s += t.paper(96, 486, 560, 116, 'pyproject.toml', '#84749B', { on: 0, now: ['5@project'] }) + t.line(108, 576, 536, 'faker', { on: 0, off: '5@pins' }) + t.line(108, 576, 536, 'faker==40.43.0', { on: 5, wait: '@pins', now: ['5@version'] }) + t.tag('Seed + version = the same data', 940, 546, { on: 6, now: ['6@same'], wait: '@together' }) + t.note(1184, 616, 'Example names', { on: 1, wait: '@names' }, 'end');
    return { s: s };
  };
})();
