/* Steps 2 to 9: the long case, the driving test (two steps), the parts, six reads, one wrong field, the contract, blocked.
   Case C-02 of longcase/cases.py; the contract is longcase/contract.py. */
(function () {
  var k = KIT, S = k.S, t = k.c3, h = k.h, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { a = Math.max(0, a); return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };
  var K = C.k, F = C.f, Q = C.s, OKC = '#7FB894', BADC = '#D58A78', MID = '#E2C58F';

  // step 2: the message and the five tools
  S[2] = function () {
    var s = '', X = 96, T = ['Customer', 'Payment', 'Bill', 'Return code', 'Policy'];
    s += w.win(X, 106, 500, 236, 'Message of a customer', 'chat', { on: 2, now: ['2@customer'], wait: '@customer' }) + ['“hi, PAY-302 bounced.', 'I get my salary on 12 January,', 'so please not before that day!!”'].map(function (q, i) { return w.txt(X + 28, 206 + i * 46, q, { on: 2, wait: L(2, i ? '@salary' : '@payment', 0) + (i > 1 ? 300 : 0) }, i ? {} : B); }).join('');
    s += w.who('Mia', 1100, 250, 1.7, { on: 0, now: ['1@mia', '6@mia'] }) + w.card(682, 116, 310, ['Test data', 'Invented customers'], { on: 1, now: ['1@invented'], wait: '@tests' });
    s += w.card(X, 368, 500, ['Not in the message', 'Amount, due date, reason'], { on: 3, now: ['3@no'], wait: '@no' }, RED);
    s += T.map(function (q, i) { return w.card(640 + (i % 3) * 184, 330 + Math.floor(i / 3) * 74, 172, [q], { on: 4, now: ['4@five'], wait: '@' + ['customer', 'payment', 'bill', 'return', 'policy'][i] }); }).join('') + tag(810, 298, 'Five tools, and they only read', { on: 4, now: ['4@tools'], wait: '@tools' });
    s += w.card(X, 486, 500, ['One report with 11 fields', 'And a letter to the customer'], { on: 5, now: ['5@report', '5@letter'], wait: '@report' }) + w.card(640, 486, 544, ['One good report', 'This is not a measure'], { on: 6, now: ['6@good', '6@measure'], wait: '@good' }, RED);
    return { s: s };
  };

  var road = function () { var R = { x: 348, y: 350, f: 1.18 }; return { R: R, s: part(k.under(R.x, R.y, 178, 54, R.f) + draw('StopStreet', R.x, R.y, R.f), KP({ on: 0 })) }; };
  // step 3: the list before the test
  S[3] = function () {
    var a = road(), R = a.R, c = h.at(R, -112, 18), p = h.at(R, 28, -30, 4), s = a.s + h.thing('TrafficLight', R, 100, -14, 4, { on: 0 }, { on: 'green' }) + part(k.halo(c[0], c[1], 78, 40) + draw('Car', c[0], c[1], R.f, { c: 'blue' }), KP({ on: 0, now: ['1@test', '2@driver'] }));
    s += k.solid(draw('Inspector', p[0], p[1], 1.4, {}), { on: 0, now: ['3@examiner', '4@examiner'] }, k.halo(p[0], p[1], 34, 15)) + h.tag('Car', 150, 520, { on: 0, now: ['1@test', '2@driver'] }, h.at(R, -112, 10, 0)) + h.tag('Examiner', 330, 580, { on: 0, now: ['3@examiner', '4@examiner'] }, [p[0], p[1] + 4]);
    s += h.paper(720, 112, 464, 350, 'The list', '#5E9698', { on: 2, wait: '@list', now: ['2@list'] }) + ['Stop at a red light', 'Keep to the limit', 'Give way'].map(function (q, i) { return w.txt(746, 212 + i * 50, q, { on: 2, wait: L(2, '@must', 0) + i * 220 }) + w.ok(1142, 205 + i * 50, { on: 3, wait: L(3, '@checks', 0) + i * 300 }); }).join('');
    s += part('<path d="M746,344 H1158" stroke="#C9CFDB" stroke-width="1.6"/>' + text(746, 386, 'Ends the test', B) + text(746, 430, 'A red light that the driver passes'), KP({ on: 2, wait: '@ends' })) + tag(952, 520, '“Was that good?”', { on: 4, now: ['4@ask', '4@good'], wait: '@ask' }) + w.no(1094, 520, { on: 4, wait: '@good' });
    return { s: s };
  };
  // step 4: two bad drivers
  S[4] = function () {
    var a = road(), R = a.R, s = a.s, c1 = h.at(R, -104, 12), c2 = h.at(R, 104, 24), p = h.at(R, -52, -28, 4), x = h.at(R, 6, -34, 4), c0 = h.at(R, -30, 24), a0 = L(3, '@passes', 0);
    s += part(k.halo(c1[0], c1[1], 78, 40) + draw('Car', c1[0], c1[1], R.f * .92, { c: 'blue' }), KP({ on: 0, now: ['2@car'] })) + part('<g id="red4">' + k.halo(c2[0], c2[1], 78, 40) + draw('Car', c2[0], c2[1], R.f * .92, { c: 'brick' }) + '</g>', KP({ on: 3, now: ['3@other', '3@drives'], wait: 0 })) + h.thing('TrafficLight', R, 46, -14, 4, { on: 0, now: [] }, { on: 'red' });
    s += k.solid(draw('Figure', p[0], p[1], 1.35, Object.assign({}, k.CAST.Tom, { pose: 'raise' })), { on: 2, now: ['2@driver'], wait: '@driver' }, k.halo(p[0], p[1], 34, 15)) + k.solid(draw('Inspector', x[0], x[1], 1.4, {}), { on: 4, now: ['4@examiner'], wait: '@examiner' }, k.halo(x[0], x[1], 34, 15)) + h.tag('Examiner', 370, 604, { on: 4, now: ['4@examiner'], wait: '@examiner' }, [x[0], x[1] + 4]);
    s += h.tag('Asks for help', 212, 560, { on: 2, now: ['2@help'], wait: '@asks' }, [p[0], p[1] + 4]) + h.tag('Passes a red light', 560, 604, { on: 3, now: ['3@red', '3@drives'], wait: a0 + 1000 }, h.at(R, 104, 6, 0));
    s += w.card(760, 130, 424, ['The test is over', 'But nobody is hurt'], { on: 2, now: ['2@over', '2@hurt'], wait: '@over' }) + w.card(760, 250, 424, ['It drives on', 'As if all is well'], { on: 3, now: ['3@drives', '3@well'], wait: '@drives' }, RED) + w.card(760, 370, 424, ['The examiner with the list', 'Sees the difference'], { on: 4, now: ['4@examiner', '4@difference'], wait: '@examiner' }, GREEN);
    // the red car comes to the light, and drives past it
    return { s: s, go: { 3: function (mv) { var D = [c0[0] - c2[0], c0[1] - c2[1]]; k.fly('red4', mv, [[0, D, 1], [a0, D, 1, 'ease-in-out'], [a0 + 1200, [0, 0], 1]]); } } };
  };

  // step 5: the parts
  S[5] = function () { return { s: t.pairs([['The list on paper', 'Run contract', 'what done means', 1, '@list', '@contract', '#D8E3F5'], ['The examiner', 'Code', 'compares each report', 2, '@examiner', '@code', '#DDEBDD'], ['Asks for help', 'Stopped run', 'a person takes the case', 3, '@asks', '@stopped', '#F0E6D6'], ['The red light', 'Wrong out', 'a wrong answer goes out', 4, '@red', '@wrong', '#F4E2DD']], 'The driving test', 'The helper') }; };

  // step 6: six facts go into the report
  S[6] = function () {
    var s = '', tr = {}, G = { x: 330, y: 300, z: 0, rx: -9, ry: 13 }, N = [['Account: ACC-20', 'sky', 2, '@account'], ['Payment: $107.10', 'sky', 2, '@payment'], ['Due: January 8', 'sand', 3, '@due'], ['Code R01', 'violet', 4, '@code'], ['Return fee: $25', 'mint', 5, '@returned'], ['Late fee: $30', 'mint', 5, '@late']];
    var p = function (i) { return v.on(G, { x: i % 2 ? 122 : -122, y: -70 + Math.floor(i / 2) * 86, z: -10 }); };
    s += v.scene(v.shade('m6s', 520, 46, .13) + N.map(function (q, i) { return v.solid('m6b' + i, q[0], 226, 66, q[1], { d: 48, fs: 23, r: 15 }); }).join('') + v.glass('m6g', 540, 360, D.txt(0, -144, 28, 'Six reads for one report', '#17233F', 700), { d: 100, r: 32, e: 8 }), { on: 0 }, 'm6', [2600, '30% 42%']);
    s += w.card(690, 120, 494, ['One case: C-02', 'Six reads before the first word'], { on: 1, now: ['1@case', '1@six'], wait: '@case' }) + w.card(690, 232, 494, ['R01: not enough money', 'The bank gives only the code'], { on: 4, now: ['4@code', '4@money'], wait: '@code' }) + w.card(690, 344, 494, ['Two policy texts', 'Returned payments, and late fees'], { on: 5, now: ['5@policy', '5@fees'], wait: '@policy' }) + w.card(690, 456, 494, ['$107.10 + $25 + $30 = $162.10', 'The right total'], { on: 6, now: ['6@total'], wait: '@compute' }, GREEN);
    tr.m6s = { 0: AT({ x: 336, y: 516, z: -110 }) }; tr.m6g = { 0: AT(G) }; N.forEach(function (q, i) { tr['m6b' + i] = { 0: H0 }; tr['m6b' + i][q[2]] = function () { return v.slide(p(i), L(q[2], q[3], 0), 660, i % 2 ? 260 : -240); }; });
    return { s: s, go: D.play(tr, 6) };
  };

  // step 7: the wrong day spreads
  S[7] = function () {
    var s = '', tr = {}, T = { rx: -11, ry: -9 }, N = [['Facts', 'due January 8'], ['Plan', 'January 12'], ['Money', '$162.10'], ['Letter', '$162.10']], M = [0, ['Plan', 'January 5'], ['Money', '$132.10'], ['Letter', '$132.10']], p = function (i) { return A({ x: 220 + i * 280, y: 250, z: 0 }, T); }, at = [0, [4, '@fifth'], [5, '@total'], [6, '@letter']];
    s += v.scene(v.shade('q7s', 1040, 46, .13) + N.map(function (q, i) { return v.solid('q7a' + i, q[0], 220, 112, 'sky', { d: 80, fs: 32, r: 22, sub: q[1] }) + (i ? v.solid('q7x' + i, M[i][0], 220, 112, 'clay', { d: 80, fs: 32, r: 22, sub: M[i][1] }) : ''); }).join(''), { on: 0 }, 'q7', [2600, '50% 38%']);
    s += [0, 1, 2].map(function (i) { return w.ar('M' + (346 + i * 280) + ',250 H' + (372 + i * 280), [382 + i * 280, 250], { on: 2, now: [], wait: L(2, '@needs', 0) + i * 200 }); }).join('');
    s += w.card(96, 430, 344, ['After January 8', 'The late fee of $30 applies'], { on: 3, now: ['3@late', '4@fee'], wait: '@after' }) + w.card(468, 430, 344, ['The customer asks: 12', 'The helper writes: 5'], { on: 4, now: ['4@customer', '4@fifth'], wait: '@customer' }, RED) + w.card(840, 430, 344, ['One wrong field', 'The full report is wrong'], { on: 7, now: ['7@one', '7@full'], wait: '@one' }, RED) + tag(640, 580, 'Four parts, and each one needs the one before', { on: 2, now: ['2@each'], wait: '@each' });
    tr.q7s = { 0: AT({ x: 640, y: 368, z: -120 }) }; N.forEach(function (q, i) { tr['q7a' + i] = { 0: H0, 1: function () { return v.slide(p(i), L(1, ['@facts', '@plan', '@money', '@letter'][i], 0), 620, 240); } }; if (i) { tr['q7a' + i][at[i][0]] = function () { return D.gone(p(i), L(at[i][0], at[i][1], 0)); }; tr['q7x' + i] = { 0: H0 }; tr['q7x' + i][at[i][0]] = function () { return D.come(p(i), L(at[i][0], at[i][1], 0)); }; } });
    return { s: s, go: D.play(tr, 7) };
  };

  // step 8: the contract in the editor
  S[8] = function () {
    var s = '', X = 96, W = 1088, R = [['CONTRACT = {', 1, 0, []], ['    ' + Q('"task"') + ': ' + Q('"Read the data and the policy, then write the case report."') + ',', 2, '@task', ['2@task']], ['    ' + Q('"must_read"') + ': [' + ['customer', 'payment', 'bill', 'return_code', 'policy'].map(function (q) { return Q('"' + q + '"'); }).join(', ') + '],', 2, '@five', ['2@five']], ['    ' + Q('"forbidden"') + ': ' + Q('"Never say that money moved. You can only propose."') + ',', 3, '@not', ['3@never']], ['    ' + Q('"blocked_if"') + ': ' + Q('"no tool has a record of the payment"') + ',', 3, '@moved', []], ['    ' + Q('"limits"') + ': {' + Q('"model_calls"') + ': 12, ' + Q('"seconds"') + ': 180},', 4, '@limits', ['4@limits', '4@twelve']], ['}', 1, 0, []]];
    s += w.ide(X, 106, W, 340, 'longcase/contract.py', { on: 1, now: ['1@contract', '1@file'], wait: 0 }, 'shortened') + R.map(function (q, i) { return w.src(X + 12, 182 + i * 40, W - 24, i + 1, q[0], { on: q[1], now: q[3], wait: q[2] }); }).join('');
    s += w.card(X, 474, 530, ['One file for the prompt and the check', 'So both have the same words'], { on: 5, now: ['5@prompt', '5@same'], wait: '@prompt' }) + w.card(654, 474, 530, ['Before the first run', 'Later, the rules fit the answers'], { on: 6, now: ['6@first', '6@fit'], wait: '@first' }, GREEN);
    return { s: s };
  };

  // step 9: an empty drawer
  S[9] = function () {
    var s = '', X = 96;
    s += w.ide(X, 106, 1088, 112, 'longcase/contract.py', { on: 1, now: ['1@contract', '5@contract'], wait: 0 }) + w.src(X + 12, 182, 1064, 5, '    ' + Q('"blocked_if"') + ': ' + Q('"no tool has a record of the payment"') + ',', { on: 1, now: ['1@line'], wait: 0 });
    s += w.term(X, 242, 1088, 152, 'Case C-11: “My payment PAY-311 came back.”', { on: 2, now: ['2@case'], wait: '@one' }) + w.cmd(X + 12, 314, 1064, 'call 1: get_payment PAY-311', { on: 2, wait: '@tool' }) + w.cmd(X + 12, 356, 1064, "No record 'PAY-311'.", { on: 2, now: ['2@record'], wait: '@record' }, 1);
    s += w.card(X, 422, 530, ['A full report', 'Amount, fee and total are invented'], { on: 3, now: ['3@report', '3@guess'], wait: '@full' }, RED) + w.no(X + 494, 456, { on: 3, wait: '@guess' }) + w.card(654, 422, 530, ['{"blocked": "no record of PAY-311"}', 'The right answer'], { on: 4, now: ['4@right', '4@blocked'], wait: '@right' }, GREEN) + w.ok(654 + 494, 456, { on: 4, wait: '@blocked' });
    s += tag(640, 572, 'Without this line in the contract, the model invents something', { on: 5, now: ['5@contract', '5@invents'], wait: '@contract' });
    return { s: s };
  };
})();
