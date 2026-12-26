/* Steps 2 to 9: the price of one answer, the front desk (one time), easy and hard, the rule in code, the way up, the hole, the test */
(function () {
  var k = KIT, S = k.S, t = k.v10, b = k.b7, w = k.work, u = k.dv, v = k.studio, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, RED = '#C07F6E', put = b.put, off = b.off, up = b.up, CAM = b.CAM, C = k.tokd, OL = k.CAST.Olivia;
  var red = function (s) { return '<tspan fill="#FF6B5E">' + s + '</tspan>'; }, G = { rx: -8, ry: -12 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, G, m); }, N = function (n) { for (var i = 0, a = []; i < n; i++) a.push(i); return a; }, each = function (n, f) { var go = {}; N(n).forEach(function (i) { go[i] = function (mv) { f(i, mv); }; }); return go; };
  var head = function (x, y, s, o, a) { return part(text(x, y, s, { a: a || 'middle', s: B.s }), KP(o)); };

  // step 2: the tokens of one request, and the price of a token as two columns, 1 and 20
  S[2] = function () {
    var s = '', X = 96, W = 560, base = 566, LX = 1060, SX = 850, HL = 380, HS = 19, LP = P(LX, base - HL / 2), SP = P(SX, base - HS / 2);
    s += w.who('Olivia', 180, 566, 2.1, { on: 0, now: ['1@olivia'] }) + w.paper(X, 112, W, 206, 'One request to the model', '#8FA3C2', { on: 3, now: [], wait: '@request' }) + w.row(X, 216, W, 'Input: page and question', '329 tokens', { on: 3, now: ['3@in', '5@input'], wait: '@in' }) + w.row(X, 270, W, 'Output: the answer', '25 tokens', { on: 3, now: ['3@out'], wait: '@out' });
    s += part(label(X + 400, 356, 'Average of 24 questions'), { on: 4, now: ['4@average'], wait: '@average' }) + part('<rect class="hl" x="290" y="394" width="372" height="184" rx="16"/><rect class="sheet" x="296" y="400" width="360" height="172" rx="14"/>' + text(320, 440, 'Tokens: small pieces of text', { c: 'k' }) + [['When', 320, 72], ['does', 400, 66], ['the', 474, 52], ['rehearsal', 320, 116], ['start', 444, 66], ['?', 518, 30]].map(function (q, i) { var y = i < 3 ? 474 : 524; return '<rect x="' + q[1] + '" y="' + (y - 22) + '" width="' + q[2] + '" height="38" rx="8" fill="#E1EBFB"/>' + text(q[1] + q[2] / 2, y + 5, q[0], { a: 'middle' }); }).join(''), KP({ on: 2, now: ['2@tokens'], wait: '@tokens' }));
    s += head((LX + SX) / 2, 142, 'Price of one token', { on: 6, wait: '@token' }) + v.scene(v.solid('sm2', '', 170, HS, 'mint', { d: 80, r: 7 }) + v.solid('lg2', '20', 170, HL, 'violet', { d: 80, r: 24, fs: 54 }), { on: 0 }, 'c2', CAM) + head(SX, base - 44, '1', { on: 6, wait: '@small' }) + head(SX, base + 42, 'Small model', { on: 6, wait: '@small' }) + head(LX, base + 42, 'Large model', { on: 6, wait: '@large' });
    return { s: s, dy: 2, go: each(8, function (n, mv) { put('sm2', n >= 6 ? SP : off(SP)); put('lg2', n >= 6 ? LP : off(LP)); if (n === 6) { v.move('lg2', mv, v.drop(LP, L(6, '@large'), 760, 130)); v.move('sm2', mv, v.drop(SP, L(6, '@small'), 560, 130)); } if (n === 7) { up(mv, 'lg2', LP, L(7, '@model'), 80); up(mv, 'sm2', SP, L(7, '@model') + 200, 80); } }) };
  };

  // the animal doctor, one time
  S[3] = function () {
    var s = '', R1 = t.R1, R2 = t.R2, X = 350, W = 400;
    s += t.person(OL, 156, 470, 1.4, { on: 0, now: ['1@olivia'] }, { pose: 'phone' }, 'Olivia') + t.desk(590, 440, 1.5, { on: 0, now: ['2@desk'] }) + t.tag('Front desk', 590, 540, { on: 2, now: ['2@desk'], wait: '@desk' });
    s += t.room(R1, { on: 0 }) + t.room(R2, { on: 0 }) + t.who(R1, -40, -14, t.ASS, { on: 0, now: ['3@assistant', '4@assistant'] }) + t.who(R2, -40, -14, t.DOC, { on: 0, now: ['3@doctor', '5@doctor'] }) + t.tag('Assistant', 836, 126, { on: 0, now: ['3@assistant', '4@assistant'] }) + t.tag('Doctor', 850, 396, { on: 0, now: ['3@doctor', '4@doctor', '5@doctor'] });
    s += t.paper(X, 112, W, 176, 'Two short questions', '#8E9F66', { on: 2, now: ['2@questions'], wait: '@asks' }) + t.row(X, 212, W, 'Does he walk normally?', '', { on: 2, wait: '@two' }) + t.row(X, 260, W, 'Does he eat?', '', { on: 2, wait: '@questions' });
    s += t.dog(276, 500, 1.4, { on: 0, off: '3@claws', now: ['1@dog'] }) + t.ar('M694,400 C740,360 790,316 878,310', [892, 309], { on: 3, wait: '@claws' }, NAVY, { a: -4 }) + t.pet(R1, { on: 3, off: '4@red', wait: '@assistant' }) + t.pet(R1, { on: 4, now: ['4@paw'], wait: '@red' }, { lift: 1, red: 1 }) + t.ar('M700,470 C760,500 800,540 878,556', [892, 559], { on: 3, wait: '@leg' }, NAVY, { a: 8 }) + t.pet(R2, { on: 3, wait: '@doctor' }, { lift: 1 });
    s += part(label(1098, 330, 'Long claws', [1082, 236]), { on: 3, off: '4@red', now: ['3@claws'], wait: '@assistant' }) + part(label(1098, 604, 'A bad leg', [1082, 510]), { on: 3, now: ['3@leg'], wait: '@doctor' });
    s += part(label(1098, 330, 'A red paw', [1082, 236]), { on: 4, now: ['4@red'], wait: '@red', off: 5 }) + t.ar('M972,345 V400', [972, 414], { on: 4, off: 5, wait: '@calls' }, RED, { a: 90 }) + t.tag('Some easy cases again', 640, 612, { on: 5, now: ['5@easy'], wait: '@easy' });
    return { s: s };
  };

  S[4] = function () {
    var s = '', H = 104;
    [['The front desk', 'The router: a few lines of code', 1, '@desk', '@router', '#8FAFE3'], ['The assistant', 'The small model', 3, '@assistant', '@small', '#7FA487'], ['The doctor', 'The large model', 3, '@doctor', '@large', '#BBA7DB'], ['A red paw goes up', 'Escalation: the question goes up', 4, '@sure', '@escalation', '#CDB88E'], ['The weekly look', 'A test with known answers', 5, '@look', '@test', '#8FA3C2']].forEach(function (r, i) {
      var y = 108 + i * H, o = { on: r[2], now: [r[2] + r[3]], wait: r[3] }, g = { on: r[2], now: i === 4 ? ['5@test', '6@test'] : [r[2] + r[4]], wait: r[4] };
      s += part('<rect class="hl" x="90" y="' + (y - 6) + '" width="452" height="90" rx="18"/><rect class="sheet" x="96" y="' + y + '" width="440" height="78" rx="16"/><path d="M96,' + (y + 16) + ' v46" stroke="' + r[5] + '" stroke-width="5" stroke-linecap="round"/>' + text(124, y + 48, r[0]), KP(o)) + w.ar('M556,' + (y + 39) + ' H626', [640, y + 39], g) + part('<rect class="hl" x="650" y="' + (y - 6) + '" width="540" height="90" rx="18"/><rect class="sheet" x="656" y="' + y + '" width="528" height="78" rx="16"/><path d="M656,' + (y + 16) + ' v46" stroke="' + r[5] + '" stroke-width="5" stroke-linecap="round"/>' + text(684, y + 48, r[1], B), KP(g));
    });
    return { s: s, dy: 4 };
  };

  // step 5: one line of the page, or two lines and a sum
  S[5] = function () {
    var s = '', X = 96, W = 420, RW = [['Rehearsal', 'Tuesday, 7 pm'], ['Fee, students half', '$20 a month'], ['Late fee', '$3'], ['Lost book', '$12']], Y = function (i) { return 218 + i * 66; }, pos = function (x, y) { return P(x, y); }, q = [['a5', '7 pm', 'sky', 760, 196, 3, '@line', 0], ['b5', '$10', 'mint', 760, 398, 6, '@ten', 1], ['c5', '$3', 'mint', 960, 398, 6, '@three', 2], ['d5', '$12', v.KIND.hot, 760, 560, 7, '@twelve', 3], ['e5', '$1', v.KIND.hot, 960, 560, 7, '@twelve+500', 2]], sub = { a5: 'Both models', b5: 'Half fee', c5: 'Late fee', d5: 'Lost book', e5: 'Half late fee' };
    s += w.paper(X, 112, W, 366, 'The page of the choir', '#5E9698', { on: 0 }) + RW.map(function (r, i) { return w.row(X, Y(i), W, r[0], r[1], { on: 0, now: [['3@line'], ['5@two', '6@ten'], ['5@two', '6@three'], ['7@twelve']][i] }); }).join('');
    s += w.txt(580, 134, 'When does the rehearsal start?', { on: 2, now: [], wait: '@when' }, B) + w.txt(580, 312, 'Why must I pay $13 this month?', { on: 4, now: [], wait: '@why' }, B) + part(label(306, 536, 'No line says $13'), { on: 5, now: ['5@no'], wait: '@no' });
    s += w.txt(580, 406, 'Large', { on: 6, wait: '@large' }) + w.txt(580, 568, 'Small', { on: 7, wait: '@small' }) + w.ok(1110, 196, { on: 3, wait: '@seven' }) + w.ok(1110, 398, { on: 6, wait: '@three' }) + w.no(1110, 560, { on: 7, wait: L(7, '@twelve') + 1100 }) + [398, 560].map(function (y, i) { return head(862, y + 10, '+', { on: i ? 7 : 6, wait: i ? L(7, '@twelve') + 900 : '@three' }); }).join('') + v.scene(q.map(function (r) { return v.solid(r[0], r[1], r[0] === 'a5' ? 190 : 160, 90, r[2], { d: 58, fs: 30, r: 20, sub: sub[r[0]] }); }).join(''), { on: 0 }, 'c5s', CAM);
    return { s: s, dy: 2, go: each(8, function (n, mv) { q.forEach(function (r) { var p = pos(r[3], r[4]), a = Object.assign({}, p, { x: 420, y: Y(r[7]) - 8, z: 90, s: .7 }); put(r[0], n >= r[5] ? p : off(p)); if (n === r[5]) { var c = L(n, r[6]); v.move(r[0], mv, [[0, off(a)], [Math.max(0, c - 200), off(a)], [Math.max(140, c - 60), a, v.IO], [Math.max(140, c - 60) + 900, p]]); } }); }) };
  };

  // step 6: the rule, and two questions on their way
  S[6] = function () {
    var s = '', X = 96, W = 640, ln = function (i, q, o) { return w.src(110, 190 + i * 40, W - 28, i + 1, q, o); }, SM = P(1030, 438), LG = P(1030, 568), Q = [['a6', 'When does the rehearsal start?', 438, 5], ['b6', 'Why must I pay $13 this month?', 568, 4]];
    s += w.ide(X, 106, W, 254, 'router.py', { on: 0, now: ['1@rule'] }) + ln(0, C.k('def') + ' ' + C.f('looks_hard') + '(q):', { on: 1, now: [], wait: '@writes' }) + ln(1, '    ' + C.k('return') + ' (any(w ' + C.k('in') + ' q ' + C.k('for') + ' w ' + C.k('in') + ' (' + C.s('"why"') + ',', { on: 2, now: ['2@words'], wait: '@words' }) + ln(2, '            ' + C.s('"compare"') + ', ' + C.s('"explain"') + '))', { on: 2, now: ['2@compare'], wait: '@why' }) + ln(3, '        ' + C.k('or') + ' len(q) > ' + C.n('300') + ' ' + C.k('or') + ' q.count(' + C.s('"?"') + ') > ' + C.n('1') + ')', { on: 3, now: ['3@long', '3@two'], wait: '@long' });
    s += w.card(776, 118, 408, ['One sign is enough', 'why, compare, explain', 'more than 300 characters', 'two question marks'], { on: 4, now: ['4@one'], wait: '@one' }, '#CDB88E') + part(label(980, 318, 'No model works here: free'), { on: 7, now: ['7@nothing'], wait: '@rule' });
    s += v.scene(Q.map(function (q, i) { return v.solid(q[0], q[1], 400, 72, i ? 'sand' : 'sky', { d: 46, fs: 24, r: 18 }); }).join('') + v.solid('s6m', 'Small model', 220, 84, 'mint', { d: 64, fs: 27, r: 22 }) + v.solid('l6m', 'Large model', 260, 110, 'violet', { d: 74, fs: 30, r: 26 }), { on: 0 }, 'c6', CAM);
    s += [0, 1].map(function (i) { return w.ar('M536,' + Q[i][2] + ' H' + (i ? 872 : 894), [i ? 886 : 908, Q[i][2]], { on: i ? 6 : 5, wait: i ? '@why' : '@small' }, i ? NAVY : GREEN) + part(label(714, Q[i][2] - 30, i ? 'why' : 'No sign'), { on: i ? 6 : 5, now: [i ? '6@why' : '5@no'], wait: i ? '@why' : '@no' }); }).join('');
    return { s: s, dy: 2, go: each(8, function (n, mv) { var qp = function (i) { return P(312, Q[i][2]); }; [0, 1].forEach(function (i) { var g = i ? 6 : 5; put(Q[i][0], n >= g ? qp(i) : off(qp(i))); if (n === g) v.move(Q[i][0], mv, v.slide(qp(i), 100, 620, -200)); }); put('s6m', n >= 4 ? SM : off(SM)); put('l6m', n >= 4 ? LG : off(LG)); if (n === 4) { v.move('l6m', mv, v.drop(LG, L(4, '@large') - 300, 640, 100)); v.move('s6m', mv, v.drop(SM, L(4, '@large'), 640, 100)); } if (n === 5) up(mv, 's6m', SM, L(5, '@answers'), 60); if (n === 6) up(mv, 'l6m', LG, L(6, '@sign'), 60); }) };
  };

  // step 7: NOT SURE opens the way up
  S[7] = function () {
    var s = '', X = 720, SM = P(X, 506), LG = P(X, 216), Q0 = P(236, 506), QS = P(X - 20, 408, { z: 90, s: .8 }), QL = P(X - 20, 318, { z: 90, s: .8 }), BC = [P(1070, 506), P(1070, 422)];
    s += w.term(96, 106, 420, 176, 'The prompt of the small model', { on: 0, now: ['2@prompt'] }) + ['If you are not sure,', 'say NOT SURE.'].map(function (q, i) { return w.cmd(108, 194 + i * 42, 396, q, { on: 2, now: i ? ['2@say', '4@words'] : [], wait: i ? '@say' : '@if' }); }).join('');
    s += v.scene(v.solid('s7m', 'Small model', 250, 100, 'mint', { d: 70, fs: 29, r: 24 }) + v.solid('l7m', 'Large model', 310, 136, 'violet', { d: 84, fs: 33, r: 30 }) + v.solid('q7', 'Can I come at 7:30?', 270, 72, 'sky', { d: 46, fs: 25, r: 18 }) + [0, 1].map(function (i) { return v.solid('b7' + i, i ? 'Large answer' : 'Small answer', 210, 66, i ? 'violet' : 'mint', { d: 50, fs: 25, r: 16 }); }).join(''), { on: 0 }, 'c7', CAM);
    s += w.ar('M384,506 H562', [576, 506], { on: 3, off: 5, wait: '@asks' }) + part(label(X, 596, 'The rule misses some'), { on: 1, off: 2, wait: '@not' }) + part(label(X, 596, 'NOT SURE'), { on: 4, now: ['4@not'], wait: '@not' }) + w.ar('M' + (X + 90) + ',440 V312', [X + 90, 298], { on: 5, wait: '@sends' }, NAVY, { a: -90 }) + part(label(X - 60, 370, 'Escalation'), { on: 5, now: ['5@sends'], wait: '@sends' });
    s += part('<rect class="hl" x="908" y="164" width="282" height="106" rx="18"/><rect class="sheet" x="914" y="170" width="270" height="94" rx="16"/>' + text(938, 210, 'No.', B) + text(938, 244, 'Come at 6 pm.', {}), KP({ on: 5, now: ['5@six'], wait: '@no' })) + head(1070, 572, 'You pay both', { on: 6, now: [], wait: '@both' });
    return { s: s, dy: 2, go: each(7, function (n, mv) {
      put('s7m', SM); put('l7m', LG); put('q7', n < 3 ? off(Q0) : n < 4 ? Q0 : n < 5 ? Q0 : off(QL)); [0, 1].forEach(function (i) { put('b7' + i, n >= 6 ? BC[i] : off(BC[i])); });
      if (n === 1) { up(mv, 's7m', SM, L(1, '@small'), 70); } if (n === 3) v.move('q7', mv, v.slide(Q0, L(3, '@asks') - 200, 640, -200)); if (n === 4) up(mv, 's7m', SM, L(4, '@says'), 60);
      if (n === 5 && mv) { var a = L(5, '@sends'); v.move('q7', true, [[0, Q0], [a, Q0, v.IO], [a + 700, QS, v.IO], [a + 1300, QL], [a + 1500, off(QL, { y: 270 })]]); up(mv, 'l7m', LG, L(5, '@answer'), 60); } if (n === 6) [0, 1].forEach(function (i) { v.move('b7' + i, mv, v.drop(BC[i], L(6, '@both') + i * 260, 600, 90)); });
    }) };
  };

  // step 8: the wrong answer goes through both checks
  S[8] = function () {
    var s = '', A = P(560, 180), Z = P(980, 180), PX = 88;
    s += w.phone(PX, 106, 262, { on: 0, now: ['5@mother'] }, { name: 'Choir app' }) + w.chat(PX, 106, 262, [{ me: 1, t: 'My daughter is 14. What does she pay?', o: { on: 0, now: ['1@question'] } }, { hot: 1, t: 'She pays nothing. …', o: { on: 5, now: ['5@reads'], wait: '@out' } }]);
    s += v.scene(v.solid('r8', 'The rule', 260, 96, 'sand', { d: 64, fs: 28, r: 24 }) + v.solid('n8', 'NOT SURE?', 260, 96, 'sky', { d: 64, fs: 28, r: 24 }), { on: 0 }, 'c8', CAM) + w.ar('M706,180 H824', [838, 180], { on: 2, wait: '@sends' }) + part(label(560, 268, 'No why, no compare'), { on: 2, now: ['2@compare'], wait: '@no' }) + part(label(980, 268, 'It never says it'), { on: 5, now: ['5@never'], wait: '@never' });
    s += w.paper(400, 316, 784, 206, 'The answer of the small model', RED, { on: 3, now: [], wait: '@small' }) + [['Reads: “children under 12 pay nothing”', 3, '@children', 0], ['First: “She pays nothing.”', 4, '@nothing', 1], ['Later: “she must pay the full ticket price”', 4, '@opposite', 0]].map(function (r, i) { var y = 416 + i * 42; return part('<rect class="hl' + (r[3] ? ' hbad' : '') + '" x="412" y="' + (y - 29) + '" width="760" height="40" rx="9"/>' + text(424, y, r[0], r[3] ? B : {}), KP({ on: r[1], now: [r[1] + r[2]], wait: r[2] })); }).join('');
    s += u.duo(400, 544, 380, 'Router: a lower price', 'Yes', { on: 6, now: ['6@money'], wait: '@money' }, '#7FA487') + u.duo(804, 544, 380, 'Which answers are wrong?', 'It cannot tell you', { on: 6, now: ['6@wrong'], wait: '@which' }, RED);
    return { s: s, dy: 2, go: each(7, function (n, mv) { put('r8', A); put('n8', Z); if (n === 1) { v.move('r8', mv, v.drop(A, 300, 620, 90)); v.move('n8', mv, v.drop(Z, 600, 620, 90)); } if (n === 2) up(mv, 'r8', A, L(2, '@rule'), 60); if (n === 5) up(mv, 'n8', Z, L(5, '@never'), 60); }) };
  };

  // step 9: the cost as columns, the wrong answers under them
  S[9] = function () {
    var s = '', base = 500, Z = 3.4, C3 = [['sm9', '5%', 5, 'mint', 800, 'Only small', 3, '@five', '4 wrong', 1, '@four'], ['l9', '100%', 100, 'violet', 960, 'Only large', 4, '@large', '0 wrong', 0, '@no'], ['r9', '43%', 43, 'sky', 1120, 'Router', 5, '@forty', '2 wrong', 1, '@two']], CP = function (c) { return P(c[4], base - c[2] * Z / 2); };
    s += w.term(96, 106, 590, 340, 'policies', { on: 0, now: [] }) + w.cmd(108, 184, 566, '24 questions, 3 setups', { on: 1, now: ['1@twenty'], wait: '@twenty' }) + [['           right wrong unsure', 2, 0], ['small only    18     4      2', 3, '@small'], ['large only    22     0      2', 4, '@large'], ['router        21     2      1', 5, '@router']].map(function (r, i) { return w.cmd(108, 240 + i * 44, 566, r[0], { on: r[1], now: i ? [r[1] + r[2]] : [], wait: r[2] }); }).join('');
    s += w.who('Olivia', 180, 568, 1.3, { on: 0, now: ['1@olivia'] }) + u.duo(300, 484, 386, 'The bill shows the cost', 'The test shows the answers too', { on: 6, now: ['6@bill'], wait: '@bill' }, NAVY);
    s += head(960, 128, 'Cost, with only large as 100', { on: 2, wait: '@runs' }) + part('<path d="M706,' + (base + 2) + ' H1200" stroke="#B4C1D6" stroke-width="2"/>', KP({ on: 0 })) + v.scene(C3.map(function (c) { return v.solid(c[0], c[2] < 20 ? '' : c[1], 118, c[2] * Z, c[3], { d: 66, fs: 32, r: c[2] < 20 ? 7 : 18 }); }).join(''), { on: 0 }, 'c9', CAM) + head(800, base - 46, '5%', { on: 3, wait: '@five' });
    s += C3.map(function (c) { return head(c[4], base + 40, c[5], { on: 2, wait: '@' + ['small', 'large', 'router'][C3.indexOf(c)] }) + part('<rect class="hl' + (c[9] ? ' hbad' : '') + '" x="' + (c[4] - 66) + '" y="' + (base + 56) + '" width="132" height="48" rx="12"/>' + text(c[4], base + 90, c[8], { a: 'middle', s: 'font-size:27px;font-weight:700;fill:' + (c[9] ? '#8E4636' : '#4C7A57') }), KP({ on: c[6], now: [c[6] + c[10], '6@test'].slice(0, 1), wait: c[10] })); }).join('');
    return { s: s, dy: 2, go: each(7, function (n, mv) { C3.forEach(function (c) { put(c[0], n >= c[6] ? CP(c) : off(CP(c))); if (n === c[6]) v.move(c[0], mv, v.drop(CP(c), L(n, c[7]), 700, 110)); if (n === 6) up(mv, c[0], CP(c), L(6, '@bill') + c[6] * 100 - 300, 40); }); }) };
  };
})();
