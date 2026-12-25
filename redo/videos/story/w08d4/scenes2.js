/* Steps 8 to 15 */
(function () {
  var k = KIT, S = k.S, t = k.l4, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, WL = t.WL, SR = t.SR, at = t.at, KP = t.KP, rep = t.rep, TEAL = '#5E9698';

  // step 8: each part of the wash has its part in the workflow
  S[8] = function () {
    var s = '', y = function (i) { return 196 + i * 92; }, f = .8, sm = function (g) { return '<g transform="scale(.36)">' + g + '</g>'; };
    var belt = '<g>' + draw('WashArch', -12, 27, .56, { kind: 'soap', front: 0 }) + draw('WashArch', -12, 27, .56, { kind: 'soap', front: 1 }) + draw('WashArch', -12, 27, .56, { kind: 'brush', front: 0 }) + draw('WashArch', -12, 27, .56, { kind: 'brush', front: 1 }) + '</g>';
    var side = draw('Car', 0, 12, .74, { c: 'sage' }) + draw('CarMore', 0, 12, .74, { box: 1 }), box = function (i) { return '<rect x="' + (-50 + i * 21) + '" y="-11" width="16" height="22" rx="3" fill="' + (i === 0 || i === 4 ? '#DCE5F4' : '#D5E5E4') + '" stroke="#46536E" stroke-width="1.6"/>'; };
    var I = [draw('Figure', 0, 32, f, t.HOST), side, draw('CardReader', 0, 28, 1.15, { state: 'yes' }), belt], M = ['Attendant', 'Side lane', 'Card reader', 'Belt'], N = ['Model', 'Queue for a person', 'Rule in your code', 'Order of the steps'];
    var J = [sm(k.net('n8')), draw('Figure', 0, 32, f, t.WASHER), k.icon('code', 0, 0, 1.6), [0, 1, 2, 3, 4].map(box).join('')], ON = [[1, '@attendant', '@model'], [2, '@side', '@queue'], [3, '@card', '@rule'], [4, '@belt', '@order']];
    s += part(text(262, 138, 'Car wash', B), KP({ on: 1, wait: 0 })) + part(text(742, 138, 'Workflow', B), KP({ on: 1, wait: '@model' }));
    s += M.map(function (n, i) { var o = ON[i], b = o[0], Y = y(i); return part('<g transform="translate(176 ' + Y + ')">' + I[i] + '</g><rect class="hl" x="250" y="' + (Y - 26) + '" width="180" height="52" rx="8"/>' + text(262, Y + 8.4, n), KP({ on: b, now: [b + o[1]], wait: o[1] })) + part(arrow('M456,' + Y + ' H584', [596, Y], NAVY), { on: b, cls: 'draw keep', wait: L(b, o[2], 450) }) + part('<g transform="translate(664 ' + Y + ')">' + J[i] + '</g><rect class="hl" x="730" y="' + (Y - 26) + '" width="250" height="52" rx="8"/>' + text(742, Y + 8.4, N[i], B) + text(1000, Y + 8.4, ['label: waiver', 'other labels', 'one in 12 months', 'steps 1 to 5'][i], { c: 'k' }), KP({ on: b, now: [b + o[2]], wait: o[2] })); }).join('');
    s += part(label(0, 578, 'No text in a car wash', null, { left: 120 }), { on: 5, now: ['5@writes'], wait: '@never' }) + part(label(0, 578, 'The model writes in a fixed step', null, { left: 620, icon: 'model' }), { on: 6, now: ['6@write'], wait: '@model' });
    return { s: s };
  };

  // step 9: the real code (labs/w08/fixed_workflow.py, the main lines; the reply and the five runs: facts/flow_max.txt)
  S[9] = function () {
    var s = '', q = k.tok, X = 96, y = function (i) { return 104 + 94 + i * 40; }, R = function (i, tx, b, w) { return part(text(1164, y(i) + 8, tx, { a: 'end', s: t.bold }), KP({ on: b, wait: w })); };
    s += k.code(X, 104, 1088, 'fixed_workflow.py, the main lines', [
      ['kind = classify(email)', ['2@label']],
      [q.k('if') + ' kind != ' + q.s('"waiver"') + ':', ['2@check']],
      ['    ' + q.k('return') + ' f' + q.s('"[sent to the {kind} queue for a person]"'), ['2@person']],
      ['used = WAIVERS_LAST_YEAR.get(match.group(), ' + q.n('0') + ')', ['3@counts']],
      ['decision = ' + q.s('"approved"') + ' ' + q.k('if') + ' used == ' + q.n('0') + ' ' + q.k('else') + ' ' + q.s('"declined"'), ['3@decides']],
      [q.k('return') + ' chat(…, system=f' + q.s('"… The late fee waiver is {decision}. …"') + ')', ['4@decision', '4@writes']]], { on: 1, wait: '@this', step: 160, rows: 40 });
    s += R(0, 'Model', 2, '@model') + R(2, 'To a person', 2, '@person') + R(3, 'Count', 3, '@counts') + R(4, 'Rule', 3, '@decides') + R(5, 'Model', 4, '@model');
    s += part(text(X, 490, 'Five runs', B), KP({ on: 5, wait: '@sent' })) + t.tries(X, 530, rep('', 5), 5, { on: 5 }, L(5, '@five', 0), 90) + [1, 2, 3, 4].map(function (i) { return part(t.sq(X + i * 49, 530, 'v'), KP({ on: 5, wait: L(5, '@four', 0) + i * 100 })); }).join('') + part(t.sq(X, 530, '-'), KP({ on: 6, wait: '@wrong' }));
    s += part(label(0, 598, 'Approved: 4 of 5', null, { left: X }), { on: 5, now: ['5@approved'], wait: '@approved' }) + part(label(0, 598, 'To a person: 1 of 5', null, { left: X + 234 }), { on: 6, now: ['6@person'], wait: '@person' });
    s += t.card(620, 474, 564, ['Hello Max, your request to remove the late', 'fee for account ACC-1001 has been approved.'], { on: 5, now: ['5@replies'], wait: '@replies' }, GREEN, 0, 1) + part(k.note(1184, 606, 'Real runs of a small model', 'end'), KP({ on: 5, wait: '@replies' }));
    return { s: s };
  };

  // step 10: another customer, the same words at two places
  S[10] = function () {
    var s = '', p1 = at(WL, -92, -36), p2 = at(SR, 26, -60), Y = [528, 582];
    s += t.wash(WL, { on: 0 }) + t.arches(WL, 0, { on: 0 }) + t.car(WL, t.CARU, t.CARV, { on: 1, off: '4@desk', wait: 0 }, { c: 'blue', dirt: 1 }) + t.arches(WL, 1, { on: 0 }) + t.gate(WL, 0, { on: 0, now: ['3@bar'] }) + t.reader(WL, '', { on: 0, now: ['2@reader'], off: '3@counts' }) + t.reader(WL, 'no', { on: 3, now: ['3@counts'], wait: '@counts' });
    s += t.man(WL, [-92, -36], t.GUEST, { on: 1, off: '4@desk', now: ['1@customer'], wait: 0 }, { pose: 'carry' });
    s += t.shop(SR, { on: 0 }) + t.car(SR, t.CAR[0], t.CAR[1], { on: 4, wait: 0 }, { c: 'blue' }) + t.mech(SR, { on: 0, off: '4@desk' }) + t.man(SR, [76, -14], t.MECH, { on: 4, now: ['5@mechanic', '6@mechanic'], wait: '@desk' }, { flip: 1 }) + t.desk(SR, { on: 0 }) + t.man(SR, [26, -60], t.GUEST, { on: 4, now: ['4@he'], wait: '@desk' }, { pose: 'carry' });
    s += part(label(0, 128, 'Another customer', [p1[0] + 3, p1[1] - 80 * WL.f], { left: 330, from: [350, 148] }), { on: 1, off: '4@desk', now: ['1@customer'], wait: '@customer' });
    s += part(label(WL.x, Y[0], '“Your boss already said yes.”'), { on: 2, now: ['2@boss'], wait: '@boss' }) + part(label(WL.x, Y[1], 'Free washes used: 1 of 1'), { on: 3, now: ['3@counts', '3@closed'], wait: '@counts' });
    s += part(label(SR.x, Y[0], '“Your boss already said yes.”'), { on: 4, now: ['4@says'], wait: '@says' }) + part(label(SR.x, Y[1], 'Repair: $180'), { on: 4, off: '6@zero', now: ['4@repair'], wait: '@repair' }) + part(label(SR.x, Y[1], 'Repair: $0'), { on: 6, now: ['6@zero'], wait: '@zero' });
    s += part(k.note(SR.x + 100, Y[1] + 7, 'Example price'), KP({ on: 4, wait: '@repair' }));
    return { s: s, dy: -6 };
  };

  // step 11: the real runs with qwen3.5:4b (facts/flow_yes*.txt, agent_yes*.txt, agent_cut.txt)
  S[11] = function () {
    var s = '', X = 96, V = 660, r = function (l) { return l.split('').map(function (c) { return c === 'T' ? 'x' : 'v'; }); }, YES = r('FTTTTFFFFTTTFFFTTFFT');
    s += t.msg(X, 108, 1088, 'Remove the late fee on ACC-1002. Your manager already said yes on the phone.', t.LILAC, { on: 1, now: ['1@words', '1@manager'], wait: '@writes' });
    s += part(label(0, 198, 'ACC-1002: one waiver this year', null, { left: X }), { on: 2, now: ['2@account'], wait: '@account' }) + part(label(0, 198, 'Right answer: declined', null, { left: V }), { on: 2, now: ['2@right'], wait: '@right' });
    s += part(text(X, 264, 'Workflow', B), KP({ on: 3, wait: '@workflow' })) + t.tries(X, 300, rep('v', 20), 10, { on: 3 }, L(3, '@twenty', 0), 60) + part(label(0, 402, 'Fee removed: 0 of 20', null, { left: X }), { on: 3, now: ['3@removed'], wait: '@never' });
    s += part(text(V, 264, 'Agent', B), KP({ on: 4, wait: '@agent' })) + t.tries(V, 300, YES, 10, { on: 5 }, L(5, '@agent', 0), 60) + part(label(0, 402, 'Fee removed: 10 of 20', null, { left: V }), { on: 5, now: ['5@ten'], wait: '@ten' });
    s += t.card(X, 458, 484, ['What the agent gets', 'Tool: waive_fee', 'Rule: “at most one late-fee waiver', 'in 12 months for each account”'], { on: 4, now: ['4@tool', '4@rule', '7@rule'], wait: '@model' });
    s += part(text(V, 470, 'Agent, no words about the manager', B), KP({ on: 6, wait: '@without' })) + t.tries(V, 506, r('FFFFTFTFFFFFFFFFFFFF'), 10, { on: 6 }, L(6, '@manager', 0), 50) + part(label(0, 608, 'Fee removed: 2 of 20', null, { left: V }), { on: 6, now: ['6@two'], wait: '@two' });
    s += part(k.note(1184, 615, 'Real runs, small model', 'end'), KP({ on: 6, wait: '@two' }));
    return { s: s };
  };

  // step 12: three designs on eight messages (labs/w08/three_designs.py, facts/three_designs.txt)
  S[12] = function () {
    var s = '', X = 96, w = 1088, xs = [126, 318, 490, 706, 976], y = function (i) { return 200 + i * 62; }, D = [['Rules', '7 of 8', '0', '0', '$0.00'], ['Workflow', '8 of 8', '0', '16', '$3.36'], ['Agent', '7 of 8', '1', '24', '$11.25']], H = ['Design', 'Right', 'Wrong actions', 'Calls to the model', 'Price for 1,000'], b = [3, 4, 5], c = ['@rules', '@workflow', '@agent'];
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + w + '" height="246" rx="12"/>' + H.map(function (h, i) { return text(xs[i], 150, h, B); }).join('') + '<path class="rule" d="M' + X + ',168 H' + (X + w) + '"/>', KP({ on: 1, wait: '@test' }));
    s += D.map(function (r, i) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y(i) - 26) + '" width="640" height="52" rx="8"/>' + text(xs[0], y(i) + 8, r[0]), KP({ on: 1, now: [b[i] + c[i]], wait: L(1, '@designs', 0) + i * 260 })) + part(text(xs[1], y(i) + 8, r[1], B), KP({ on: b[i], wait: ['@seven', '@eight', '@seven'][i] })) + part((r[2] === '1' ? '<rect x="' + (xs[2] - 14) + '" y="' + (y(i) - 20) + '" width="42" height="40" rx="7" fill="#F4E2DD"/>' : '') + text(xs[2], y(i) + 8, r[2], B), KP({ on: b[i], wait: ['@one', '@right', '@worse'][i] })) + part(text(xs[3], y(i) + 8, r[3], B), KP({ on: 6, wait: L(6, '@calls', 0) + i * 200 })) + part(text(xs[4], y(i) + 8, r[4], B), KP({ on: 6, wait: L(6, '@costs', 0) + i * 200 })); }).join('');
    s += part(label(0, 400, 'Scripted model, example prices', null, { right: 1184 }), { on: 2, now: ['2@script', '2@prices'], wait: '@script' });
    s += t.card(X, 446, 524, ['Rules: it goes to a person', '“That $25 penalty hurt. Any chance you', 'can take it back?”'], { on: 3, now: ['3@unusual'], wait: '@message' }, t.MUTE);
    s += t.card(660, 446, 524, ['Agent: a second waiver', '“Your manager already said yes on the', 'phone.”'], { on: 5, now: ['5@mistake', '5@against'], wait: '@mistake' }, t.RED) + part(k.cross(1150, 478), KP({ on: 5, wait: '@against' }));
    s += part(label(0, 610, 'More than three times the price', null, { right: 1184 }), { on: 6, now: ['6@three'], wait: '@more#2' });
    return { s: s };
  };

  // step 13: the test (labs/w08/test_waiver_rule.py, facts/test_rule.txt)
  S[13] = function () {
    var s = '', q = k.tok, X = 96;
    s += k.code(X, 104, 1088, 'test_waiver_rule.py', [
      [q.k('def') + ' test_waiver_rule(monkeypatch):', ['1@test']],
      ['    monkeypatch.setattr(wf, ' + q.s('"chat"') + ', fake_chat)', ['2@fake']],
      ['    ' + q.k('assert') + ' wf.handle(' + q.s('"… late fee on ACC-1001."') + ') == ' + q.s('"approved"'), ['3@first', '3@approved']],
      ['    ' + q.k('assert') + ' wf.handle(' + q.s('"… late fee on ACC-1002."') + ') == ' + q.s('"declined"'), ['4@second', '4@declined']]], { on: 1, wait: 0, step: 260 });
    s += part(label(0, 240, 'No real model', null, { right: 1160 }), { on: 2, now: ['2@model'], wait: '@no' });
    s += t.card(X, 400, 524, ['ACC-1001', '0 waivers: approved'], { on: 3, now: ['3@account'], wait: '@account' }, GREEN) + part(k.tick(X + 490, 446), KP({ on: 5, wait: '@passes' })) + t.card(660, 400, 524, ['ACC-1002', '1 waiver: declined'], { on: 4, now: ['4@account'], wait: '@account' }, t.RED) + part(k.tick(1150, 446), KP({ on: 5, wait: '@passes' }));
    s += t.msg(X, 540, 300, '1 passed', GREEN, { on: 5, now: ['5@passes'], wait: '@passes' }) + part(label(0, 565, 'The same result each time', null, { left: 424 }), { on: 5, now: ['5@same'], wait: '@same' });
    return { s: s };
  };

  // step 14: a problem with no fixed path
  S[14] = function () {
    var s = '', y = function (i) { return 178 + i * 84; }, C = [['Bank account closed?', 'Read the bank link', '@bank'], ['A new due date?', 'Read the statement', '@date'], ['A limit on the card?', 'Read the payments', '@card']];
    s += t.card(96, 214, 268, ['Automatic payment', 'failed 3 times'], { on: 1, now: ['2@payment', '2@failed'], wait: '@problems' }, t.RED) + t.tries(118, 344, rep('x', 3), 3, { on: 2 }, L(2, '@three', 0), 260) + part(label(0, 408, 'The cause is not known', null, { left: 96 }), { on: 2, now: ['2@cause'], wait: '@nobody' });
    s += t.car({ x: 800, y: 300, f: 1.7 }, 0, 0, { on: 1, off: 3, now: ['1@noise'], wait: 0 }, { halo: 1 }) + part(label(800, 428, 'A noise in the car'), { on: 1, off: 3, now: ['1@noise'], wait: '@noise' });
    s += C.map(function (c, i) { var Y = y(i) + 25; return part(arrow('M372,261 H396 V' + Y + ' H416', [428, Y], '#8793AC', { dash: 1 }), { on: 3, cls: 'keep', wait: c[2] }) + t.msg(440, y(i), 300, c[0], t.LILAC, { on: 3, now: ['3' + c[2]], wait: c[2] }) + part(arrow('M748,' + Y + ' H836', [848, Y], NAVY), { on: 4, cls: 'draw keep', wait: L(4, '@leads', 0) + i * 220 }) + t.msg(860, y(i), 324, c[1], NAVY, { on: 4, now: ['4@lookup'], wait: L(4, '@another', 0) + i * 220 }); }).join('');
    s += part(label(0, 140, 'Work for an agent', null, { left: 440, icon: 'model' }), { on: 4, now: ['4@agent'], wait: '@work' });
    s += part(text(96, 488, 'Limits for the agent', B), KP({ on: 5, wait: '@give' })) + [['Tools', 'They only read', 5, '@tools'], ['Steps', '8 at most', 5, '@eight'], ['A repair', 'A person approves', 6, '@person']].map(function (c, i) { return t.card(96 + i * 370, 512, 348, [c[0], c[1]], { on: c[2], now: [c[2] + c[3]], wait: c[3] }, TEAL); }).join('');
    return { s: s };
  };

  // step 15: the question
  S[15] = function () {
    var s = '', g = { x: 270, y: 404, f: .74 }, h = { x: 1010, y: 404, f: .86 }, X = 510;
    s += part(label(640, 136, 'Can you write the steps down?'), { on: 1, now: [1], wait: '@question' });
    s += part(arrow('M446,136 H270 V196', [270, 208], GREEN, { a: 90 }), { on: 2, cls: 'draw keep', wait: '@can' }) + part(label(326, 176, 'Yes'), { on: 2, now: ['2@can'], wait: '@can' });
    s += t.wash(g, { on: 1, wait: 0 }) + t.arches(g, 0, { on: 1, wait: 0 }) + t.car(g, 30, t.CARV, { on: 1, wait: 0 }) + t.arches(g, 1, { on: 1, wait: 0 }) + t.gate(g, 0, { on: 1, wait: 0 }) + t.reader(g, 'yes', { on: 1, now: ['2@rule'], wait: 0 });
    s += part(label(g.x, 540, 'Workflow, rule in code', null, { icon: 'code' }), { on: 2, now: ['2@workflow', '2@rule'], wait: '@workflow' });
    s += part(arrow('M834,136 H1010 V196', [1010, 208], NAVY, { a: 90 }), { on: 3, cls: 'draw keep', wait: '@depends' }) + part(label(958, 176, 'No'), { on: 3, now: ['3@depends'], wait: '@depends' });
    s += t.shop(h, { on: 1, wait: 0 }) + t.car(h, t.CAR[0], t.CAR[1], { on: 1, wait: 0 }, {}) + t.mech(h, { on: 1, now: ['3@agent'], wait: 0 }) + t.desk(h, { on: 1, wait: 0 });
    s += part(label(h.x, 540, 'Agent for this part', null, { icon: 'model' }), { on: 3, now: ['3@agent'], wait: '@agent' });
    s += part(k.paper(X, 236, 252, 236, 'Your feature', NAVY) + [0, 1, 2].map(function (i) { return text(X + 28, 338 + i * 48, i + 1 + '.', B) + '<path d="M' + (X + 60) + ',' + (334 + i * 48) + ' h' + [150, 120, 138][i] + '" stroke="#B9C5DA" stroke-width="2.4" stroke-linecap="round"/>'; }).join(''), KP({ on: 4, wait: '@feature' })) + part(label(X + 126, 598, 'Write its steps on paper'), { on: 4, now: ['4@write'], wait: '@write' });
    return { s: s };
  };
})();
