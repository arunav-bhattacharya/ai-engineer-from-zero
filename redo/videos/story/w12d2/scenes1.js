/* Steps 1 to 9: the plan, the layers, three messages, the bank, workflow and agent, the small agent, the large payment. */
(function () {
  var k = KIT, S = k.S, t = k.w, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, ZOE = t.ZOE;
  // an empty place that a card fills later
  var hole = t.hole = function () { return ''; };

  // step 1
  S[1] = function () {
    var X = 668, s = t.person(ZOE, 166, 440, 1.7, { on: 0, now: ['1@zoe', '3@she'] }, {}, 'Zoe') + t.paper(276, 112, 356, 300, 'The helper', '#5E9698', { on: 0, now: ['1@helper'] });
    s += [['Answer questions', '@questions'], ['Look up bills', '@bills'], ['Prepare a payment', '@payment']].map(function (q, i) { return t.row(276, 216 + i * 68, 356, q[0], '', { on: 2, now: ['2' + q[1]], wait: q[1] }); }).join('');
    s += t.paper(X, 112, 516, 300, 'Built on the first day', '#8793AC', { on: 3, now: ['3@first'], wait: '@she' }) + t.win(X, 112, 516, 300, 'Bill payment app', 'chat', { on: 0, off: '3@she', now: ['1@app'] }) + t.ask(X + 496, 186, ['What is the late fee?'], { on: 0, off: '3@she' }) + t.ask(X + 496, 256, ['Pay my electric bill.'], { on: 0, off: '3@she' }) + t.answer(X + 20, 326, ['How can I help?'], { on: 0, off: '3@she' });
    s += ['Policy docs', 'Guardrails', 'Router', 'Cache', 'Agent', 'Payments'].map(function (q, i) { var x = X + 20 + (i % 2) * 244, y = 176 + (i >> 1) * 76; return hole(x, y, 232, 62) + t.box(x, y, 232, 62, 0, q, { on: 3, wait: L(3, '@wants') + i * 220 }); }).join('');
    s += hole(276, 470, 356, 80) + hole(690, 470, 472, 130) + t.v(926, 424, 470, { on: 4, wait: '@test' }) + t.res(806, 484, 'Test run: FAIL', 0, { on: 4, now: ['4@fails'], wait: '@fails' }) + t.tag('Which part broke?', 926, 564, { on: 4, now: ['4@broke', '5@nobody'], wait: '@which' }) + t.box(276, 470, 356, 80, 0, 'Six new parts at once', { on: 5, now: ['5@parts'], wait: '@many' });
    return { s: s, dy: 6 };
  };

  // step 2: the layers
  S[2] = function () {
    var X = 290, W = 560, s = t.person(ZOE, 170, 470, 1.6, { on: 0, now: ['1@zoe'] }, {}, 'Zoe') + t.box(X, 530, W, 64, 'model', 'A model that answers', { on: 0 });
    s += [['1', 'Context: the policy docs', 2, '@context'], ['2', 'Guardrails: checks in and out', 3, '@guardrails'], ['3', 'Router', 4, '@router'], ['4', 'Cache', 4, '@cache'], ['5', 'Write action: moves money', 5, '@write']].map(function (q, i) {
      var y = 446 - i * 84; return hole(X, y, W, 68) + k.part(t.hl(X, y, W, 68) + '<rect x="' + X + '" y="' + y + '" width="' + W + '" height="68" rx="12" fill="' + (i === 4 ? '#F6E9E4' : '#fff') + '" stroke="' + (i === 4 ? RED : '#C3CAD8') + '" stroke-width="1.8"/>' + k.text(X + 26, y + 42, q[0], { s: t.bold }) + k.text(X + 62, y + 42, q[1], i === 4 || i < 2 ? t.B : t.B), { on: q[2], now: [q[2] + q[3]].concat(i === 4 ? ['6@most'] : []), cls: 'keep', wait: q[3] }) + (i < 4 ? t.ok(X + W - 34, y + 34, { on: q[2], wait: L(q[2], q[3]) + 900 }) : ''); }).join('');
    s += k.part(t.hl(894, 110, 290, 484) + '<rect class="sheet" x="894" y="110" width="290" height="484" rx="14"/>' + k.icon('data', 930, 152, 1.1) + k.text(958, 160, 'Traces', t.B), { on: 0, now: ['7@traces'], cls: 'keep' }) + [0, 1, 2, 3, 4].map(function (i) { return t.txt(924, 570 - i * 66, ['message, answer', '+ policy search', '+ guardrail check', '+ router choice', '+ cache hit'][i], { on: [0, 2, 3, 4, 4][i], wait: [0, '@text', '@out', '@router', '@cache'][i] }); }).join('');
    s += t.tag('From the first day', 1039, 208, { on: 7, now: ['7@first'], wait: '@run' });
    return { s: s, dy: 4 };
  };

  // step 3
  S[3] = function () {
    var s = t.win(96, 112, 500, 480, 'The helper', 'chat', { on: 0, now: ['1@messages'] });
    s += [['How much is the late fee?', 204, '@late'], ['What do I owe?', 326, '@owe'], ['What is the weather today?', 448, '@weather']].map(function (q) { return t.ask(580, q[1], [q[0]], { on: 2, now: ['2' + q[2]], wait: q[2] }) + t.dash(624, q[1] - 2, 150, 56, 'Agent?', { on: 4, now: ['4@agent'], wait: '@each' }, '#8792A8'); }).join('');
    s += t.paper(820, 112, 364, 480, 'What is an agent?', '#A394B8', { on: 0, now: ['3@agent'] }) + t.net(1002, 268, .86, 'n3', { on: 0, now: ['3@model'] }, 'Model') + hole(872, 456, 260, 74) + t.box(872, 456, 260, 74, 'code', 'Tools', { on: 3, now: ['3@tools'], wait: '@tools' });
    s += t.ar('M944,360 V436', [944, 446], { on: 3, wait: '@loop' }, NAVY, { a: 90 }) + t.ar('M1060,446 V370', [1060, 360], { on: 3, wait: L(3, '@loop') + 400 }, NAVY, { a: -90 });
    return { s: s, dy: 6 };
  };

  var PX = 812, PW = 372;
  // step 4: the bank
  S[4] = function () {
    var s = t.place({ greet: { on: 0, now: ['2@greeter'] }, info: { on: 0, now: ['3@information'] }, clerk: { on: 0, now: ['4@clerk'] }, back: { on: 0, now: ['5@office'] }, safe: { on: 0, now: ['5@money'] } }) + t.put('Figure', -36, -44, 0, .9, { on: 0, now: ['1@zoe', '2@her'] }, ZOE, 0, 28) + t.put('Form', 20, 36, 30, .95, { on: 4, now: ['4@form'], wait: '@form' }, {}, 0, 13);
    var g = t.at(-110, -6, 0), i = t.at(-62, 60, 71), c = t.at(12, 60, 73), b = t.at(86, 22, 71);
    s += t.pin(170, 566, 'Greeter', [g[0] + 6, g[1] + 12], { on: 2, now: ['2@greeter'], wait: '@greeter' }) + t.pin(196, 118, 'Information desk', i, { on: 3, now: ['3@desk'], wait: '@information' }) + t.pin(560, 118, 'Account desk', c, { on: 4, now: ['4@desk'], wait: '@account' }) + t.pin(700, 196, 'Back office', b, { on: 5, now: ['5@office'], wait: '@back' });
    s += [['Greeter', 'finds the right desk', 2, '@sends', '@greeter'], ['Information desk', 'reads the printed rules', 3, '@answers', '@information'], ['Account desk', 'fills in a payment form', 4, '@fills', '@account'], ['Back office', 'moves the money', 5, '@moves', '@back']].map(function (q, j) { var y = 112 + j * 122; return k.part(t.hl(PX, y, PW, 106) + '<rect class="sheet" x="' + PX + '" y="' + y + '" width="' + PW + '" height="106" rx="12"/>' + k.text(PX + 24, y + 44, q[0], t.B), { on: q[2], now: [q[2] + q[3]], cls: 'keep', wait: q[4] }) + t.txt(PX + 24, y + 82, q[1], { on: q[2], wait: q[3] }); }).join('');
    return { s: s };
  };

  // step 5: the names of the helper
  S[5] = function () {
    var s = t.place({ greet: { on: 0, now: ['1@greeter'] }, info: { on: 0, now: ['2@information'] }, clerk: { on: 0, now: ['3@account', '7@clerk'] }, back: { on: 0, now: ['4@office'] }, safe: { on: 0, now: ['4@money'] } }) + t.put('Figure', -36, -44, 0, .9, { on: 0, now: ['5@her'] }, ZOE, 0, 28) + t.put('Form', 20, 36, 30, .95, { on: 0, now: ['5@signature'] }, { sign: 1 }, 0, 13);
    var g = t.at(-110, -6, 0), i = t.at(-62, 60, 71), c = t.at(12, 60, 73), b = t.at(86, 22, 71);
    s += t.pin(170, 566, 'Router', [g[0] + 6, g[1] + 12], { on: 1, now: ['1@router'], wait: '@router' }) + t.pin(196, 118, 'Policy path', i, { on: 2, now: ['2@policy'], wait: '@policy' }) + t.pin(560, 118, 'Agent', c, { on: 3, now: ['3@agent'], wait: '@agent' }) + t.pin(700, 196, 'Executor', b, { on: 4, now: ['4@executor'], wait: '@executor' });
    s += [['Greeter', 'router', 1, '@router'], ['Information desk', 'policy path', 2, '@policy'], ['Account desk', 'agent', 3, '@agent'], ['Back office', 'executor', 4, '@executor'], ['Signature', 'approval', 5, '@approval']].map(function (q, j) { var y = 112 + j * 66; return k.part(t.hl(PX, y, PW, 52) + '<rect class="sheet" x="' + PX + '" y="' + y + '" width="' + PW + '" height="52" rx="10"/>' + k.text(PX + 20, y + 34, q[0]), { on: 0, now: [q[2] + q[3]], cls: 'keep' }) + t.txt(PX + PW - 20, y + 34, q[1], { on: q[2], wait: q[3] }, { a: 'end', s: t.bold }); }).join('');
    s += t.box(PX, 456, PW, 62, 0, 'A clerk understands the rules', { on: 7, now: ['7@understands'], wait: '@clerk' }) + t.box(PX, 536, PW, 62, 0, 'A model predicts text', { on: 7, now: ['7@predicts'], wait: '@model' });
    return { s: s };
  };

  // step 6: three paths
  S[6] = function () {
    var X = 400, W = 784, s = t.box(96, 312, 190, 84, 'code', 'Router', { on: 0, now: ['1@software'] });
    s += t.paper(X, 112, W, 156, 'A question about a rule', '#A394B8', { on: 0, now: ['2@rule', '3@workflow'] }) + t.paper(X, 286, W, 194, 'A question about a bill', '#5E9698', { on: 0, now: ['4@bill', '5@agent', '7@agent'] }) + t.sheet(X, 498, W, 92, { on: 0, now: ['6@else'] }) + t.bt(X + 24, 552, 'Everything else', { on: 0 });
    s += t.ar('M300,340 C350,330 340,200 378,196', [390, 195], { on: 2, wait: '@rule' }, NAVY, { a: -4 }) + t.ar('M300,356 H378', [390, 356], { on: 4, wait: '@bill' }) + t.ar('M300,372 C350,380 340,540 378,544', [390, 544], { on: 6, wait: '@everything' }, NAVY, { a: 4 });
    s += [['Search', '@search'], ['Answer', '@answer'], ['Check', '@check']].map(function (q, i) { var x = X + 24 + i * 186; return hole(x, 184, 146, 62) + t.box(x, 184, 146, 62, 0, q[0], { on: 2, now: ['2' + q[1]], wait: q[1] }) + (i < 2 ? t.h(x + 150, x + 182, 215, { on: 2, wait: q[1] + '+300' }) : ''); }).join('') + t.res(X + 602, 192, 'Workflow', 1, { on: 3, now: ['3@workflow'], wait: '@workflow' });
    s += t.net(X + 128, 384, .5, 'n6', { on: 0, now: ['5@model'] }) + t.ar('M' + (X + 196) + ',376 H' + (X + 288), [X + 300, 376], { on: 4, wait: '@steps' }) + t.ar('M' + (X + 300) + ',410 H' + (X + 208), [X + 196, 410], { on: 4, wait: '@data' }, NAVY, { a: 180 }) + hole(X + 312, 358, 200, 68) + t.box(X + 312, 358, 200, 68, 'code', 'Tools', { on: 4, now: ['4@data'], wait: '@steps' }) + t.res(X + 602, 368, 'Agent', 1, { on: 5, now: ['5@agent', '7@agent'], wait: '@agent' });
    s += t.box(X + 250, 514, 220, 60, 0, 'Polite handoff', { on: 6, now: ['6@handoff'], wait: '@handoff' }) + t.txt(X + 496, 552, 'no model call', { on: 6, wait: '@no' });
    return { s: s, dy: 6 };
  };

  // step 7: the small agent
  S[7] = function () {
    var X = 560, W = 624, s = t.paper(96, 112, 420, 330, 'Three tools', '#5E9698', { on: 0, now: ['1@tools'] });
    s += [['Find the bills', 'reads', 2, '@bills'], ['Payment status', 'reads', 2, '@status'], ['Request a payment', 'asks only', 3, '@requests']].map(function (q, i) { return t.row(96, 226 + i * 76, 420, q[0], q[1], { on: i < 1 ? 1 : 1, now: [q[2] + q[3]], wait: L(1, '@three') + i * 260 }, i === 2 ? { s: t.BADT } : {}); }).join('');
    s += t.paper(X, 112, W, 330, 'The loop', '#8793AC', { on: 0, now: ['5@loop'] }) + t.net(X + 130, 268, .9, 'n7', { on: 0, now: ['4@model'] }, 'Model') + t.box(X + 384, 232, 212, 76, 'code', 'Code', { on: 0, now: ['4@code', '5@code'] });
    s += t.h(X + 214, X + 372, 252, { on: 4, wait: '@writes' }) + t.bt(X + 293, 226, 'request', { on: 4, wait: '@request' }, 'middle') + t.h(X + 372, X + 214, 292, { on: 4, wait: '@runs' }) + t.bt(X + 293, 330, 'result', { on: 4, wait: '@runs' }, 'middle');
    s += t.sheet(96, 474, 1088, 116, { on: 0, now: ['5@limit'] }) + t.bt(124, 540, 'Model calls in one turn', { on: 0 }) + [1, 2, 3, 4, 5, 6].map(function (i) { var x = 420 + (i - 1) * 84; return hole(x, 502, 68, 60) + t.box(x, 502, 68, 60, 0, String(i), { on: 5, wait: L(5, '@hard') + i * 170 }); }).join('') + t.res(948, 509, 'Then: stop', 0, { on: 5, now: ['5@six'], wait: '@six' });
    return { s: s, dy: 8 };
  };

  // step 8: the large payment
  var REQ = function (x, y, w, o, f) { return t.paper(x, y, w, 178, 'Payment request', '#5E9698', o) + k.part('<text x="' + (x + w / 2) + '" y="' + (y + 126) + '" text-anchor="middle" style="font-weight:700;font-size:46px;fill:' + (f || NAVY) + '">$12,500</text>', { on: o.on, wait: o.amount || 0, cls: 'keep' }); };
  S[8] = function () {
    var s = t.net(190, 250, 1.1, 'n8', { on: 0, now: ['1@agent'] }, 'Agent') + t.h(296, 356, 226, { on: 1, wait: '@proposes' }) + hole(370, 130, 350, 178) + REQ(370, 130, 350, { on: 1, now: ['1@payment', '1@dollars'], wait: '@payment' });
    s += t.paper(96, 420, 624, 170, 'The prompt', '#A394B8', { on: 0, now: ['2@prompt'] }) + t.answer(124, 494, ['Never pay more than $10,000.'], { on: 2, now: ['2@never'], wait: '@never' });
    s += t.bt(800, 152, 'Which part says no?', { on: 3, wait: '@which' }) + ['The prompt', 'The model', 'The code'].map(function (q, i) { return hole(800, 180 + i * 140, 384, 110) + t.box(800, 180 + i * 140, 384, 110, 0, q, { on: 3, now: ['4@guess'], wait: L(3, '@says') + i * 260 }); }).join('');
    return { s: s, dy: 6 };
  };

  // step 9: the prompt and the code
  S[9] = function () {
    var A = 96, W = 520, X = 664, s = t.paper(A, 112, W, 420, 'The limit in the prompt', '#A394B8', { on: 0, now: ['1@prompt'] }) + t.answer(A + 24, 182, ['Never pay more than $10,000.'], { on: 0 }) + t.net(A + 96, 364, .74, 'n9', { on: 0, now: ['1@model', '2@model'] }, 'Model');
    s += [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { var x = A + 226 + (i % 5) * 58, y = 326 + (i > 4 ? 66 : 0); return i < 9 ? t.ok(x, y, { on: 1, wait: L(1, '@follows') + i * 130 }) : t.no(x, y, { on: 2, now: ['2@not'], wait: '@not' }); }).join('') + t.bt(A + 206, 470, 'Most of the time', { on: 1, wait: '@most' }) + t.note(A + 206, 504, 'Example', { on: 1, wait: '@most' });
    s += t.paper(X, 112, W, 420, 'The limit in the code', GREEN, { on: 0, now: ['3@code'] }) + [['if amount > LIMIT:', 210], ['    refuse(payment)', 248]].map(function (q) { return t.mono(X + 26, q[1], q[0].replace(/^ +/, '\u00a0\u00a0\u00a0\u00a0'), { on: 3, wait: '@check' }); }).join('');
    s += [['Amount', '$12,500', '@amount'], ['Limit', '$10,000', '@limit']].map(function (q, i) { return t.row(X, 334 + i * 56, W, q[0], '', { on: 0, now: ['4' + q[2]] }) + t.bt(X + W - 24, 334 + i * 56, q[1], { on: 4, wait: q[2] }, 'end'); }).join('') + t.res(X + 160, 448, 'Refused', 0, { on: 4, now: ['4@refuses'], wait: '@refuses' });
    s += t.tag('A model can ignore a prompt', A + W / 2, 584, { on: 2, now: ['2@model'], wait: '@follow' }) + t.tag('No one can skip a check in the code', X + W / 2, 584, { on: 3, now: ['3@skip'], wait: '@skip' });
    return { s: s, dy: 4 };
  };
  t.REQ = REQ;
})();
