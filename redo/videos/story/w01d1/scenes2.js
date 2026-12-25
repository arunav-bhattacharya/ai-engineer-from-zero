/* Steps 10 to 19: the model as one more service, two answers, the brake test, the check of the fact, the choice of a model, the time, the six lines. */
(function () {
  var k = KIT, S = k.S, t = k.a1, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, SAM = k.CAST.Sam, tok = k.tok, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var CB = '#8DA3C4', TEAL = '#5E9698', OL = '#8E9F66', OKF = '#E1ECE2';

  // step 10: the model is one more service
  S[10] = function () {
    var s = '', x = 660, w = 220;
    s += t.fig(SAM, 150, 380, 1.6, { on: 0, now: ['1@sam', '5@sam'] }, { pose: 'type' }, 'Sam') + t.win(290, 230, 250, 150, 'His code', 'code', { on: 0, now: ['3@code'] }) + part('<path d="M314,312 h150 M314,334 h190 M314,356 h110" stroke="#C3CAD8" stroke-width="7" stroke-linecap="round"/>', KP({ on: 0 }));
    s += [['Database', 'data', 132], ['Payment service', 'serve', 232]].map(function (q) { return t.sheet(x + 20, q[2], 300, 64, { on: 0 }) + part(k.icon(q[1], x + 56, q[2] + 32, 1.1) + text(x + 86, q[2] + 40, q[0]), KP({ on: 0 })); }).join('');
    s += t.ar('M552,276 C600,276 600,164 656,164', [668, 164], { on: 0 }, '#8793AC') + t.ar('M552,300 C600,300 600,264 656,264', [668, 264], { on: 0 }, '#8793AC') + t.ar('M552,330 C600,330 600,396 656,396', [668, 396], { on: 3, wait: '@service' });
    s += t.net(762, 396, .8, 'n10', { on: 3, now: ['3@model'], wait: '@model' }, 'Model');
    s += [['Slow', '4@slow', 340], ['Costs money for each call', '4@costs', 396], ['Sometimes wrong', '4@wrong', 452]].map(function (q) { return t.ltag(q[0], 860, q[2], { on: 4, now: [q[1]], wait: '@' + q[1].split('@')[1] }); }).join('');
    s += t.txt(290, 560, 'He knows already', { on: 5, wait: '@knows' }, B) + [['Retries', '@retries', 290], ['Rate limits', '@rate', 418], ['Logs', '@logs', 586]].map(function (q) { return t.ltag(q[0], q[2], 604, { on: 5, now: ['5' + q[1]], wait: q[1] }); }).join('');
    s += t.tag('Much of it', 414, 440, { on: 2, off: 5, now: [2], wait: 0 });
    return { s: s, go: { 3: function (mv) { if (mv) k.pulse('n10', mv, [L(3, '@depends')]); } } };
  };

  // step 11: the same payment two times, and two sentences for one question
  S[11] = function () {
    var s = '', X = 96, W = 510, Z = 650, V = 534;
    s += t.sheet(X, 112, W, 520, { on: 0 }, '#F6F8FC') + t.net(196, 214, .68, 'n11', { on: 0, now: ['2@agent'] }, 'Agent') + t.win(396, 150, 186, 124, 'Your code', 'code', { on: 2, now: ['2@code'], wait: '@code' }) + part('<path d="M418,226 h110 M418,248 h80" stroke="#C3CAD8" stroke-width="7" stroke-linecap="round"/>', KP({ on: 2, wait: '@code' }));
    s += t.ar('M270,212 H372', [384, 212], { on: 2, wait: '@run' }) + [['Pay bill 1001, 84 dollars', 362, '3@ask', 1], ['Pay bill 1001, 84 dollars', 428, '3@twice', 0]].map(function (q) { return part('<rect class="hl" x="' + (X + 18) + '" y="' + (q[1] - 28) + '" width="324" height="56" rx="10"/><rect class="sheet" x="' + (X + 24) + '" y="' + (q[1] - 22) + '" width="312" height="44" rx="8"/>' + text(X + 42, q[1] + 8, q[0]), KP({ on: 3, now: [q[2]], wait: '@' + q[2].split('@')[1] })); }).join('');
    s += t.tag('Paid', 528, 362, { on: 3, wait: '@repeated' }) + t.tag('Not again', 528, 428, { on: 3, now: ['3@not'], wait: '@not' }) + t.tag('One payment only', X + W / 2, 514, { on: 3, now: ['3@pay'], wait: '@pay' }) + t.note(X + 24, 606, 'Example payment', { on: 3, wait: '@payment' });
    s += t.sheet(Z, 112, V, 520, { on: 4, wait: 0 }, '#F6F8FC') + t.txt(Z + 24, 152, 'New: the words change', { on: 4, now: [], wait: '@new' }, B);
    s += [['5@ask', 176], ['5@twice', 296]].map(function (q, i) { return part(k.msg(0, q[1], ['When is my bill due?'], { right: Z + V - 20 }).s, KP({ on: 5, wait: '@' + q[0].split('@')[1] })) + part('<rect class="hl" x="' + (Z + 16) + '" y="' + (q[1] + 48) + '" width="' + (k.tw(i ? 'Your payment is due March 5.' : 'It is due on the 5th.') + 48) + '" height="58" rx="14"/>' + k.msg(Z + 22, q[1] + 54, [i ? 'Your payment is due March 5.' : 'It is due on the 5th.'], { fill: OKF }).s, KP({ on: 5, now: ['5@sentences'], wait: L(5, '@get') + i * 300 })) + t.ok(Z + 420, q[1] + 78, { on: 6, wait: L(6, '@right') + i * 180 }); }).join('');
    s += t.txt(Z + 24, 452, 'A normal test', { on: 7, wait: '@normal' }, B) + part(k.hi(Z + 16, 490, 500) + k.mono(Z + 24, 498, 'reply == ' + tok.s('"It is due on the 5th."')), { cls: 'code', on: 7, now: ['7@compares'], wait: '@compares' });
    s += t.tag('Answer 1: passes', Z + 130, 556, { on: 7, wait: '@exact' }) + t.tag('Answer 2: fails', Z + 370, 556, { on: 7, now: ['7@fails'], wait: '@fails' });
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('n11', mv, [L(2, '@asks')]); } } };
  };

  // step 12: the brake test
  S[12] = function () {
    var f = 1.75, X = 560, Y = 370, s = '', P = PRO.Q, at = function (u, v) { var q = P(0, 0, u, v); return [X + f * q[0], Y + f * q[1]]; }, a = at(-120, 0), e1 = at(26, 0), e2 = at(44, 0), mark = function (u) { var c = at(u, -23), d = at(u, 23); return 'M' + c + ' L' + d; };
    s += t.pic('TestTrack', X, Y, f, { on: 0, now: [] }, { U: 190, line: 96 });
    s += part('<path d="' + mark(68) + '" stroke="#2C4273" stroke-width="5" stroke-linecap="round"/>', KP({ on: 3, wait: '@stops' })) + part('<path d="' + mark(86) + '" stroke="#5C8A67" stroke-width="5" stroke-linecap="round"/>', KP({ on: 3, wait: '@different' }));
    s += part('<g id="car12">' + k.halo(a[0], a[1], 76, 36) + draw('Car', a[0], a[1], f) + '</g>', KP({ on: 0, now: ['1@car', '2@brakes'] }));
    var w = at(96, 34), bd = at(-60, 62);
    s += t.fig(t.BUILD, 830, 330, 1.5, { on: 0, now: ['1@builder'] }, { flip: 1 }) + t.tag('Builder of the car', 960, 270, { on: 0, now: ['1@builder'] });
    s += t.tag('Same speed, two times', 230, 440, { on: 2, off: 4, now: ['2@speed'], wait: '@two' }) + t.tag('First stop', at(68, -23)[0] - 92, 590, { on: 3, now: ['3@stops'], wait: '@stops' }, { from: 0 }) + t.tag('Second stop', at(86, -23)[0] + 40, 612, { on: 3, now: ['3@different'], wait: '@different' });
    var l1 = at(68, -23), l2 = at(86, -23); s += part('<path class="lead" d="M' + l1 + ' L' + (l1[0] - 40) + ',' + 570 + '"/>', KP({ on: 3, wait: '@stops' })) + part('<path class="lead" d="M' + l2 + ' L' + (l2[0] + 10) + ',' + 592 + '"/>', KP({ on: 3, wait: '@different' }));
    s += t.card(820, 110, 364, ['Stop at one exact place?'], { on: 4, now: ['4@exact'], wait: '@ask' }, RED) + t.no(1156, 141, { on: 4, wait: '@exact' });
    s += t.card(300, 110, 440, ['Stop before the white line?'], { on: 5, now: ['5@before'], wait: '@asks' }, GREEN) + t.ok(710, 141, { on: 5, wait: '@before' }) + t.tag('White line', 960, 590, { on: 5, now: ['5@line'], wait: '@white' });
    var ln = at(99, 23); s += part('<path class="lead" d="M' + ln + ' L920,570"/>', KP({ on: 5, wait: '@white' }));
    var D = function (p) { return [p[0] - a[0], p[1] - a[1]]; };
    return { s: s, go: { 0: function () { k.fly('car12', false, [[0, [0, 0], 1]]); }, 1: function () { k.fly('car12', false, [[0, [0, 0], 1]]); },
      2: function (mv) { k.fly('car12', mv, [[0, [0, 0], 1], [L(2, '@tests'), [0, 0], 1, 'cubic-bezier(.3,.1,.2,1)'], [L(2, '@tests') + 1700, D(e1), 1]]); },
      3: function (mv) { var T = L(3, '@slightly'); k.fly('car12', mv, [[0, D(e1), 1], [Math.max(100, T - 900), D(e1), 1], [Math.max(300, T - 650), D(e1), 0], [Math.max(320, T - 630), [0, 0], 0], [Math.max(500, T - 400), [0, 0], 1, 'cubic-bezier(.3,.1,.2,1)'], [T + 1300, D(e2), 1]]); },
      4: function () { k.fly('car12', false, [[0, D(e2), 1]]); }, 5: function () { k.fly('car12', false, [[0, D(e2), 1]]); } } };
  };

  // step 13: three answers go through the check of the fact
  S[13] = function () {
    var s = '', X = 96, A = [['It is due on the 5th.', '3@fifth', 1], ['Your payment is due March 5.', '3@fifth', 1], ['The late fee is $35.', '4@late', 0]], ys = [196, 306, 416];
    s += t.txt(X, 150, 'Answers of the assistant', { on: 0 }, B);
    A.forEach(function (q, i) { var y = ys[i], w = k.tw(q[0]) + 36, first = i < 2, o = first ? { on: 0 } : { on: 4, wait: '@answer' };
      s += part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="58" rx="15"/>' + k.msg(X, y, [q[0]], { fill: '#F0EDE6' }).s, KP(Object.assign({ now: first ? ['1@answers'] : ['4@late'] }, o)));
      s += t.ar('M' + (X + w + 16) + ',' + (y + 23) + ' H536', [548, y + 23], first ? { on: 2, wait: '@checks' } : { on: 4, wait: '@late' });
      s += t.ar('M832,' + (y + 23) + ' H900', [912, y + 23], first ? { on: 3, wait: L(3, '@name') + i * 250 } : { on: 4, wait: '@fee' }, q[2] ? GREEN : RED) + t.ltag(q[2] ? 'Passes' : 'Does not pass', 930, y + 23, first ? { on: 3, now: ['3@pass'], wait: L(3, '@pass') + i * 200 } : { on: 4, now: ['4@pass'], wait: '@not' }); });
    s += t.paper(564, 118, 252, 384, 'Eval', TEAL, { on: 0, now: ['2@eval'] }) + t.txt(690, 270, 'Does it give', { on: 2, wait: '@fact' }, { a: 'middle' }) + t.txt(690, 304, 'the 5th', { on: 2, wait: '@due' }, { a: 'middle', s: t.bold }) + t.txt(690, 338, 'as the due date?', { on: 2, wait: '@date' }, { a: 'middle' });
    s += t.pic('Car', 190, 570, 1.5, { on: 1, now: ['1@test'], wait: '@test' }, {}, [70, 34]) + t.ltag('Like the white line', 288, 570, { on: 1, now: ['1@test'], wait: '@kind' });
    s += t.tag('The fact stays', 690, 570, { on: 5, now: ['5@fact'], wait: '@fact' }) + t.tag('The words can change', 960, 570, { on: 5, now: ['5@words'], wait: '@words' });
    return { s: s };
  };

  // step 14: plain code or a model
  S[14] = function () {
    var s = '', X = 326, W = 410, Z = 760, V = 424;
    s += t.fig(SAM, 180, 500, 1.6, { on: 0, now: ['2@sam'] }, {}, 'Sam') + t.tag('Always a model?', 196, 176, { on: 1, off: 2, now: ['1@model'], wait: '@model' }) + t.tag('Is it needed?', 196, 176, { on: 2, now: ['2@needs'], wait: '@asks' });
    s += t.paper(X, 118, W, 410, 'Payment amount', OL, { on: 0, now: ['3@amount'] }) + [['Bill', '80.00'], ['Fee', '4.20'], ['Amount', '84.20']].map(function (q, i) { return t.row(X, 218 + i * 48, W, q[0], q[1], { on: 3, now: i === 2 ? ['3@same'] : [], wait: L(3, '@payment') + i * 150 }); }).join('') + part('<path class="rule" d="M' + (X + 24) + ',282 h362"/>', KP({ on: 3, wait: '@payment' }));
    s += t.net(X + W / 2, 330, .9, 'n14a', { on: 1, off: 3, now: ['1@model'], wait: '@model' }, 0) + t.net(Z + V / 2, 330, .9, 'n14b', { on: 1, off: 3, now: ['1@model'], wait: L(1, '@model') + 200 }, 0);
    s += t.txt(X + 26, 384, 'The same result every time', { on: 3, wait: '@every' }) + part(k.icon('code', X + 42, 446, 1.2) + text(X + 72, 454, 'Plain code computes it', B), KP({ on: 3, wait: '@plain' })) + t.note(X + 26, 506, 'Example numbers', { on: 3, wait: '@payment' });
    s += t.paper(Z, 118, V, 410, 'Messages of customers', '#C07F6E', { on: 0, now: ['4@customers'] }) + part(k.msg(Z + 22, 200, ['my autopay didnt go thru??']).s, KP({ on: 5, wait: '@autopay' })) + part(k.msg(Z + 22, 266, ['Automatic payment failed']).s, KP({ on: 5, wait: '@another' }));
    s += t.ar('M' + (Z + 190) + ',322 V352', [Z + 190, 364], { on: 6, wait: '@catches' }, NAVY, { a: 90 }) + t.net(Z + 100, 436, .66, 'n14', { on: 6, now: ['6@model'], wait: '@model' }, 0) + t.txt(Z + 186, 430, 'One problem:', { on: 6, wait: '@helps' }) + t.txt(Z + 186, 462, 'failed payment', { on: 6, wait: '@helps' }, B);
    s += t.tag('Plain code', X + W / 2, 590, { on: 3, now: ['3@code'], wait: '@code' }) + t.tag('No simple rule catches all', Z + V / 2 - 0, 590, { on: 6, now: ['6@rule'], wait: '@rule' });
    return { s: s };
  };

  // step 15: a weekend and months
  S[15] = function () {
    var s = '', X = 130, W = 1010, y = 300, i;
    s += part('<path d="M' + X + ',' + y + ' H' + (X + W) + '" stroke="#C3CAD8" stroke-width="4" stroke-linecap="round"/>', KP({ on: 0 }));
    for (i = 0; i <= 5; i++) s += part('<circle cx="' + (X + i * W / 5) + '" cy="' + y + '" r="6" fill="#8793AC"/>' + text(X + i * W / 5, y + 40, i ? 'Month ' + i : 'Start', { a: 'middle' }), KP({ on: 0 }));
    s += part('<rect x="' + X + '" y="' + (y - 38) + '" width="14" height="28" rx="5" fill="' + OL + '"/>', KP({ on: 2, wait: '@demo' })) + t.ltag('Demo: a weekend', X, 220, { on: 2, now: ['2@demo'], wait: '@weekend' });
    s += t.bar(X + 18, y - 38, W / 5 - 18, 28, CB, { on: 2, wait: '@reliable' }) + t.bar(X + W / 5 + 4, y - 38, W * .8 - 4, 28, NAVY, { on: 2, wait: '@behavior' }) + t.ltag('Reliable: months', 780, 220, { on: 2, now: ['2@months'], wait: '@months' });
    s += t.txt(X + W / 5, 396, 'about 80 % done', { on: 2, wait: '@behavior' }, { a: 'middle' }) + t.txt(X + W, 396, 'about 95 % done', { on: 2, wait: '@months' }, { a: 'end' }) + t.note(X + W, 430, 'One team at LinkedIn (The New Stack)', { on: 2, wait: '@months' }, 'end');
    s += t.fig(SAM, 170, 604, 1.4, { on: 0, now: ['1@plan'] }, {}) + t.card(270, 504, 400, ['A simple rule works?', 'Use the rule.'], { on: 3, now: ['3@rule'], wait: '@if' }, GREEN) + t.card(720, 504, 420, ['It does not work?', 'Plan months for the model.'], { on: 3, wait: '@use' });
    return { s: s };
  };

  // the brief of the project: b6(step, times): six rows
  var ROWS = [['User', 'A signed-in customer'], ['Allowed action', 'Answer, look up, prepare a payment'], ['Baseline today', 'A support agent does it by hand'], ['Cost limit', 'Under 1 cent for each turn'], ['Error to avoid', 'A payment without approval: 0'], ['Stop condition', 'Hand the case to a person']];
  function brief(o) { var X = 96, W = 664; return t.paper(X, 112, W, 414, 'Project brief: bill-pay helper', TEAL, { on: 0, now: o.head || [] }) + ROWS.map(function (q, i) { var y = 212 + i * 54, r = o.rows[i]; return r ? part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 31) + '" width="' + (W - 24) + '" height="46" rx="8"/>' + text(X + 26, y, q[0], B) + text(X + 224, y, q[1]), KP(r)) : part('<rect x="' + (X + 26) + '" y="' + (y - 20) + '" width="160" height="24" rx="6" fill="#EEF0F4"/><rect x="' + (X + 224) + '" y="' + (y - 20) + '" width="380" height="24" rx="6" fill="#EEF0F4"/>', KP(o.gone ? Object.assign({ on: 0 }, o.gone[i]) : { on: 0 })); }).join(''); }
  function blank(i, off) { var X = 96, y = 212 + i * 54; return part('<rect x="' + (X + 26) + '" y="' + (y - 20) + '" width="160" height="24" rx="6" fill="#EEF0F4"/><rect x="' + (X + 224) + '" y="' + (y - 20) + '" width="380" height="24" rx="6" fill="#EEF0F4"/>', KP({ on: 0, off: off })); }

  // step 16: the first three lines
  S[16] = function () {
    var s = brief({ head: ['1@lines', '2@limit'], rows: [{ on: 3, now: ['3@user'], wait: L(3, '@user') + 250 }, { on: 3, now: ['3@action', '4@prepare'], wait: L(3, '@action') + 250 }, { on: 3, now: ['3@today'], wait: L(3, '@people') + 250 }] }), Z = 800;
    s += blank(0, '3@user') + blank(1, '3@action') + blank(2, '3@people');
    s = s.replace('', '');
    s += t.fig(SAM, 1000, 350, 1.6, { on: 0, off: 4, now: ['1@sam'] }, { flip: 1 }, 'Sam');
    s += t.sheet(Z, 150, 384, 262, { on: 4, wait: '@example' }) + part(text(Z + 24, 194, 'Payment, prepared', B) + text(Z + 24, 234, 'Bill 1001') + text(Z + 360, 234, '84.20 dollars', { a: 'end' }), KP({ on: 4, wait: '@prepare' })) + part(text(Z + 24, 290, 'Pay this bill?') + '<rect x="' + (Z + 24) + '" y="316" width="160" height="48" rx="9" fill="#fff" stroke="' + NAVY + '" stroke-width="1.8"/>' + text(Z + 104, 348, 'No', { a: 'middle', s: t.bold }) + '<rect x="' + (Z + 200) + '" y="316" width="160" height="48" rx="9" fill="' + NAVY + '"/>' + text(Z + 280, 348, 'Yes', { a: 'middle', s: 'font-weight:650;fill:#fff' }), KP({ on: 4, wait: '@only' }));
    s += t.ar('M992,424 V462', [992, 474], { on: 4, wait: '@user' }, GREEN, { a: 90 }) + t.tag('Then it runs', 992, 502, { on: 4, now: ['4@approves'], wait: '@approves' }) + t.note(Z, 560, 'Example payment', { on: 4, wait: '@prepare' }) + t.tag('Before any code', 428, 580, { on: 1, now: ['1@code'], wait: '@code' });
    return { s: s };
  };

  // step 17: the last three lines
  S[17] = function () {
    var z = { on: 0 }, s = brief({ rows: [z, z, z, { on: 2, now: ['2@cost'], wait: L(2, '@cost') + 250 }, { on: 3, now: ['3@error', '3@payment'], wait: L(3, '@error') + 250 }, { on: 4, now: ['4@last'], wait: L(4, '@last') + 250 }] }) + blank(3, '2@cost') + blank(4, '3@error') + blank(5, '4@last'), Z = 830;
    s += t.txt(Z, 150, 'Three limits', { on: 0 }, B);
    s += t.card(Z, 180, 354, ['Money', 'under 1 cent for each turn'], { on: 2, now: ['2@cent'], wait: '@under' }, NAVY) + t.card(Z, 306, 354, ['Error', 'no payment without a yes'], { on: 3, now: ['3@approval'], wait: '@never' }, RED);
    s += t.net(900, 510, .56, 'n17', { on: 4, now: ['4@helper'], wait: '@helper' }, 'Helper') + t.ar('M962,510 H1050', [1062, 510], { on: 4, wait: '@gives' }) + t.fig(t.MAKER, 1120, 548, 1.4, { on: 4, now: ['4@person'], wait: '@person' }, {}) + t.tag('A person', 1120, 586, { on: 4, now: ['4@person'], wait: '@person' }) + t.note(96, 572, 'The brief of the lesson, shortened', { on: 0 });
    return { s: s };
  };

  // step 18: the script checks the lines; cheap is weak
  S[18] = function () {
    var s = '', X = 96, W = 700, N = ['user', 'allowed action', 'manual baseline', 'cost limit', 'error to avoid', 'stop condition'], Z = 836;
    s += t.paper(X, 112, W, 416, 'Output of project_brief.py', '#8793AC', { on: 0 }) + N.map(function (q, i) { var y = 212 + i * 50; return i === 3 ? '' : t.mono(X + 26, y, q, { on: 0 }) + t.mono(X + 280, y, '<tspan fill="#4C7A57">ok</tspan>', { on: 2, wait: L(2, '@test') - 900 + i * 180 }); }).join('');
    s += part(k.hi(X + 14, 354, W - 28) + k.mono(X + 26, 362, 'cost limit'), { cls: 'code', on: 0, now: ['3@number', '4@cheap'] }) + t.mono(X + 280, 362, '<tspan fill="#4C7A57">ok</tspan>       $0.01 per turn', { on: 2, off: '4@cheap', wait: L(2, '@test') - 360 }) + t.mono(X + 280, 362, '<tspan fill="#A06353">WEAK</tspan>     cheap', { on: 4, wait: '@cheap' });
    s += t.fig(SAM, 1010, 330, 1.6, { on: 0 }, { flip: 1 }, 'Sam') + t.tag('No limits: it grows', 990, 150, { on: 1, off: 2, now: ['1@grows'], wait: '@grows' }) + t.tag('Each line: a test', 990, 150, { on: 2, off: 3, now: ['2@test'], wait: '@becomes' }) + t.tag('A number in each limit', 990, 150, { on: 3, now: ['3@number'], wait: '@number' });
    s += t.card(Z, 440, 348, ['"cheap"', 'has no number to test'], { on: 4, now: ['4@test'], wait: '@cannot' }, RED) + t.note(X, 572, 'Real output of the script, shortened', { on: 0 });
    return { s: s };
  };

  // step 19: the whole lesson, and what to do now
  S[19] = function () {
    var s = '', X = 560, W = 624, R = [['Build a product on a ready model', '1@product'], ['Read outputs, find errors, test', '2@outputs'], ['Use the backend work that you know', '3@backend'], ['Job: starts with what, ships what?', '4@starts'], ['Ask first: does it need a model?', '5@ask'], ['Write six lines before code', '6@write']];
    s += t.pic('Workshop', 312, 356, 1.0, { on: 0, now: [] }) + t.pic('Car', 318, 364, 1.75, { on: 0, now: ['1@product'] }, {}, [82, 40]) + t.fig(SAM, 172, 356, 1.45, { on: 0, now: ['1@engineer'] }, {}) + t.tag('AI engineer', 312, 534, { on: 0, now: ['1@engineer'] });
    s += t.paper(X, 112, W, 384, 'The work of an AI engineer', TEAL, { on: 0 }) + R.map(function (q, i) { var y = 212 + i * 50; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 31) + '" width="' + (W - 24) + '" height="44" rx="8"/>' + '<circle cx="' + (X + 42) + '" cy="' + (y - 8) + '" r="14" fill="#EAF1E8" stroke="' + GREEN + '" stroke-width="1.6"/>' + k.tick(X + 42, y - 8) + text(X + 72, y, q[0]), KP({ on: +q[1][0], now: [q[1]], wait: '@' + q[1].split('@')[1] })); }).join('');
    s += t.card(X, 534, 296, ['Now: run the script', 'sort the three ads'], { on: 7, now: ['7@script'], wait: '@run' }) + t.card(X + 328, 534, 296, ['Then: your project', 'write its six lines'], { on: 8, now: ['8@lines'], wait: '@write' });
    return { s: s };
  };
})();
